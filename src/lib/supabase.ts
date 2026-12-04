import { createClient } from "@supabase/supabase-js";

// As chaves vêm do arquivo .env.local (veja .env.example).
// A chave usada aqui é a PÚBLICA: quem protege os dados são as regras
// de segurança (RLS) definidas em supabase/schema.sql.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase = isSupabaseConfigured ? createClient(url!, anonKey!) : null;

export const PRODUCT_IMAGES_BUCKET = "product-images";
