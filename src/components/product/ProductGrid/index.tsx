import type { ReactNode } from "react";

import { useProducts } from "../../../hooks/useProducts";
import type { Product } from "../../../types";
import { ProductCard } from "../ProductCard";
import { Grid, SkeletonCard } from "./styles";

interface ProductGridProps {
    products: Product[];
    columns?: 3 | 4;
    // Cartão extra no fim da grade (ex.: "Não achou? Manda foto").
    extra?: ReactNode;
}

export const ProductGrid = ({ products, columns = 4, extra }: ProductGridProps) => {
    const { status } = useProducts();

    // Enquanto o catálogo chega do banco, mostra "cartões fantasmas" no lugar.
    if (status === "loading") {
        return (
            <Grid $columns={columns} aria-busy="true" aria-label="Carregando produtos">
                {Array.from({ length: columns }, (_, index) => (
                    <li key={index}>
                        <SkeletonCard />
                    </li>
                ))}
            </Grid>
        );
    }

    return (
        <Grid $columns={columns}>
            {products.map((product) => (
                <li key={product.id}>
                    <ProductCard product={product} />
                </li>
            ))}
            {extra && <li>{extra}</li>}
        </Grid>
    );
};
