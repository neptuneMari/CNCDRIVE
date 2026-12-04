import { CheckCircle2, MessageCircle } from "lucide-react";

import { CtaBanner } from "../../components/shared/CtaBanner";
import { ManufacturerCard } from "../../components/shared/ManufacturerCard";
import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { PageHero } from "../../components/ui/PageHero";
import { Section } from "../../components/ui/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { extraBrands, partConditions, partGlossary, services } from "../../data/content";
import { manufacturers } from "../../data/manufacturers";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { BrandsNote, ExtraBrands, HeroActions, ManufacturersGrid, MiniGrid, ServiceCard, ServiceGrid } from "./styles";

type MiniItem = (typeof partConditions)[number];

const MiniList = ({ items }: { items: MiniItem[] }) => (
    <MiniGrid>
        {items.map(({ icon: Icon, title, text }) => (
            <li key={title}>
                <Icon aria-hidden="true" />
                <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                </div>
            </li>
        ))}
    </MiniGrid>
);

export const Services = () => (
    <>
        <PageMeta
            title="Serviços"
            description="Assistência técnica CNC em bancada e na sua empresa, reparo de drives, servomotores, spindles, inversores, placas e encoders, retrofit e peças novas, usadas e fora de linha."
        />

        <PageHero
            eyebrow="Manutenção industrial especializada"
            title="Assistência técnica, retrofit e peças para máquinas CNC"
            description="Atendimento em bancada e in loco para eletrônica industrial, comandos CNC, acionamentos e motores de diversas marcas."
        >
            <HeroActions>
                <Button
                    as="a"
                    href={buildWhatsAppUrl("Olá! Gostaria de solicitar um orçamento para manutenção de equipamentos CNC.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    $size="lg"
                >
                    <MessageCircle size={18} aria-hidden="true" />
                    Solicitar orçamento
                </Button>
                <Button as="a" href="#fabricantes" $variant="light" $size="lg">
                    Marcas atendidas
                </Button>
            </HeroActions>
        </PageHero>

        <Section>
            <Container>
                <SectionHeading
                    eyebrow="O que fazemos"
                    title="Soluções para cada etapa da sua operação"
                    description="A gente não só vende peça: conserta, vai até a sua fábrica e moderniza a máquina."
                />
                <ServiceGrid>
                    {services.map(({ icon: Icon, title, text, details }) => (
                        <ServiceCard key={title}>
                            <Icon aria-hidden="true" />
                            <h3>{title}</h3>
                            <p>{text}</p>
                            <ul>
                                {details.map((detail) => (
                                    <li key={detail}>
                                        <CheckCircle2 size={16} aria-hidden="true" />
                                        {detail}
                                    </li>
                                ))}
                            </ul>
                        </ServiceCard>
                    ))}
                </ServiceGrid>
            </Container>
        </Section>

        <Section $tone="surface">
            <Container>
                <SectionHeading
                    eyebrow="Peças em todas as condições"
                    title="Do novo ao que já saiu de linha"
                    description="Cada anúncio informa o estado da peça. Na dúvida, pergunte: a gente explica antes de você comprar."
                />
                <MiniList items={partConditions} />
            </Container>
        </Section>

        <Section id="fabricantes">
            <Container>
                <SectionHeading
                    eyebrow="Expertise multimarca"
                    title="Fabricantes e equipamentos atendidos"
                    description="Fontes, módulos de servoacionamento, drives, inversores, placas, spindles, encoders e motores."
                />
                <ManufacturersGrid>
                    {manufacturers.map((manufacturer) => (
                        <ManufacturerCard key={manufacturer.name} manufacturer={manufacturer} />
                    ))}
                </ManufacturersGrid>
                <ExtraBrands>
                    Também atendemos: <strong>{extraBrands.join(", ")}</strong>.
                </ExtraBrands>
                <BrandsNote>
                    Atender uma marca não quer dizer que temos todas as peças dela à venda. Consulte pelo código.
                </BrandsNote>
            </Container>
        </Section>

        <Section $tone="surface">
            <Container>
                <SectionHeading
                    eyebrow="Para quem não é da área técnica"
                    title="Conheça as peças"
                    description="O que faz cada componente que aparece no nosso catálogo."
                />
                <MiniList items={partGlossary} />
            </Container>
        </Section>

        <CtaBanner
            title="Sua máquina precisa de atenção?"
            description="Conte o que está acontecendo e nossa equipe técnica retorna com o diagnóstico e o orçamento."
            buttonLabel="Falar com um especialista"
            whatsappMessage="Olá! Preciso de assistência técnica para uma máquina CNC."
        />
    </>
);
