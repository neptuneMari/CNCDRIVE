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
        return;
    }
};

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
    const { products, status } = useProducts();
    const [items, dispatch] = useReducer(cartReducer, []);
    const hydrated = useRef(false);



    useEffect(() => {

        if (status !== "ready" || hydrated.current) return;
        hydrated.current = true;
        dispatch({ type: "HYDRATE", items: loadCart(products) });
    }, [products, status]);

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {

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
