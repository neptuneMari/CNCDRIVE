export type ProductSection = "novidades" | "destaques";

export type ProductCondition = "novo" | "seminovo" | "usado" | "reparado" | "teste";

export interface Product {
    id: number;
    slug: string;
    code: string;
    name: string;
    brand: string;

    image: string;
    category: string;

    section?: ProductSection;
    description: string;

    condition?: ProductCondition;

    discontinued?: boolean;

    price?: number;

    pixDiscount?: number;

    installmentCount?: number;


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
