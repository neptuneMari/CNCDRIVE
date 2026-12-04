export type ProductSection = "novidades" | "destaques";

export type ProductCondition = "novo" | "seminovo" | "usado" | "reparado" | "teste";

export interface Product {
    id: number;
    slug: string;
    code: string;
    name: string;
    brand: string;
    // Endereço da foto. Vazio = mostra a "plaqueta" da marca.
    image: string;
    category: string;
    // Vitrine da página inicial. Opcional: sem valor, aparece só no catálogo.
    section?: ProductSection;
    description: string;
    // Estado da peça. Opcional: sem valor, o selo não aparece.
    condition?: ProductCondition;
    // Linha descontinuada pelo fabricante (selo "Fora de linha").
    discontinued?: boolean;
    // Produtos sem preço aparecem como "Sob consulta".
    price?: number;
    // Percentual de desconto no PIX (ex.: 5 = 5%).
    pixDiscount?: number;
    // Número máximo de parcelas no cartão.
    installmentCount?: number;
    // Quantidade em estoque. Vazio = não controlado (não mostra nada).
    // 0 = esgotado ("Me avise quando chegar"), 1 = "Última unidade".
    stock?: number;
}

export interface Manufacturer {
    name: string;
    logo: string;
    description: string;
    equipment: string[];
}

export interface CartItem {
    product: Product;
    quantity: number;
}
