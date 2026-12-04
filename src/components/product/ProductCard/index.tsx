import { Link } from "react-router";
import { ArrowRight, BellRing, MessageCircle, ShoppingCart } from "lucide-react";

import { useCart } from "../../../hooks/useCart";
import type { Product } from "../../../types";
import { getStockStatus } from "../../../utils/stock";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { Button } from "../../ui/Button";
import { ConditionBadge, DiscontinuedBadge } from "../ConditionBadge";
import { ProductImage } from "../ProductImage";
import { ProductPrice } from "../ProductPrice";
import {
    Actions,
    Card,
    Code,
    DetailsHint,
    ImageArea,
    Info,
    Meta,
    Name,
    NewBadge,
    StockBadge,
    PixBadge,
    Tag,
    WhatsAppIconLink,
} from "./styles";

interface ProductCardProps {
    product: Product;
}

// Card mais limpo: o card inteiro leva aos detalhes (link "esticado" no nome)
// e há só UMA ação principal, com o WhatsApp como apoio.
export const ProductCard = ({ product }: ProductCardProps) => {
    const { addItem } = useCart();
    const { slug, name, brand, code, image, price, condition, discontinued, section, pixDiscount } = product;
    const productUrl = `/produtos/${slug}`;
    const stockStatus = getStockStatus(product);
    const soldOut = stockStatus === "esgotado";
    const canBuy = price !== undefined && !soldOut;

    const whatsappUrl = buildWhatsAppUrl(
        canBuy
            ? `Olá! Quero comprar o produto ${code} — ${name} (${brand}).`
            : `Olá! Tenho interesse no produto ${code} — ${name} (${brand}). Poderia informar disponibilidade e valor?`
    );

    return (
        <Card>
            <ImageArea>
                <ProductImage src={image} alt={`${name} - ${brand}`} brand={brand} />
                <Tag>
                    {soldOut && <StockBadge $tone="out">Esgotado</StockBadge>}
                    {stockStatus === "ultima" && <StockBadge $tone="last">Última unidade</StockBadge>}
                    {!soldOut && section === "novidades" && <NewBadge>Chegou agora</NewBadge>}
                    <ConditionBadge condition={condition} />
                    <DiscontinuedBadge show={discontinued} />
                </Tag>
                {canBuy && pixDiscount ? <PixBadge>-{pixDiscount}% no PIX</PixBadge> : null}
            </ImageArea>

            <Info>
                <Meta>
                    <span>{brand}</span>
                    <Code>{code}</Code>
                </Meta>

                <Name>
                    <Link to={productUrl}>{name}</Link>
                </Name>

                <ProductPrice product={product} />

                <Actions>
                    {soldOut ? (
                        <Button as={Link} to={`${productUrl}#avise`} $variant="outline" $fullWidth>
                            <BellRing size={17} aria-hidden="true" />
                            Me avise quando chegar
                        </Button>
                    ) : canBuy ? (
                        <>
                            <Button
                                type="button"
                                onClick={() => addItem(product)}
                                aria-label={`Adicionar ${name} ao carrinho`}
                                $fullWidth
                            >
                                <ShoppingCart size={17} aria-hidden="true" />
                                Adicionar
                            </Button>
                            <WhatsAppIconLink
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Comprar ${name} pelo WhatsApp`}
                                title="Comprar pelo WhatsApp"
                            >
                                <MessageCircle size={20} aria-hidden="true" />
                            </WhatsAppIconLink>
                        </>
                    ) : (
                        <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer" $variant="whatsapp" $fullWidth>
                            <MessageCircle size={17} aria-hidden="true" />
                            Consultar valor
                        </Button>
                    )}
                </Actions>

                <DetailsHint aria-hidden="true">
                    Ver detalhes
                    <ArrowRight size={15} />
                </DetailsHint>
            </Info>
        </Card>
    );
};
