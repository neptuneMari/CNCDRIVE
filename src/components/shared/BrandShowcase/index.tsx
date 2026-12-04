import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

import { getBrandUrl, manufacturers } from "../../../data/manufacturers";
import { useProducts } from "../../../hooks/useProducts";
import { ProductGrid } from "../../product/ProductGrid";
import { Button } from "../../ui/Button";
import { Header, LogoBox } from "./styles";

interface BrandShowcaseProps {
    brand: string;
    limit?: number;
}

// Vitrine de uma marca específica ("FANUC — Aproveite já!" na referência).
// Se a marca não tiver produtos cadastrados, o componente não aparece.
export const BrandShowcase = ({ brand, limit = 4 }: BrandShowcaseProps) => {
    const { products } = useProducts();
    const manufacturer = manufacturers.find(({ name }) => name === brand);
    const brandProducts = products.filter((product) => product.brand === brand).slice(0, limit);

    if (brandProducts.length === 0) {
        return null;
    }

    return (
        <>
            <Header>
                <div>
                    {manufacturer && (
                        <LogoBox>
                            <img src={manufacturer.logo} alt={brand} />
                        </LogoBox>
                    )}
                    <p>
                        {manufacturer?.description ?? `Peças e componentes ${brand} para a sua máquina.`}
                    </p>
                </div>
                <Button as={Link} to={getBrandUrl(brand)} $variant="outline">
                    Ver tudo de {brand}
                    <ArrowRight size={17} aria-hidden="true" />
                </Button>
            </Header>
            <ProductGrid products={brandProducts} />
        </>
    );
};
