import { MessageCircle } from "lucide-react";

import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { PageHero } from "../../components/ui/PageHero";
import { Section } from "../../components/ui/Section";
import { policySections } from "../../data/policies";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { Content, HelpBox, Layout, PolicyBlock, Sidebar } from "./styles";

export const Policies = () => (
    <>
        <PageMeta
            title="Políticas: garantia, trocas e envio"
            description="Garantia, trocas e devoluções, envio, formas de pagamento e privacidade nas compras da CNCDRIVE."
        />

        <PageHero
            eyebrow="Compra segura"
            title="Políticas da loja"
            description="Tudo o que você precisa saber sobre garantia, trocas, envio, pagamento e privacidade."
        />

        <Section>
            <Container>
                <Layout>
                    <Sidebar aria-label="Nesta página">
                        <span>Nesta página</span>
                        <ul>
                            {policySections.map(({ id, title }) => (
                                <li key={id}>
                                    <a href={`#${id}`}>{title}</a>
                                </li>
                            ))}
                        </ul>
                    </Sidebar>

                    <Content>
                        {policySections.map(({ id, title, paragraphs }) => (
                            <PolicyBlock key={id} id={id} aria-labelledby={`${id}-title`}>
                                <h2 id={`${id}-title`}>{title}</h2>
                                {paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </PolicyBlock>
                        ))}

                        <HelpBox>
                            <div>
                                <h2>Ficou com alguma dúvida?</h2>
                                <p>Nossa equipe explica tudo antes de você fechar o pedido.</p>
                            </div>
                            <Button
                                as="a"
                                href={buildWhatsAppUrl("Olá! Tenho uma dúvida sobre garantia, troca ou envio.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                $variant="whatsapp"
                            >
                                <MessageCircle size={18} aria-hidden="true" />
                                Falar no WhatsApp
                            </Button>
                        </HelpBox>
                    </Content>
                </Layout>
            </Container>
        </Section>
    </>
);
