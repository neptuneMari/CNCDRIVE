import { createContext } from "react";
import type { CartItem, Product } from "../../types";

export interface CartContextValue {
    items: CartItem[];
    totalItems: number;
    subtotal: number;
    isOpen: boolean;
    addItem: (product: Product, quantity?: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    removeItem: (productId: number) => void;
    clearCart: () => void;
    openCart: () => void;
    closeCart: () => void;
}


export const CartContext = createContext<CartContextValue | null>(null);
