import { describe, expect, it } from "vitest";

import { isValidPhone, normalizePhone } from "../services/alertsApi";
import { getStockStatus, isSoldOut } from "./stock";

describe("getStockStatus", () => {
    it("sem quantidade não mostra nada", () => {
        expect(getStockStatus({ stock: undefined })).toBe("sem-controle");
    });

    it("0 é esgotado, 1 é última unidade, mais é disponível", () => {
        expect(getStockStatus({ stock: 0 })).toBe("esgotado");
        expect(getStockStatus({ stock: 1 })).toBe("ultima");
        expect(getStockStatus({ stock: 5 })).toBe("disponivel");
        expect(isSoldOut({ stock: 0 })).toBe(true);
        expect(isSoldOut({ stock: undefined })).toBe(false);
    });
});

describe("telefone do aviso", () => {
    it("aceita com máscara, com e sem 55", () => {
        expect(normalizePhone("(19) 99934-3812")).toBe("19999343812");
        expect(normalizePhone("+55 19 99934-3812")).toBe("19999343812");
        expect(isValidPhone("(19) 3333-4444")).toBe(true);
    });

    it("recusa número curto", () => {
        expect(isValidPhone("99934")).toBe(false);
    });
});
