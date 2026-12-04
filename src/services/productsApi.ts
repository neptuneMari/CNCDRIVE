import { PRODUCT_IMAGES_BUCKET, supabase } from "../lib/supabase";
import type { Product, ProductCondition, ProductSection } from "../types";

// Formato da linha no banco (snake_case, como no SQL).
export interface ProductRow {
    id: number;
    slug: string;
    code: string;
    name: string;
    brand: string;
    category: string;
    description: string;
    condition: ProductCondition | null;
    price: number | string | null;
    pix_discount: number;
    installment_count: number;
    image_url: string | null;
    section: ProductSection | null;
    is_active: boolean;
    // Coluna criada pelo supabase/atualizacao-estoque-avisos.sql (pode não existir ainda).
    stock?: number | null;
    // Coluna criada pelo supabase/atualizacao-estado-pecas.sql (pode não existir ainda).
    discontinued?: boolean;
    created_at?: string;
    updated_at?: string;
}

// O que o formulário do painel envia (sem id e datas, que o banco cria).
export type ProductInput = Omit<ProductRow, "id" | "created_at" | "updated_at">;

// Converte a linha do banco para o formato que o site já usa.
export const rowToProduct = (row: ProductRow): Product => ({
    id: row.id,
    slug: row.slug,
    code: row.code,
    name: row.name,
    brand: row.brand,
    category: row.category,
    description: row.description,
    image: row.image_url ?? "",
    condition: row.condition ?? undefined,
    price: row.price === null ? undefined : Number(row.price),
    pixDiscount: row.pix_discount || undefined,
    installmentCount: row.installment_count > 1 ? row.installment_count : undefined,
    section: row.section ?? undefined,
    stock: row.stock ?? undefined,
    discontinued: row.discontinued || undefined,
});

const requireClient = () => {
    if (!supabase) {
        throw new Error("Supabase não configurado. Preencha o arquivo .env.local.");
    }
    return supabase;
};

// Mensagens do banco traduzidas para algo que a pessoa do painel entenda.
const friendlyError = (error: { message: string; code?: string }): Error => {
    if (error.code === "23505") {
        return new Error("Já existe um produto com este endereço (slug). Mude o nome ou o slug.");
    }
    if (/stock|stock_alerts/i.test(error.message) && /column|relation|schema cache|does not exist/i.test(error.message)) {
        return new Error(
            "Falta atualizar o banco: rode o arquivo supabase/atualizacao-estoque-avisos.sql no SQL Editor do Supabase."
        );
    }
    if (
        /products_condition_check/.test(error.message) ||
        (/discontinued/i.test(error.message) && /column|schema cache|does not exist/i.test(error.message))
    ) {
        return new Error(
            "Falta atualizar o banco: rode o arquivo supabase/atualizacao-estado-pecas.sql no SQL Editor do Supabase."
        );
    }
    if (error.code === "42501" || /row-level security/i.test(error.message)) {
        return new Error("Seu usuário não tem permissão de administrador.");
    }
    return new Error(error.message);
};

// ----- Site público -----

export const fetchActiveProducts = async (): Promise<Product[]> => {
    const { data, error } = await requireClient()
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

    if (error) throw friendlyError(error);
    return (data as ProductRow[]).map(rowToProduct);
};

// ----- Painel administrativo -----

export const fetchAllProductRows = async (): Promise<ProductRow[]> => {
    const { data, error } = await requireClient()
        .from("products")
        .select("*")
        .order("updated_at", { ascending: false });

    if (error) throw friendlyError(error);
    return data as ProductRow[];
};

export const fetchProductRow = async (id: number): Promise<ProductRow | null> => {
    const { data, error } = await requireClient().from("products").select("*").eq("id", id).maybeSingle();

    if (error) throw friendlyError(error);
    return data as ProductRow | null;
};

export const createProduct = async (input: ProductInput): Promise<ProductRow> => {
    const { data, error } = await requireClient().from("products").insert(input).select().single();

    if (error) throw friendlyError(error);
    return data as ProductRow;
};

export const updateProduct = async (id: number, input: Partial<ProductInput>): Promise<ProductRow> => {
    const { data, error } = await requireClient().from("products").update(input).eq("id", id).select().single();

    if (error) throw friendlyError(error);
    return data as ProductRow;
};

export const deleteProduct = async (row: ProductRow): Promise<void> => {
    const client = requireClient();
    const { error } = await client.from("products").delete().eq("id", row.id);

    if (error) throw friendlyError(error);
    await removeProductImage(row.image_url);
};

// ----- Fotos -----

const MAX_IMAGE_SIZE = 1600;

// Reduz a foto do celular (que pode ter 5–10 MB) para no máximo 1600px em WebP.
// O site fica rápido e o armazenamento gratuito rende muito mais.
const compressImage = async (file: File): Promise<Blob> => {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_IMAGE_SIZE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Não foi possível processar a foto."))), "image/webp", 0.85);
    });
};

export const uploadProductImage = async (file: File, slug: string): Promise<string> => {
    if (!file.type.startsWith("image/")) {
        throw new Error("Escolha um arquivo de imagem (JPG, PNG ou WebP).");
    }

    const client = requireClient();
    const blob = await compressImage(file);
    const path = `${slug || "produto"}-${Date.now()}.webp`;

    const { error } = await client.storage
        .from(PRODUCT_IMAGES_BUCKET)
        .upload(path, blob, { contentType: "image/webp", upsert: false });

    if (error) throw friendlyError(error);
    return client.storage.from(PRODUCT_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
};

// Apaga a foto antiga do armazenamento (só se ela for do nosso bucket).
export const removeProductImage = async (imageUrl: string | null | undefined): Promise<void> => {
    const marker = `/${PRODUCT_IMAGES_BUCKET}/`;
    if (!supabase || !imageUrl?.includes(marker)) return;

    const path = decodeURIComponent(imageUrl.split(marker)[1]);
    await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove([path]);
};
