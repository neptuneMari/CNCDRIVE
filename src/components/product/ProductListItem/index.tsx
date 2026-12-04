import { Link } from "react-router";
import { BellRing, MessageCircle, ShoppingCart } from "lucide-react";

import { useCart } from "../../../hooks/useCart";
import type { Product } from "../../../types";
import { getStockStatus } from "../../../utils/stock";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { Button } from "../../ui/Button";
import { ConditionBadge, DiscontinuedBadge } from "../ConditionBadge";
import { ProductImage } from "../ProductImage";
import { ProductPrice } from "../ProductPrice";
import { Actions, Badges, Code, Info, Row, Stock, Thumb } from "./styles";

// Linha do catálogo no modo "lista": código e marca bem à vista,
// para quem procura peça pela plaqueta.
export const ProductListItem = ({ product }: { product: Product }) => {
    const { addItem } = useCart();
    const { slug, name, brand, code, image, price, condition, discontinued, category } = product;
    const productUrl = `/produtos/${slug}`;
    const stockStatus = getStockStatus(product);
    const soldOut = stockStatus === "esgotado";
    const canBuy = price !== undefined && !soldOut;

    return (
        <Row>
            <Thumb to={productUrl} tabIndex={-1} aria-hidden="true">
                <ProductImage src={image} alt="" brand={brand} size="thumb" />
            </Thumb>

            <Info>
                <Code>
                    <strong>{brand}</strong> · Cód. {code} · {category}
                </Code>
                <h3>
                    <Link to={productUrl}>{name}</Link>
                </h3>
                <Badges>
                    <ConditionBadge condition={condition} />
                    <DiscontinuedBadge show={discontinued} />
                    {soldOut && <Stock $tone="out">Esgotado</Stock>}
                    {stockStatus === "ultima" && <Stock $tone="last">Última unidade</Stock>}
                </Badges>
            </Info>

            <ProductPrice product={product} />

            <Actions>
                {soldOut ? (
                    <Button as={Link} to={`${productUrl}#avise`} $variant="outline">
                        <BellRing size={16} aria-hidden="true" />
                        Me avise
                    </Button>
                ) : canBuy ? (
                    <Button type="button" onClick={() => addItem(product)} aria-label={`Adicionar ${name} ao carrinho`}>
                        <ShoppingCart size={16} aria-hidden="true" />
                        Adicionar
                    </Button>
                ) : (
                    <Button
                        as="a"
                        href={buildWhatsAppUrl(
                            `Olá! Tenho interesse no produto ${code} — ${name} (${brand}). Poderia informar disponibilidade e valor?`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        $variant="whatsapp"
                    >
                        <MessageCircle size={16} aria-hidden="true" />
                        Consultar
                    </Button>
                )}
            </Actions>
        </Row>
    );
};
