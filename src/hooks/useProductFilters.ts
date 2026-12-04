import { useMemo } from "react";
import { useSearchParams } from "react-router";

import type { ProductCondition } from "../types";
import { filterProducts, parsePriceInput, sortProducts } from "../utils/productFilters";
import type { AvailabilityOption, ProductFilterState, SortOption } from "../utils/productFilters";
import { useProducts } from "./useProducts";

export type { SortOption } from "../utils/productFilters";

// Grupos com várias opções marcadas: cada uma vira um ?marca=...&marca=... na URL.
export type ListParam = "marca" | "categoria" | "estado" | "so";
export type ViewMode = "grade" | "lista";

// Os filtros ficam na URL (?busca=...&marca=...).
// Vantagem: o link pode ser compartilhado e o botão "voltar" do navegador funciona.
export const useProductFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { products } = useProducts();

    const filters: ProductFilterState = useMemo(
        () => ({
            search: searchParams.get("busca") ?? "",
            brands: searchParams.getAll("marca"),
            categories: searchParams.getAll("categoria"),
            conditions: searchParams.getAll("estado") as ProductCondition[],
            availability: searchParams.getAll("so") as AvailabilityOption[],
            minPrice: parsePriceInput(searchParams.get("min")),
            maxPrice: parsePriceInput(searchParams.get("max")),
        }),
        [searchParams]
    );
    const sort = (searchParams.get("ordem") as SortOption | null) ?? "relevancia";
    const view: ViewMode = searchParams.get("ver") === "lista" ? "lista" : "grade";

    const update = (change: (next: URLSearchParams) => void) =>
        setSearchParams(
            (current) => {
                const next = new URLSearchParams(current);
                change(next);
                return next;
            },
            { replace: true }
        );

    // Para busca, ordem, vista e preço: um valor só (vazio apaga).
    const setValue = (key: "busca" | "ordem" | "ver" | "min" | "max", value: string) =>
        update((next) => (value ? next.set(key, value) : next.delete(key)));

    const toggleValue = (key: ListParam, value: string) =>
        update((next) => {
            const values = next.getAll(key);
            next.delete(key);
            const updated = values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
            updated.forEach((item) => next.append(key, item));
        });

    const setPriceRange = (min: string, max: string) =>
        update((next) => {
            if (min) next.set("min", min);
            else next.delete("min");
            if (max) next.set("max", max);
            else next.delete("max");
        });

    // Limpa os filtros, mas mantém a ordenação e o jeito de ver (grade/lista).
    const clearFilters = () =>
        update((next) => {
            ["busca", "marca", "categoria", "estado", "so", "min", "max"].forEach((key) => next.delete(key));
        });

    const filteredProducts = useMemo(
        () => sortProducts(filterProducts(products, filters), sort),
        [products, filters, sort]
    );

    const activeCount =
        (filters.search ? 1 : 0)
        + filters.brands.length
        + filters.categories.length
        + filters.conditions.length
        + filters.availability.length
        + (filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0);

    return {
        filters,
        sort,
        view,
        setValue,
        toggleValue,
        setPriceRange,
        clearFilters,
        filteredProducts,
        activeCount,
        hasActiveFilters: activeCount > 0,
    };
};
