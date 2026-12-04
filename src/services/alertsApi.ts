import { supabase } from "../lib/supabase";
import type { Product } from "../types";

// Pedidos de "Me avise quando chegar" (tabela stock_alerts).
export interface StockAlert {
    id: number;
    product_id: number | null;
    product_name: string;
    product_code: string;
    customer_name: string;
    phone: string;
    contacted: boolean;
    created_at: string;
}

// Deixa só os números e aceita com ou sem o 55 do Brasil.
export const normalizePhone = (text: string): string => {
    const digits = text.replace(/\D/g, "");
    return digits.length >= 12 && digits.startsWith("55") ? digits.slice(2) : digits;
};

export const isValidPhone = (text: string) => /^\d{10,11}$/.test(normalizePhone(text));

const missingTable = (message: string) => /stock_alerts|schema cache|does not exist/i.test(message);

const requireClient = () => {
    if (!supabase) throw new Error("Banco de dados não configurado.");
    return supabase;
};

export const createStockAlert = async (product: Product, customerName: string, phone: string): Promise<void> => {
    // Sem "select" depois: o visitante pode criar o aviso, mas não ler a tabela.
    const { error } = await requireClient().from("stock_alerts").insert({
        product_id: product.id,
        product_name: product.name,
        product_code: product.code,
        customer_name: customerName.trim(),
        phone: normalizePhone(phone),
    });

    if (error) {
        throw new Error(missingTable(error.message) ? "indisponível" : error.message);
    }
};

// ----- Painel -----

const adminError = (message: string) =>
    new Error(
        missingTable(message)
            ? "Falta atualizar o banco: rode o arquivo supabase/atualizacao-estoque-avisos.sql no SQL Editor do Supabase."
            : message
    );

export const fetchStockAlerts = async (): Promise<StockAlert[]> => {
    const { data, error } = await requireClient()
        .from("stock_alerts")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) throw adminError(error.message);
    return data as StockAlert[];
};

export const setAlertContacted = async (id: number, contacted: boolean): Promise<void> => {
    const { error } = await requireClient().from("stock_alerts").update({ contacted }).eq("id", id);
    if (error) throw adminError(error.message);
};

export const deleteStockAlert = async (id: number): Promise<void> => {
    const { error } = await requireClient().from("stock_alerts").delete().eq("id", id);
    if (error) throw adminError(error.message);
};
