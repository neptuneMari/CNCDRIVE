import { describe, expect, it } from "vitest";

import { products } from "../../data/products";
import type { CartItem } from "../../types";
import { cartReducer, MAX_QUANTITY } from "./cartReducer";

// Padrão AAA: Arrange (prepara), Act (executa), Assert (confere).
const [productA, productB] = products;

describe("cartReducer", () => {
    it("adiciona um produto novo ao carrinho vazio", () => {
        const result = cartReducer([], { type: "ADD_ITEM", product: productA, quantity: 1 });

        expect(result).toEqual([{ product: productA, quantity: 1 }]);
    });

    it("soma a quantidade quando o produto já está no carrinho", () => {
        const initial: CartItem[] = [{ product: productA, quantity: 2 }];

        const result = cartReducer(initial, { type: "ADD_ITEM", product: productA, quantity: 3 });

        expect(result).toHaveLength(1);
        expect(result[0].quantity).toBe(5);
    });

    it("não passa da quantidade máxima", () => {
        const initial: CartItem[] = [{ product: productA, quantity: MAX_QUANTITY }];

        const result = cartReducer(initial, { type: "ADD_ITEM", product: productA, quantity: 10 });

        expect(result[0].quantity).toBe(MAX_QUANTITY);
    });

    it("não deixa a quantidade ficar abaixo de 1", () => {
        const initial: CartItem[] = [{ product: productA, quantity: 2 }];

        const result = cartReducer(initial, { type: "UPDATE_QUANTITY", productId: productA.id, quantity: 0 });

        expect(result[0].quantity).toBe(1);
    });

    it("remove apenas o produto escolhido", () => {
        const initial: CartItem[] = [
            { product: productA, quantity: 1 },
            { product: productB, quantity: 1 },
        ];

        const result = cartReducer(initial, { type: "REMOVE_ITEM", productId: productA.id });

        expect(result).toEqual([{ product: productB, quantity: 1 }]);
    });

    it("esvazia o carrinho", () => {
        const initial: CartItem[] = [{ product: productA, quantity: 1 }];

        expect(cartReducer(initial, { type: "CLEAR" })).toEqual([]);
    });

    it("não altera o array original (imutabilidade)", () => {
        const initial: CartItem[] = [{ product: productA, quantity: 1 }];

        cartReducer(initial, { type: "ADD_ITEM", product: productA, quantity: 1 });

        expect(initial[0].quantity).toBe(1);
    });
});
