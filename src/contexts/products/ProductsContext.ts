import { createContext } from "react";
import type { Product } from "../../types";

export type CatalogStatus = "loading" | "ready" | "error";

export interface ProductsContextValue {
    products: Product[];
    status: CatalogStatus;
    categories: string[];
    brands: string[];
    getProductBySlug: (slug: string) => Product | undefined;
    reload: () => void;
}

export const ProductsContext = createContext<ProductsContextValue | null>(null);
