import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { products as localProducts } from "../../data/products";
import { isSupabaseConfigured } from "../../lib/supabase";
import { fetchActiveProducts } from "../../services/productsApi";
import type { Product } from "../../types";
import { ProductsContext } from "./ProductsContext";
import type { CatalogStatus, ProductsContextValue } from "./ProductsContext";

const uniqueSorted = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, "pt-BR"));

// Carrega o catálogo UMA vez e entrega para o site inteiro.
// Com Supabase configurado, lê do banco; sem ele, usa a lista local.
export const ProductsProvider = ({ children }: { children: ReactNode }) => {
    const [products, setProducts] = useState<Product[]>(isSupabaseConfigured ? [] : localProducts);
    const [status, setStatus] = useState<CatalogStatus>(isSupabaseConfigured ? "loading" : "ready");
    const [version, setVersion] = useState(0);

    useEffect(() => {
        if (!isSupabaseConfigured) return;

        let cancelled = false;

        fetchActiveProducts()
            .then((data) => {
                if (cancelled) return;
                setProducts(data);
                setStatus("ready");
            })
            .catch((error: unknown) => {
                if (cancelled) return;
                console.error("Erro ao carregar produtos:", error);
                setStatus("error");
            });

        return () => {
            cancelled = true;
        };
    }, [version]);

    // Usado pelo painel depois de salvar, para o site mostrar a mudança na hora.
    const reload = useCallback(() => setVersion((current) => current + 1), []);

    const value = useMemo<ProductsContextValue>(
        () => ({
            products,
            status,
            categories: uniqueSorted(products.map(({ category }) => category)),
            brands: uniqueSorted(products.map(({ brand }) => brand)),
            getProductBySlug: (slug) => products.find((product) => product.slug === slug),
            reload,
        }),
        [products, status, reload]
    );

    return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};
