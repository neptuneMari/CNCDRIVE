import { describe, expect, it } from "vitest";

import type { CartItem, Product } from "../types";
import { formatPrice, normalizeText } from "./format";
import { buildOrderMessage } from "./order";
import { getCartSubtotal, getInstallmentValue, getPixPrice } from "./pricing";

// Produto "de mentira" para os testes não dependerem do catálogo real.
const createProduct = (overrides: Partial<Product> = {}): Product => ({
    id: 1,
    slug: "produto-teste",
    code: "ABC-123",
    name: "Produto teste",
    brand: "Fanuc",
    image: "/teste.jpg",
    category: "Drives",
    section: "novidades",
    description: "Descrição",
    ...overrides,
});

describe("format", () => {
    it("formata valores em reais", () => {
        // O "\u00a0" é o espaço "não separável" que o Intl usa depois do R$.
        expect(formatPrice(1234.5)).toBe("R$\u00a01.234,50");
    });

    it("normaliza texto removendo acentos e maiúsculas", () => {
        expect(normalizeText("  Módulo de POTÊNCIA ")).toBe("modulo de potencia");
    });
});

describe("pricing", () => {
    it("aplica o desconto do PIX", () => {
        expect(getPixPrice(createProduct({ price: 1000, pixDiscount: 5 }))).toBe(950);
    });

    it("retorna o preço cheio quando não há desconto no PIX", () => {
        expect(getPixPrice(createProduct({ price: 1000 }))).toBe(1000);
    });

    it("retorna undefined para produto sob consulta", () => {
        expect(getPixPrice(createProduct())).toBeUndefined();
    });

    it("calcula o valor da parcela", () => {
        expect(getInstallmentValue(createProduct({ price: 900, installmentCount: 3 }))).toBe(300);
    });

    it("ignora parcelamento em 1x", () => {
        expect(getInstallmentValue(createProduct({ price: 900, installmentCount: 1 }))).toBeUndefined();
    });

    it("soma o subtotal ignorando itens sob consulta", () => {
        const items: CartItem[] = [
            { product: createProduct({ id: 1, price: 100 }), quantity: 2 },
            { product: createProduct({ id: 2 }), quantity: 5 },
        ];

        expect(getCartSubtotal(items)).toBe(200);
    });
});

describe("buildOrderMessage", () => {
    it("lista os itens, o subtotal e os dados do cliente", () => {
        const items: CartItem[] = [{ product: createProduct({ price: 100 }), quantity: 2 }];

        const message = buildOrderMessage(items, { name: "Mariane", company: "", notes: "" });

        expect(message).toContain("2x Produto teste (Fanuc - cód. ABC-123)");
        expect(message).toContain("Subtotal: R$\u00a0200,00");
        expect(message).toContain("Nome: Mariane");
        expect(message).not.toContain("Empresa:");
    });

    it("avisa quando há itens sob consulta", () => {
        const items: CartItem[] = [{ product: createProduct(), quantity: 1 }];

        const message = buildOrderMessage(items);

        expect(message).toContain("sob consulta");
        expect(message).toContain("Itens sob consulta: aguardo o valor.");
        expect(message).not.toContain("Subtotal");
    });
});
