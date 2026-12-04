import { describe, expect, it } from "vitest";

import type { Product } from "../types";
import { countBy, filterProducts, parsePriceInput, sortProducts } from "./productFilters";
import type { ProductFilterState } from "./productFilters";

const make = (id: number, extra: Partial<Product>): Product => ({
    id,
    slug: `p-${id}`,
    code: `C${id}`,
    name: `Peça ${id}`,
    brand: "Fanuc",
    image: "",
    category: "Drives",
    description: "",
    ...extra,
});

const products = [
    make(1, { brand: "Fanuc", category: "Drives", price: 1000, condition: "reparado" }),
    make(2, { brand: "Siemens", category: "Drives", price: 5000, condition: "novo", stock: 0 }),
    make(3, { brand: "Fanuc", category: "Servomotores", name: "Servo motor alfa", discontinued: true }),
    make(4, { brand: "Yaskawa", category: "Fontes", price: 300 }),
];

const none: ProductFilterState = { search: "", brands: [], categories: [], conditions: [], availability: [] };
const ids = (list: Product[]) => list.map(({ id }) => id);

describe("filterProducts", () => {
    it("sem filtros mostra tudo", () => {
        expect(ids(filterProducts(products, none))).toEqual([1, 2, 3, 4]);
    });

    it("várias marcas somam (uma OU outra)", () => {
        expect(ids(filterProducts(products, { ...none, brands: ["Siemens", "Yaskawa"] }))).toEqual([2, 4]);
    });

    it("grupos diferentes se cruzam (marca E tipo)", () => {
        expect(ids(filterProducts(products, { ...none, brands: ["Fanuc"], categories: ["Drives"] }))).toEqual([1]);
    });

    it("busca acha as palavras em qualquer ordem e sem acento", () => {
        expect(ids(filterProducts(products, { ...none, search: "fanuc servo" }))).toEqual([3]);
        expect(ids(filterProducts(products, { ...none, search: "PEÇA 4" }))).toEqual([4]);
    });

    it("estado e disponibilidade", () => {
        expect(ids(filterProducts(products, { ...none, conditions: ["reparado"] }))).toEqual([1]);
        expect(ids(filterProducts(products, { ...none, availability: ["em-estoque", "com-preco"] }))).toEqual([1, 4]);
        expect(ids(filterProducts(products, { ...none, availability: ["fora-de-linha"] }))).toEqual([3]);
    });

    it("faixa de preço tira os 'sob consulta'", () => {
        expect(ids(filterProducts(products, { ...none, minPrice: 500 }))).toEqual([1, 2]);
        expect(ids(filterProducts(products, { ...none, maxPrice: 1000 }))).toEqual([1, 4]);
    });
});

describe("countBy", () => {
    it("conta cada marca sem aplicar o próprio filtro de marca", () => {
        const counts = countBy(products, { ...none, brands: ["Siemens"], categories: ["Drives"] }, "brands", (p) => p.brand);
        expect(counts.get("Fanuc")).toBe(1);
        expect(counts.get("Siemens")).toBe(1);
        expect(counts.get("Yaskawa")).toBeUndefined();
    });
});

describe("sortProducts e parsePriceInput", () => {
    it("ordena por preço deixando 'sob consulta' no fim", () => {
        expect(ids(sortProducts(products, "menor-preco"))).toEqual([4, 1, 2, 3]);
        expect(ids(sortProducts(products, "maior-preco"))).toEqual([2, 1, 4, 3]);
    });

    it("entende preço com ponto e vírgula", () => {
        expect(parsePriceInput("3.490,50")).toBe(3490.5);
        expect(parsePriceInput("R$ 300")).toBe(300);
        expect(parsePriceInput("")).toBeUndefined();
        expect(parsePriceInput("abc")).toBeUndefined();
    });
});
