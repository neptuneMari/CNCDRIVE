import type { CartItem } from "../types";
import { formatPrice } from "./format";
import { getCartSubtotal } from "./pricing";

export interface CustomerInfo {
    name: string;
    company: string;
    notes: string;
}

// Transforma o carrinho em uma mensagem organizada para o WhatsApp.
export const buildOrderMessage = (items: CartItem[], customer?: Partial<CustomerInfo>): string => {
    const lines = items.map(({ product, quantity }, index) => {
        const price = product.price !== undefined
            ? `${formatPrice(product.price * quantity)}`
            : "sob consulta";

        return `${index + 1}. ${quantity}x ${product.name} (${product.brand} - cód. ${product.code}) — ${price}`;
    });

    const subtotal = getCartSubtotal(items);
    const hasConsultItems = items.some(({ product }) => product.price === undefined);

    return [
        "Olá! Gostaria de fazer um pedido na CNCDRIVE:",
        "",
        ...lines,
        "",
        subtotal > 0 ? `Subtotal: ${formatPrice(subtotal)}` : "",
        hasConsultItems ? "Itens sob consulta: aguardo o valor." : "",
        customer?.name ? `Nome: ${customer.name}` : "",
        customer?.company ? `Empresa: ${customer.company}` : "",
        customer?.notes ? `Observações: ${customer.notes}` : "",
    ]
        .filter((line, index, all) => line !== "" || (all[index - 1] ?? "") !== "")
        .join("\n")
        .trim();
};
