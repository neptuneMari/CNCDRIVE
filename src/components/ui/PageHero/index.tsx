import type { ReactNode } from "react";

import { Container } from "../Container";
import { Eyebrow } from "../SectionHeading";
import { Content, Hero } from "./styles";

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description?: string;
    children?: ReactNode;
}

// Faixa de topo usada nas páginas internas (Sobre, Serviços, Contato...).
export const PageHero = ({ eyebrow, title, description, children }: PageHeroProps) => (
    <Hero>
        <Container>
            <Content>
                <Eyebrow>{eyebrow}</Eyebrow>
                <h1>{title}</h1>
                {description && <p>{description}</p>}
                {children}
            </Content>
        </Container>
    </Hero>
);
