import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const Breadcrumb = styled.nav`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-bottom: 28px;
    color: ${theme.colors.textMuted};
    font-size: 13px;

    a {
        text-decoration: none;

        &:hover {
            color: ${theme.colors.primary};
        }
    }

    span {
        color: ${theme.colors.text};
        font-weight: 600;
    }
`;

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    align-items: start;
    gap: 56px;

    ${media.desktop} {
        grid-template-columns: 1fr;
        gap: 32px;
    }
`;

export const Details = styled.div`
    h1 {
        margin-top: 10px;
        font-size: clamp(28px, 3.6vw, 40px);
        line-height: 1.15;
        letter-spacing: -0.8px;
    }

    > p {
        margin-top: 14px;
        color: ${theme.colors.textMuted};
        font-size: 16px;
        line-height: 1.7;
    }
`;

export const Meta = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${theme.colors.textMuted};
    font-size: 13px;

    > span:first-child {
        padding: 4px 10px;
        border-radius: ${theme.radius.pill};
        background: ${theme.colors.primarySoft};
        color: ${theme.colors.primary};
        font-weight: 700;
        text-transform: uppercase;
    }
`;

export const PurchaseBox = styled.div`
    margin-top: 28px;
    padding: 24px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.surface};
`;

export const Actions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-top: 20px;

    ${media.mobile} {
        > * {
            flex: 1 1 100%;
        }

        > div {
            justify-content: space-between;
        }
    }
`;

export const Guarantees = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin: 24px 0 0;
    padding: 0;
    list-style: none;

    li {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 14px;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        background: ${theme.colors.surface};
    }

    svg {
        margin-bottom: 4px;
        color: ${theme.colors.primary};
    }

    strong {
        font-size: 14px;
    }

    span {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        line-height: 1.45;
    }

    @media (max-width: 560px) {
        grid-template-columns: 1fr;
    }
`;

export const PolicyLink = styled.a`
    display: inline-block;
    margin-top: 14px;
    color: ${theme.colors.primary};
    font-size: 14px;
    font-weight: 600;
    text-underline-offset: 3px;
`;

// "&&" vence o estilo geral dos parágrafos da página.
export const StockLine = styled.p<{ $status: "esgotado" | "ultima" | "disponivel" }>`
    && {
        color: ${({ $status }) =>
            ({ esgotado: theme.colors.textMuted, ultima: theme.colors.primary, disponivel: "#17643a" })[$status]};
        font-size: 15px;
        font-weight: 700;
    }

    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 4px 0 14px;
    color: ${({ $status }) =>
        ({ esgotado: theme.colors.textMuted, ultima: theme.colors.primary, disponivel: "#17643a" })[$status]};
    font-size: 15px;
    font-weight: 700;

    &::before {
        content: "";
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: currentColor;
        box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 18%, transparent);
    }
`;

export const RowTitle = styled.h2`
    margin-bottom: 24px;
    font-size: clamp(26px, 3vw, 34px);
`;

// Explica o estado da peça logo abaixo do nome.
export const ConditionNote = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 12px;
    padding: 10px 14px;
    border-left: 3px solid ${theme.colors.accent};
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.surface};
    font-size: 14px;

    strong {
        font-weight: 600;
    }

    span {
        color: ${theme.colors.textMuted};
    }
`;
