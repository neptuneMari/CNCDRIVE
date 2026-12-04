import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const Hero = styled.section`
    position: relative;
    overflow: hidden;
    padding: 64px 0 72px;
    background: ${theme.colors.dark};
    color: ${theme.colors.white};

    /* Faixa amarelo/grafite de "zona de segurança" no rodapé do hero. */
    &::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 8px;
        background: ${theme.hazardStripe};
        opacity: 0.9;
    }

    > * {
        position: relative;
        z-index: 1;
    }

    ${media.tablet} {
        padding: 56px 0 64px;
    }
`;

export const HeroGrid = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    align-items: center;
    gap: 56px;

    h1 {
        max-width: 720px;
        margin-top: 20px;
        font-size: clamp(36px, 4.6vw, 56px);
        line-height: 1.05;

        strong {
            display: block;
            color: ${theme.colors.accent};
        }
    }

    > div > span:first-child {
        color: ${theme.colors.accent};
    }

    p {
        max-width: 600px;
        margin-top: 22px;
        color: #c9ced6;
        font-size: 17px;
        line-height: 1.75;
    }

    ${media.desktop} {
        grid-template-columns: 1fr;
        gap: 44px;
    }
`;

export const HeroActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 22px;
    margin-top: 30px;

    /* WhatsApp como link simples ao lado do botão principal (um destaque só). */
    > a:not([class]) {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: ${theme.colors.white};
        font-size: 15px;
        font-weight: 600;
        text-decoration: underline;
        text-decoration-color: rgb(255 255 255 / 35%);
        text-underline-offset: 4px;

        svg {
            color: ${theme.colors.whatsapp};
        }

        &:hover {
            text-decoration-color: ${theme.colors.accent};
        }
    }

    ${media.mobile} {
        > * {
            flex: 1 1 100%;
        }
    }
`;

export const HeroStats = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    max-width: 680px;
    margin: 44px 0 0;
    padding: 24px 0 0;
    border-top: 1px solid rgb(255 255 255 / 10%);
    list-style: none;

    li {
        display: flex;
        align-items: flex-start;
        gap: 10px;
    }

    svg {
        flex-shrink: 0;
        width: 22px;
        height: 22px;
        color: ${theme.colors.accent};
    }

    span {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    strong {
        font-family: ${theme.fonts.display};
        font-size: 18px;
        font-weight: 700;
        line-height: 1.15;
    }

    small {
        color: #9aa1ab;
        font-size: 12px;
        line-height: 1.45;
    }

    ${media.tablet} {
        grid-template-columns: 1fr;
        gap: 14px;
    }
`;


export const SectionFooter = styled.div`
    display: flex;
    justify-content: flex-start;
    margin-top: 36px;
`;

export const CategoryList = styled.ul`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 14px;
    margin: 0;
    padding: 0;
    list-style: none;

    a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 20px 22px;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        background: ${theme.colors.white};
        font-size: 15px;
        font-weight: 700;
        text-decoration: none;
        transition: border-color 0.2s ease, color 0.2s ease;

        svg {
            color: ${theme.colors.primary};
            transition: transform 0.2s ease;
        }

        &:hover {
            border-color: ${theme.colors.accent};
            box-shadow: inset 4px 0 0 ${theme.colors.accent}, ${theme.shadow.sm};
            color: ${theme.colors.primary};

            svg {
                transform: translateX(3px);
            }
        }
    }
`;

export const ServiceGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0 32px;

    ${media.desktop} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    ${media.tablet} {
        grid-template-columns: 1fr;
    }
`;

// Coluna simples com filete no topo: informação em lista, não em "cartão".
export const ServiceCard = styled.article`
    padding: 18px 0 24px;
    border-top: 3px solid ${theme.colors.dark};

    > svg {
        width: 24px;
        height: 24px;
        color: ${theme.colors.primary};
    }

    h3 {
        margin-top: 10px;
        font-family: ${theme.fonts.display};
        font-size: 21px;
    }

    p {
        margin-top: 6px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
        line-height: 1.65;
    }
`;

export const AboutGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 64px;

    ${media.desktop} {
        grid-template-columns: 1fr;
        gap: 40px;
    }
`;

export const AboutText = styled.div`
    > div {
        margin-bottom: 28px;
    }
`;

export const ValueList = styled.ul`
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: flex;
        gap: 16px;
        padding: 20px 0;
        border-top: 1px solid rgb(255 255 255 / 12%);
    }

    li:last-child {
        border-bottom: 1px solid rgb(255 255 255 / 12%);
    }

    svg {
        flex-shrink: 0;
        width: 26px;
        height: 26px;
        color: ${theme.colors.accent};
    }

    h3 {
        font-size: 16px;
    }

    p {
        margin-top: 4px;
        color: #aeb4bd;
        font-size: 14px;
        line-height: 1.6;
    }
`;

// Título de seção alinhado à esquerda com o "Ver tudo" na direita (padrão de loja).
export const RowHeading = styled.div`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 28px;

    h2 {
        margin-top: 8px;
        font-size: clamp(28px, 3.4vw, 40px);
        line-height: 1.08;
    }

    p {
        margin-top: 8px;
        color: ${theme.colors.textMuted};
        font-size: 15px;
    }

    > a {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        gap: 6px;
        color: ${theme.colors.primary};
        font-weight: 700;
        text-decoration: none;

        svg {
            transition: transform 0.2s ease;
        }

        &:hover svg {
            transform: translateX(3px);
        }
    }

    ${media.mobile} {
        align-items: flex-start;
        flex-direction: column;
        gap: 12px;
    }
`;

export const NewPill = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: ${theme.radius.pill};
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
`;

export const PromoGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;

    ${media.tablet} {
        grid-template-columns: 1fr;
    }
`;

export const PromoCard = styled.a<{ $tone: "gold" | "dark" }>`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: 220px;
    padding: 30px;
    overflow: hidden;
    border-radius: ${theme.radius.lg};
    background: ${({ $tone }) => ($tone === "gold" ? theme.gradients.gold : theme.colors.dark)};
    color: ${({ $tone }) => ($tone === "gold" ? theme.colors.dark : theme.colors.white)};
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    > svg {
        position: absolute;
        right: -18px;
        bottom: -18px;
        width: 150px;
        height: 150px;
        opacity: 0.14;
        transform: rotate(-12deg);
    }

    small {
        color: ${({ $tone }) => ($tone === "gold" ? theme.colors.primaryDark : theme.colors.accent)};
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 1px;
        text-transform: uppercase;
    }

    strong {
        display: block;
        margin-top: 6px;
        font-family: ${theme.fonts.display};
        font-size: clamp(28px, 3.2vw, 38px);
        line-height: 1.05;
    }

    p {
        max-width: 380px;
        margin-top: 10px;
        font-size: 15px;
        line-height: 1.6;
        opacity: 0.85;
    }

    > span {
        display: inline-flex;
        align-items: center;
        align-self: flex-start;
        gap: 6px;
        margin-top: auto;
        padding: 10px 16px;
        border-radius: ${theme.radius.sm};
        background: ${({ $tone }) => ($tone === "gold" ? theme.colors.dark : theme.colors.accent)};
        color: ${({ $tone }) => ($tone === "gold" ? theme.colors.white : theme.colors.dark)};
        font-size: 14px;
        font-weight: 800;
    }

    &:hover {
        box-shadow: ${theme.shadow.md};
    }

    ${media.mobile} {
        padding: 24px;
    }
`;

// Subtítulo dentro do bloco "marca + tipo de peça".
export const SubHeading = styled.h3`
    margin: 40px 0 18px;
    font-size: 20px;
`;

// Lista das últimas peças, ao lado do título do topo.
export const StockPanel = styled.aside`
    border: 1px solid rgb(255 255 255 / 14%);
    border-radius: ${theme.radius.md};
    background: ${theme.colors.darkSoft};

    header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 18px;
        border-bottom: 1px solid rgb(255 255 255 / 10%);
    }

    h2 {
        color: ${theme.colors.white};
        font-size: 17px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    header a {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: ${theme.colors.accent};
        font-size: 13px;
        font-weight: 700;
        text-decoration: none;
    }

    ul {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    li + li {
        border-top: 1px solid rgb(255 255 255 / 7%);
    }

    li a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 18px;
        color: ${theme.colors.white};
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;
    }

    li a:hover {
        background: rgb(255 255 255 / 5%);
    }

    li span {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
    }

    small {
        overflow: hidden;
        color: #9aa1ab;
        font-size: 11px;
        font-weight: 500;
        text-overflow: ellipsis;
        text-transform: uppercase;
        white-space: nowrap;
    }

    b {
        flex-shrink: 0;
        color: ${theme.colors.accent};
        font-family: ${theme.fonts.display};
        font-size: 17px;
    }
`;
