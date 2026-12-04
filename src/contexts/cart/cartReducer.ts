import type { CartItem, Product } from "../../types";

// useReducer: todas as regras de "como o carrinho muda" ficam aqui,
// em uma função pura e fácil de testar, longe dos componentes.

export type CartAction =
    | { type: "ADD_ITEM"; product: Product; quantity: number }
    | { type: "UPDATE_QUANTITY"; productId: number; quantity: number }
    | { type: "REMOVE_ITEM"; productId: number }
    | { type: "CLEAR" }
    // Restaura o carrinho salvo depois que o catálogo carrega.
    | { type: "HYDRATE"; items: CartItem[] };

export const MAX_QUANTITY = 99;

const clampQuantity = (quantity: number): number =>
    Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));

export const cartReducer = (items: CartItem[], action: CartAction): CartItem[] => {
    switch (action.type) {
        case "ADD_ITEM": {
            const existing = items.find(({ product }) => product.id === action.product.id);

            if (existing) {
                return items.map((item) =>
                    item.product.id === action.product.id
                        ? { ...item, quantity: clampQuantity(item.quantity + action.quantity) }
                        : item
                );
            }

            return [...items, { product: action.product, quantity: clampQuantity(action.quantity) }];
        }

        case "UPDATE_QUANTITY":
            return items.map((item) =>
                item.product.id === action.productId
                    ? { ...item, quantity: clampQuantity(action.quantity) }
                    : item
            );

        case "REMOVE_ITEM":
            return items.filter(({ product }) => product.id !== action.productId);

        case "CLEAR":
            return [];

        case "HYDRATE":
            return action.items;

        default:
            return items;
    }
};
