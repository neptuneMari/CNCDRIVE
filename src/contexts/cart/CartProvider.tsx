import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import type { ReactNode } from "react";

import { useProducts } from "../../hooks/useProducts";
import type { CartItem, Product } from "../../types";
import { getCartSubtotal } from "../../utils/pricing";
import { CartContext } from "./CartContext";
import type { CartContextValue } from "./CartContext";
import { cartReducer } from "./cartReducer";

const STORAGE_KEY = "cncdrive:cart";

interface StoredItem {
    productId: number;
    quantity: number;
}

// Salvamos só id + quantidade. Ao carregar, buscamos o produto atualizado
// no catálogo: se o preço mudar, o carrinho já mostra o valor novo.
const loadCart = (products: Product[]): CartItem[] => {
    try {
        const stored: StoredItem[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");

        return stored.flatMap(({ productId, quantity }) => {
            const product = products.find(({ id }) => id === productId);
            return product ? [{ product, quantity }] : [];
        });
    } catch {
        return [];
    }
};

const saveCart = (items: CartItem[]): void => {
    try {
        const data: StoredItem[] = items.map(({ product, quantity }) => ({ productId: product.id, quantity }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        // Navegação anônima ou armazenamento cheio: o carrinho só não fica salvo.
    }
};

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
    const { products, status } = useProducts();
    const [items, dispatch] = useReducer(cartReducer, []);
    const hydrated = useRef(false);

    // O catálogo pode vir do banco (assíncrono): só restauramos o carrinho
    // salvo depois que os produtos chegam, para pegar preços atualizados.
    useEffect(() => {
        // Se o catálogo falhar, nem restaura nem salva: o carrinho guardado fica intacto.
        if (status !== "ready" || hydrated.current) return;
        hydrated.current = true;
        dispatch({ type: "HYDRATE", items: loadCart(products) });
    }, [products, status]);

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Antes de restaurar, não sobrescreve o que está salvo com um carrinho vazio.
        if (hydrated.current) saveCart(items);
    }, [items]);

    const addItem = useCallback<CartContextValue["addItem"]>((product, quantity = 1) => {
        dispatch({ type: "ADD_ITEM", product, quantity });
        setIsOpen(true);
    }, []);

    const updateQuantity = useCallback<CartContextValue["updateQuantity"]>((productId, quantity) => {
        dispatch({ type: "UPDATE_QUANTITY", productId, quantity });
    }, []);

    const removeItem = useCallback((productId: number) => {
        dispatch({ type: "REMOVE_ITEM", productId });
    }, []);

    const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);
    const openCart = useCallback(() => setIsOpen(true), []);
    const closeCart = useCallback(() => setIsOpen(false), []);

    // useMemo evita criar um objeto novo a cada render,
    // o que faria todos os consumidores do contexto renderizarem de novo.
    const value = useMemo<CartContextValue>(
        () => ({
            items,
            totalItems: items.reduce((total, { quantity }) => total + quantity, 0),
            subtotal: getCartSubtotal(items),
            isOpen,
            addItem,
            updateQuantity,
            removeItem,
            clearCart,
            openCart,
            closeCart,
        }),
        [items, isOpen, addItem, updateQuantity, removeItem, clearCart, openCart, closeCart]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
