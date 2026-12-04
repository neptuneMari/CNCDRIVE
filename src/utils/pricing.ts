import type { CartItem, Product } from "../types";

export const getPixPrice = ({ price, pixDiscount }: Product): number | undefined => {
    if (price === undefined) {
        return undefined;
    }

    return pixDiscount ? price * (1 - pixDiscount / 100) : price;
};

export const getInstallmentValue = ({ price, installmentCount }: Product): number | undefined => {
    if (price === undefined || !installmentCount || installmentCount < 2) {
        return undefined;
    }

    return price / installmentCount;
};

// Soma apenas os itens com preço definido; os "sob consulta" ficam de fora.
export const getCartSubtotal = (items: CartItem[]): number =>
    items.reduce((total, { product, quantity }) => total + (product.price ?? 0) * quantity, 0);
