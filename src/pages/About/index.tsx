import { MapPin } from "lucide-react";

import { BusinessAddress } from "../../components/shared/BusinessAddress";
import { CtaBanner } from "../../components/shared/CtaBanner";
import { PageMeta } from "../../components/shared/PageMeta";
import { Container } from "../../components/ui/Container";
import { PageHero } from "../../components/ui/PageHero";
import { Section } from "../../components/ui/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { COMPANY, MAPS_EMBED_URL } from "../../config/company";
import { companyActivities, companyValues, customerSituations } from "../../data/content";
import {
    ActivityGrid,
    LegalLine,
    LocationCard,
    LocationGrid,
    MapFrame,
    SituationGrid,
    StoryGrid,
    StoryText,
    ValueGrid,
} from "./styles";

export const About = () => (
    <>
        <PageMeta
            title="Sobre a empresa"
            description={`Conheça a ${COMPANY.name}: desde ${COMPANY.foundedYear} com assistência técnica, retrofit e peças para máquinas CNC em Saltinho, interior de São Paulo.`}
        />

        <PageHero
            eyebrow={`Desde ${COMPANY.foundedYear} em Saltinho/SP`}
            title="Tecnologia e confiança para manter sua indústria em movimento"
            description="Parceira estratégica de usinagem, metalurgia e automação industrial, com assistência técnica, retrofit e peças para máquinas CNC no interior de São Paulo."
        />

        <Section>
            <Container>
                <StoryGrid>
                    <StoryText>
                        <SectionHeading align="left" eyebrow="Quem somos" title="Experiência técnica para os desafios da indústria" />
                        <p>
                            A {COMPANY.name} nasceu em {COMPANY.foundedYear}, em Saltinho, no interior de São Paulo. Somos
                            uma empresa de automação industrial que junta três coisas que costumam estar separadas:
                            venda de peças, conserto de equipamentos e atendimento técnico na fábrica do cliente.
                        </p>
                        <p>
                            Vendemos componentes novos, seminovos, usados e reparados, inclusive de linhas que o
                            fabricante já não produz. Na bancada, consertamos motores, servomotores, spindles, drives,
                            inversores, placas, monitores e encoders. E, quando a máquina não pode parar, vamos até
                            ela para a manutenção corretiva ou preventiva. Também fazemos retrofit, modernizando
                            máquinas que ainda têm muito para produzir.
                        </p>
                        <p>
                            Atendemos empresas e profissionais que trabalham com máquinas CNC e automação: usinagem,
                            metalurgia e indústria em geral.
                        </p>
                    </StoryText>

                    <ActivityGrid>
                        {companyActivities.map(({ icon: Icon, title, text }) => (
                            <li key={title}>
                                <Icon aria-hidden="true" />
                                <strong>{title}</strong>
                                <span>{text}</span>
                            </li>
                        ))}
                    </ActivityGrid>
                </StoryGrid>
            </Container>
        </Section>

        <Section $tone="surface">
            <Container>
                <SectionHeading
                    eyebrow="Como podemos ajudar"
                    title="Em qual situação você está?"
                    description="Quase todo cliente chega até a gente por um destes quatro caminhos."
                />
                <SituationGrid>
                    {customerSituations.map(({ title, text }, index) => (
                        <article key={title}>
                            <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    ))}
                </SituationGrid>
            </Container>
        </Section>

        <Section>
            <Container>
                <SectionHeading title="Como a gente trabalha" />
                <ValueGrid>
                    {companyValues.map(({ icon: Icon, title, text }) => (
                        <article key={title}>
                            <Icon aria-hidden="true" />
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    ))}
                </ValueGrid>
            </Container>
        </Section>

        <Section $tone="surface">
            <Container>
                <LocationGrid>
                    <LocationCard>
                        <MapPin size={28} aria-hidden="true" />
                        <h2>Onde estamos</h2>
                        <p>
                            Nossa estrutura fica em {COMPANY.address.city}/{COMPANY.address.state}, com atendimento em
                            bancada e visitas técnicas na região.
                        </p>
                        <BusinessAddress />
                        {COMPANY.legalName && <LegalLine>{COMPANY.legalName}</LegalLine>}
                        <p>{COMPANY.businessHours}</p>
                    </LocationCard>

                    <MapFrame
                        title={`Mapa: localização da ${COMPANY.name}`}
                        src={MAPS_EMBED_URL}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </LocationGrid>
            </Container>
        </Section>

        <CtaBanner
            title="Vamos trabalhar juntos?"
            description="Fale com a nossa equipe e descubra como podemos ajudar a sua operação."
        />
    </>
);
