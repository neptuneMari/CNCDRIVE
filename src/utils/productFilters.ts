import type { Product, ProductCondition } from "../types";
import { normalizeText } from "./format";
import { isSoldOut } from "./stock";

// "Disponibilidade": atalhos que se somam (todos os marcados precisam valer).
export type AvailabilityOption = "em-estoque" | "com-preco" | "fora-de-linha";

export type SortOption = "relevancia" | "menor-preco" | "maior-preco" | "nome";

export interface ProductFilterState {
    search: string;
    brands: string[];
    categories: string[];
    conditions: ProductCondition[];
    availability: AvailabilityOption[];
    minPrice?: number;
    maxPrice?: number;
}

// Grupo de filtro que pode ser ignorado ao contar as opções daquele mesmo grupo.
export type FacetKey = "brands" | "categories" | "conditions" | "availability";

const availabilityTests: Record<AvailabilityOption, (product: Product) => boolean> = {
    "em-estoque": (product) => !isSoldOut(product),
    "com-preco": (product) => product.price !== undefined,
    "fora-de-linha": (product) => Boolean(product.discontinued),
};

const matchesSearch = (product: Product, term: string): boolean => {
    if (!term) return true;
    const text = normalizeText(
        [product.code, product.name, product.brand, product.category, product.description].join(" ")
    );
    // Cada palavra digitada precisa aparecer (a ordem não importa): "fanuc servo" acha "Servo ... Fanuc".
    return term.split(/\s+/).every((word) => text.includes(word));
};

// Aplica todos os filtros. "ignore" deixa um grupo de fora, para contar as opções dele.
export const filterProducts = (products: Product[], filters: ProductFilterState, ignore?: FacetKey): Product[] => {
    const term = normalizeText(filters.search.trim());
    const hasPriceRange = filters.minPrice !== undefined || filters.maxPrice !== undefined;

    return products.filter((product) => {
        if (!matchesSearch(product, term)) return false;
        if (ignore !== "brands" && filters.brands.length && !filters.brands.includes(product.brand)) return false;
        if (ignore !== "categories" && filters.categories.length && !filters.categories.includes(product.category)) {
            return false;
        }
        if (
            ignore !== "conditions"
            && filters.conditions.length
            && (!product.condition || !filters.conditions.includes(product.condition))
        ) {
            return false;
        }
        if (ignore !== "availability" && !filters.availability.every((option) => availabilityTests[option](product))) {
            return false;
        }
        if (hasPriceRange) {
            // Com faixa de preço, peças "sob consulta" saem da lista.
            if (product.price === undefined) return false;
            if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
            if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;
        }
        return true;
    });
};

export const sortProducts = (products: Product[], sort: SortOption): Product[] => {
    // Produtos sem preço vão para o fim nas ordenações por preço.
    const priceOf = (price: number | undefined, fallback: number) => price ?? fallback;

    switch (sort) {
        case "menor-preco":
            return [...products].sort((a, b) => priceOf(a.price, Infinity) - priceOf(b.price, Infinity));
        case "maior-preco":
            return [...products].sort((a, b) => priceOf(b.price, -Infinity) - priceOf(a.price, -Infinity));
        case "nome":
            return [...products].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
        default:
            return products;
    }
};

// Quantas peças cada opção traria, considerando os OUTROS filtros já escolhidos.
export const countBy = <T extends string>(
    products: Product[],
    filters: ProductFilterState,
    facet: FacetKey,
    valueOf: (product: Product) => T | T[] | undefined
): Map<T, number> => {
    const counts = new Map<T, number>();
    for (const product of filterProducts(products, filters, facet)) {
        const value = valueOf(product);
        const values = Array.isArray(value) ? value : value === undefined ? [] : [value];
        for (const item of values) counts.set(item, (counts.get(item) ?? 0) + 1);
    }
    return counts;
};

export const availabilityValues = (product: Product): AvailabilityOption[] =>
    (Object.keys(availabilityTests) as AvailabilityOption[]).filter((option) => availabilityTests[option](product));

// "3.490,50", "3490" ou "R$ 3.490" → 3490.5. Texto vazio ou inválido → undefined.
export const parsePriceInput = (text: string | null): number | undefined => {
    if (!text) return undefined;
    const clean = text.replace(/[R$\s.]/g, "").replace(",", ".");
    const value = Number(clean);
    return Number.isFinite(value) && value >= 0 && clean !== "" ? value : undefined;
};
