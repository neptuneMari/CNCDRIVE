import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { BadgeCheck, ChevronRight, MessageCircle, ShieldCheck, ShoppingCart, Truck } from "lucide-react";

import { ProductCarousel } from "../../components/product/ProductCarousel";
import { StockAlertForm } from "../../components/product/StockAlertForm";
import { ConditionBadge, DiscontinuedBadge } from "../../components/product/ConditionBadge";
import { conditionNotes } from "../../data/conditions";
import { ProductImage } from "../../components/product/ProductImage";
import { ProductPrice } from "../../components/product/ProductPrice";
import { JsonLd } from "../../components/shared/JsonLd";
import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { QuantitySelector } from "../../components/ui/QuantitySelector";
import { Section } from "../../components/ui/Section";
import { useCart } from "../../hooks/useCart";
import { useProducts } from "../../hooks/useProducts";
import { recordView, useRecentlyViewed } from "../../hooks/useRecentlyViewed";
import { getStockStatus } from "../../utils/stock";
import { buildProductSchema } from "../../utils/structuredData";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { NotFound } from "../NotFound";
import {
    Actions,
    Breadcrumb,
    Details,
    Guarantees,
    Layout,
    ConditionNote,
    Meta,
    PolicyLink,
    PurchaseBox,
    RowTitle,
    StockLine,
} from "./styles";

const guarantees = [
    { icon: BadgeCheck, title: "Avaliada em bancada", text: "Conferimos o estado antes de enviar" },
    { icon: ShieldCheck, title: "Garantia", text: "E suporte técnico de quem conserta" },
    { icon: Truck, title: "Envio combinado", text: "Frete e prazo acertados com você" },
];

const stockMessages = {
    esgotado: "Esgotado no momento",
    ultima: "Última unidade em estoque. Garanta a sua!",
    disponivel: "Em estoque, pronta para envio",
} as const;

interface ProductViewProps {
    slug: string;
}

const ProductView = ({ slug }: ProductViewProps) => {
    const navigate = useNavigate();
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const { products, status, getProductBySlug } = useProducts();

    const product = getProductBySlug(slug);
    const viewedSlugs = useRecentlyViewed();

    // Guarda esta peça em "Você olhou recentemente".
    useEffect(() => {
        if (product) recordView(product.slug);
    }, [product]);

    // Enquanto o catálogo carrega do banco, ainda não dá para dizer "não encontrado".
    if (!product && status === "loading") {
        return (
            <Section>
                <Container>
                    <p role="status">Carregando produto…</p>
                </Container>
            </Section>
        );
    }

    if (!product) {
        return <NotFound />;
    }

    const { name, brand, code, category, description, image, price, condition, discontinued } = product;
    const stockStatus = getStockStatus(product);
    const soldOut = stockStatus === "esgotado";
    const canBuy = price !== undefined && !soldOut;

    // "Quem viu esta, viu também": mesma marca primeiro, depois mesma categoria.
    const relatedProducts = products
        .filter((item) => item.id !== product.id && (item.category === category || item.brand === brand))
        .sort((a, b) => Number(b.brand === brand) - Number(a.brand === brand))
        .slice(0, 10);
    const relatedIds = new Set(relatedProducts.map(({ id }) => id));
    const viewedProducts = viewedSlugs
        .filter((viewed) => viewed !== product.slug)
        .map((viewed) => products.find((item) => item.slug === viewed))
        .filter((item): item is NonNullable<typeof item> => Boolean(item) && !relatedIds.has(item!.id));

    const consultUrl = buildWhatsAppUrl(
        `Olá! Tenho interesse no produto ${code} — ${name} (${brand}), quantidade: ${quantity}. Poderia informar disponibilidade e valor?`
    );

    const handleBuyNow = () => {
        addItem(product, quantity);
        navigate("/carrinho");
    };

    return (
        <>
            <PageMeta
                title={`${name} ${brand} (${code})`}
                description={`${name} ${brand}, código ${code}. ${description} Compre online ou consulte pelo WhatsApp.`}
            />
            <JsonLd data={buildProductSchema(product)} />

            <Section>
                <Container>
                    <Breadcrumb aria-label="Você está em">
                        <Link to="/">Início</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <Link to="/produtos">Produtos</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <Link to={`/produtos?categoria=${encodeURIComponent(category)}`}>{category}</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span aria-current="page">{name}</span>
                    </Breadcrumb>

                    <Layout>
                        <ProductImage src={image} alt={`${name} - ${brand}`} size="large" brand={brand} code={code} />

                        <Details>
                            <Meta>
                                <span>{brand}</span>
                                Cód. {code}
                                <ConditionBadge condition={condition} />
                                <DiscontinuedBadge show={discontinued} />
                            </Meta>
                            <h1>{name}</h1>
                            {(condition || discontinued) && (
                                <ConditionNote>
                                    {condition && <strong>Estado: {conditionNotes[condition]}</strong>}
                                    {discontinued && <span>Modelo fora de linha: o fabricante não produz mais.</span>}
                                </ConditionNote>
                            )}
                            <p>{description}</p>

                            {stockStatus !== "sem-controle" && (
                                <StockLine $status={stockStatus}>{stockMessages[stockStatus]}</StockLine>
                            )}

                            {soldOut ? (
                                <StockAlertForm product={product} />
                            ) : (
                                <PurchaseBox>
                                    <ProductPrice product={product} size="lg" />

                                    <Actions>
                                        <QuantitySelector
                                            value={quantity}
                                            onChange={setQuantity}
                                            label={`Quantidade de ${name}`}
                                            max={product.stock}
                                        />

                                        {canBuy ? (
                                            <>
                                                <Button type="button" $size="lg" onClick={handleBuyNow}>
                                                    Comprar agora
                                                </Button>
                                                <Button type="button" $size="lg" $variant="outline" onClick={() => addItem(product, quantity)}>
                                                    <ShoppingCart size={18} aria-hidden="true" />
                                                    Adicionar ao carrinho
                                                </Button>
                                            </>
                                        ) : (
                                            <Button as="a" href={consultUrl} target="_blank" rel="noopener noreferrer" $size="lg" $variant="whatsapp">
                                                <MessageCircle size={18} aria-hidden="true" />
                                                Consultar valor pelo WhatsApp
                                            </Button>
                                        )}
                                    </Actions>
                                </PurchaseBox>
                            )}

                            <Guarantees>
                                {guarantees.map(({ icon: Icon, title, text }) => (
                                    <li key={title}>
                                        <Icon size={22} aria-hidden="true" />
                                        <strong>{title}</strong>
                                        <span>{text}</span>
                                    </li>
                                ))}
                            </Guarantees>
                            <PolicyLink as={Link} to="/politicas">
                                Ver garantia, trocas e envio
                            </PolicyLink>
                        </Details>
                    </Layout>
                </Container>
            </Section>

            {relatedProducts.length > 0 && (
                <Section $tone="surface">
                    <Container>
                        <RowTitle>Quem viu esta, viu também</RowTitle>
                        <ProductCarousel products={relatedProducts} label="Quem viu esta, viu também" />
                    </Container>
                </Section>
            )}

            {viewedProducts.length > 0 && (
                <Section>
                    <Container>
                        <RowTitle>Você olhou recentemente</RowTitle>
                        <ProductCarousel products={viewedProducts} label="Vistos recentemente" />
                    </Container>
                </Section>
            )}
        </>
    );
};

// A "key" faz o React recriar o componente ao trocar de produto,
// zerando estados internos (como a quantidade escolhida).
export const ProductDetails = () => {
    const { slug = "" } = useParams();

    return <ProductView key={slug} slug={slug} />;
};
