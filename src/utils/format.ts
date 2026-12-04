const currencyFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});

export const formatPrice = (value: number): string => currencyFormatter.format(value);

// Remove acentos e deixa em minúsculas para a busca encontrar
// "módulo" mesmo quando a pessoa digita "modulo".
export const normalizeText = (text: string): string =>
    text
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLocaleLowerCase("pt-BR")
        .trim();

// Gera o endereço amigável do produto: "Módulo 24V Siemens" -> "modulo-24v-siemens".
export const slugify = (text: string): string =>
    normalizeText(text)
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80);
