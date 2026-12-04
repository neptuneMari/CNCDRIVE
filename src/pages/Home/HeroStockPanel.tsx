import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

import { useProducts } from "../../hooks/useProducts";
import { formatPrice } from "../../utils/format";
import { getPixPrice } from "../../utils/pricing";
import { isSoldOut } from "../../utils/stock";
import { StockPanel } from "./styles";

// Em vez de um enfeite, o topo mostra o que tem de verdade no estoque agora.
export const HeroStockPanel = () => {
    const { products, status } = useProducts();
    const latest = products.filter((product) => !isSoldOut(product)).slice(0, 5);

    if (status !== "ready" || latest.length === 0) {
        return null;
    }

    return (
        <StockPanel aria-labelledby="estoque-titulo">
            <header>
                <h2 id="estoque-titulo">Últimas peças no estoque</h2>
                <Link to="/produtos">
                    Ver todas
                    <ArrowRight size={14} aria-hidden="true" />
                </Link>
            </header>
            <ul>
                {latest.map((product) => (
                    <li key={product.id}>
                        <Link to={`/produtos/${product.slug}`}>
                            <span>
                                <small>
                                    {product.brand} · {product.code}
                                </small>
                                {product.name}
                            </span>
                            <b>{product.price === undefined ? "Consultar" : formatPrice(getPixPrice(product) ?? product.price)}</b>
                        </Link>
                    </li>
                ))}
            </ul>
        </StockPanel>
    );
};
