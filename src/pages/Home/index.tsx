import { COMPANY } from "../../config/company";
import { Link } from "react-router";
import { ArrowRight, BadgePercent, PackageCheck, Camera, MapPinned, MessageCircle, ShieldCheck, ShoppingBag, Sparkles, Tags } from "lucide-react";

import { ProductCarousel } from "../../components/product/ProductCarousel";
import { BrandShowcase } from "../../components/shared/BrandShowcase";
import { BrandTiles } from "../../components/shared/BrandTiles";
import { JsonLd } from "../../components/shared/JsonLd";
import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { Eyebrow, SectionHeading } from "../../components/ui/SectionHeading";
import { companyValues, services } from "../../data/content";
import { manufacturers } from "../../data/manufacturers";
import { useProducts } from "../../hooks/useProducts";
import { useRecentlyViewed } from "../../hooks/useRecentlyViewed";
import { isSoldOut } from "../../utils/stock";
import { buildLocalBusinessSchema } from "../../utils/structuredData";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { HeroStockPanel } from "./HeroStockPanel";
import {
    AboutGrid,
    AboutText,
    CategoryList,
    Hero,
    HeroActions,
    HeroGrid,
    HeroStats,
    NewPill,
    PromoCard,
    PromoGrid,
    RowHeading,
    SectionFooter,
    ServiceCard,
    ServiceGrid,
    SubHeading,
    ValueList,
} from "./styles";


const heroStats = [
    { icon: ShieldCheck, value: `Desde ${COMPANY.foundedYear}`, label: `${new Date().getFullYear() - COMPANY.foundedYear} anos cuidando de máquinas CNC` },
    { icon: MapPinned, value: "Vamos até a máquina", label: "Quando ela não pode parar" },
];

export const Home = () => {
    const { products, categories, status } = useProducts();
    // Número real, contado do banco: peças à venda agora (as esgotadas não entram).
    const availableCount = products.filter((product) => !isSoldOut(product)).length;
    const stats = [
        status === "ready" && availableCount > 0
            ? { icon: PackageCheck, value: `${availableCount} peças`, label: "disponíveis agora no site" }
            : { icon: Tags, value: `${manufacturers.length} marcas`, label: "Fanuc, Siemens, Yaskawa e outras" },
        ...heroStats,
    ];
    const featuredProducts = products.filter(({ section }) => section === "destaques");
    const newProducts = products.filter(({ section }) => section === "novidades");
    const viewedSlugs = useRecentlyViewed();
    const viewedProducts = viewedSlugs
        .map((slug) => products.find((product) => product.slug === slug))
        .filter((product): product is NonNullable<typeof product> => Boolean(product));
    const bestPix = Math.max(0, ...products.map(({ price, pixDiscount }) => (price ? (pixDiscount ?? 0) : 0)));

    return (
        <>
            <PageMeta
                title="Peças e assistência técnica para máquinas CNC"
                description="Loja de peças CNC novas, seminovas e reparadas: Fanuc, Siemens, Yaskawa e mais. Assistência técnica e retrofit em Saltinho/SP."
            />
            <JsonLd data={buildLocalBusinessSchema()} />

            <Hero>
                <Container>
                    <HeroGrid>
                        <div>
                            <Eyebrow>Saltinho/SP · eletrônica industrial</Eyebrow>
                            <h1>
                                Máquina parada? <strong>A gente acha a peça.</strong>
                            </h1>
                            <p>
                                Placas, drives, servomotores e módulos para CNC, novos, seminovos ou consertados
                                aqui na nossa bancada. E se compensar mais arrumar a sua, a gente conserta.
                            </p>
                            <HeroActions>
                                <Button as={Link} to="/produtos" $variant="accent" $size="lg">
                                    <ShoppingBag size={18} aria-hidden="true" />
                                    Ver produtos
                                </Button>
                                <a
                                    href={buildWhatsAppUrl("Olá! Gostaria de solicitar um orçamento sem compromisso.")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle size={18} aria-hidden="true" />
                                    ou mande a foto da etiqueta no WhatsApp
                                </a>
                            </HeroActions>

                            <HeroStats>
                                {stats.map(({ icon: Icon, value, label }) => (
                                    <li key={value}>
                                        <Icon aria-hidden="true" />
                                        <span>
                                            <strong>{value}</strong>
                                            <small>{label}</small>
                                        </span>
                                    </li>
                                ))}
                            </HeroStats>
                        </div>

                        <HeroStockPanel />
                    </HeroGrid>
                </Container>
            </Hero>

            {newProducts.length > 0 && (
                <Section>
                    <Container>
                        <RowHeading>
                            <div>
                                <NewPill>
                                    <Sparkles size={14} aria-hidden="true" />
                                    Novidades
                                </NewPill>
                                <h2>Acabou de chegar</h2>
                                <p>Peças que entraram no estoque agora. Peça rara costuma sair rápido.</p>
                            </div>
                            <Link to="/produtos">
                                Ver tudo
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </RowHeading>
                        <ProductCarousel products={newProducts} label="Acabou de chegar" />
                    </Container>
                </Section>
            )}

            {viewedProducts.length > 0 && (
                <Section>
                    <Container>
                        <RowHeading>
                            <div>
                                <h2>Você olhou recentemente</h2>
                                <p>Ficou na dúvida? Suas últimas peças vistas estão aqui.</p>
                            </div>
                        </RowHeading>
                        <ProductCarousel products={viewedProducts} label="Vistos recentemente" />
                    </Container>
                </Section>
            )}

            <Section $tone="surface">
                <Container>
                    <SectionHeading title="Qual é a marca da sua máquina?" />
                    <BrandTiles />
                    {categories.length > 0 && (
                        <>
                            <SubHeading>Ou procure pelo tipo de peça</SubHeading>
                            <CategoryList>
                                {categories.map((category) => (
                                    <li key={category}>
                                        <Link to={`/produtos?categoria=${encodeURIComponent(category)}`}>
                                            {category}
                                            <ArrowRight size={16} aria-hidden="true" />
                                        </Link>
                                    </li>
                                ))}
                            </CategoryList>
                        </>
                    )}
                </Container>
            </Section>

            <Section>
                <Container>
                    <RowHeading>
                        <div>
                            <h2>Os mais procurados</h2>
                            <p>As peças que mais saem por aqui. Testadas e prontas para enviar.</p>
                        </div>
                        <Link to="/produtos">
                            Ver tudo
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </RowHeading>
                    <ProductCarousel products={featuredProducts} label="Os mais procurados" />
                    <SectionFooter>
                        <Button as={Link} to="/produtos" $variant="outline">
                            Ver todos os produtos
                            <ArrowRight size={17} aria-hidden="true" />
                        </Button>
                    </SectionFooter>
                </Container>
            </Section>

            <Section $tone="surface">
                <Container>
                    <PromoGrid>
                        <PromoCard as={Link} to="/produtos" $tone="gold">
                            <BadgePercent aria-hidden="true" />
                            <div>
                                <small>Oferta da casa</small>
                                <strong>{bestPix > 0 ? `Até ${bestPix}% off no PIX` : "Desconto no PIX"}</strong>
                                <p>Pagando à vista no PIX, a peça sai mais barata. Ou parcele em até 6x no cartão.</p>
                            </div>
                            <span>
                                Aproveitar
                                <ArrowRight size={16} aria-hidden="true" />
                            </span>
                        </PromoCard>
                        <PromoCard
                            as="a"
                            href={buildWhatsAppUrl("Olá! Estou procurando uma peça difícil de achar. Vou mandar a foto da etiqueta.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            $tone="dark"
                        >
                            <Camera aria-hidden="true" />
                            <div>
                                <small>Peça rara ou fora de linha?</small>
                                <strong>A gente caça para você</strong>
                                <p>Manda a foto da etiqueta no WhatsApp. Se existir, a gente encontra.</p>
                            </div>
                            <span>
                                Mandar foto
                                <ArrowRight size={16} aria-hidden="true" />
                            </span>
                        </PromoCard>
                    </PromoGrid>
                </Container>
            </Section>

            <Section>
                <Container>
                    <BrandShowcase brand="Fanuc" />
                </Container>
            </Section>

            <Section $tone="surface">
                <Container>
                    <SectionHeading
                        title="A gente também conserta"
                        description="Muitas vezes sai mais barato arrumar a peça do que comprar outra. Quando não tem jeito, a gente avisa."
                    />
                    <ServiceGrid>
                        {services.map(({ icon: Icon, title, text }) => (
                            <ServiceCard key={title}>
                                <Icon aria-hidden="true" />
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </ServiceCard>
                        ))}
                    </ServiceGrid>
                    <SectionFooter>
                        <Button as={Link} to="/servicos" $variant="outline">
                            Conhecer os serviços
                            <ArrowRight size={17} aria-hidden="true" />
                        </Button>
                    </SectionFooter>
                </Container>
            </Section>

            <Section $tone="dark">
                <Container>
                    <AboutGrid>
                        <AboutText>
                            <SectionHeading
                                align="left"
                                light
                                title="Quem atende é quem conserta"
                                description="Na CNCDRIVE você fala direto com o técnico. Sem central, sem robô: manda a foto da etiqueta no WhatsApp e a gente diz se tem, quanto custa e quando chega."
                            />
                            <Button as={Link} to="/sobre" $variant="light">
                                Nossa história
                                <ArrowRight size={17} aria-hidden="true" />
                            </Button>
                        </AboutText>

                        <ValueList>
                            {companyValues.map(({ icon: Icon, title, text }) => (
                                <li key={title}>
                                    <Icon aria-hidden="true" />
                                    <div>
                                        <h3>{title}</h3>
                                        <p>{text}</p>
                                    </div>
                                </li>
                            ))}
                        </ValueList>
                    </AboutGrid>
                </Container>
            </Section>
        </>
    );
};
