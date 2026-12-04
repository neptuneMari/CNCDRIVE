import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useProducts } from "../../../hooks/useProducts";
import type { Product } from "../../../types";
import { ProductCard } from "../ProductCard";
import { ProductGrid } from "../ProductGrid";
import { Arrow, Track, Wrapper } from "./styles";

interface ProductCarouselProps {
    products: Product[];
    label: string; // nome da fileira, para leitores de tela
}

// Fileira de produtos que desliza para o lado (setas no computador, dedo no celular).
export const ProductCarousel = ({ products, label }: ProductCarouselProps) => {
    const { status } = useProducts();
    const trackRef = useRef<HTMLUListElement>(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(false);

    const updateArrows = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        setCanPrev(track.scrollLeft > 4);
        setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    }, []);

    useEffect(() => {
        updateArrows();
        window.addEventListener("resize", updateArrows);
        return () => window.removeEventListener("resize", updateArrows);
    }, [updateArrows, products.length]);

    const scroll = (direction: 1 | -1) => {
        const track = trackRef.current;
        track?.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: "smooth" });
    };

    if (status === "loading") {
        return <ProductGrid products={[]} />;
    }

    return (
        <Wrapper role="region" aria-label={label}>
            <Arrow type="button" $side="left" onClick={() => scroll(-1)} hidden={!canPrev} aria-label="Ver anteriores">
                <ChevronLeft size={22} />
            </Arrow>
            <Track ref={trackRef} onScroll={updateArrows}>
                {products.map((product) => (
                    <li key={product.id}>
                        <ProductCard product={product} />
                    </li>
                ))}
            </Track>
            <Arrow type="button" $side="right" onClick={() => scroll(1)} hidden={!canNext} aria-label="Ver mais">
                <ChevronRight size={22} />
            </Arrow>
        </Wrapper>
    );
};
