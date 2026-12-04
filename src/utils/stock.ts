import type { Product } from "../types";

export type StockStatus = "esgotado" | "ultima" | "disponivel" | "sem-controle";

// Traduz a quantidade em estoque para o que o site mostra.
export const getStockStatus = ({ stock }: Pick<Product, "stock">): StockStatus => {
    if (stock === undefined) return "sem-controle";
    if (stock <= 0) return "esgotado";
    if (stock === 1) return "ultima";
    return "disponivel";
};

export const isSoldOut = (product: Pick<Product, "stock">) => getStockStatus(product) === "esgotado";
