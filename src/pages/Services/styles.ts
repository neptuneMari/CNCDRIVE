import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const HeroActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
`;

export const ServiceGrid = styled.div`
    display: grid;
    border-bottom: 1px solid ${theme.colors.border};
`;

export const ServiceCard = styled.article`
    display: grid;
    grid-template-columns: 40px minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 4px 20px;
    padding: 26px 0;
    border-top: 1px solid ${theme.colors.border};

    > svg {
        grid-row: span 2;
        width: 28px;
        height: 28px;
        color: ${theme.colors.primary};
    }

    h3 {
        font-size: 22px;
    }

    p {
        grid-column: 2;
        color: ${theme.colors.textMuted};
        font-size: 15px;
        line-height: 1.65;
    }

    ul {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-column: 3;
        grid-row: 1 / span 2;
        align-content: start;
        gap: 8px 16px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    li {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 14px;
    }

    li svg {
        flex-shrink: 0;
        margin-top: 2px;
        color: ${theme.colors.primary};
    }

    ${media.desktop} {
        grid-template-columns: 36px minmax(0, 1fr);

        ul {
            grid-column: 2;
            grid-row: auto;
            margin-top: 12px;
        }
    }

    ${media.mobile} {
        ul {
            grid-template-columns: 1fr;
        }
    }
`;

export const ManufacturersGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px 36px;
    margin-top: 8px;

    ${media.desktop} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    ${media.tablet} {
        grid-template-columns: 1fr;
    }
`;

// Grade de cartões pequenos (condições das peças e "conheça as peças").
// Lista em colunas com divisórias (estado das peças e "conheça as peças").
export const MiniGrid = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 32px;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        padding: 16px 0;
        border-top: 1px solid ${theme.colors.border};
    }

    svg {
        flex-shrink: 0;
        width: 22px;
        height: 22px;
        margin-top: 1px;
        color: ${theme.colors.primary};
    }

    strong {
        display: block;
        font-size: 16px;
    }

    span {
        display: block;
        margin-top: 3px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
        line-height: 1.55;
    }

    ${media.desktop} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    ${media.tablet} {
        grid-template-columns: 1fr;
    }
`;

export const ExtraBrands = styled.p`
    margin-top: 28px;
    color: ${theme.colors.textMuted};
    font-size: 15px;
    text-align: center;

    strong {
        color: ${theme.colors.text};
    }
`;

export const BrandsNote = styled.p`
    margin-top: 10px;
    color: ${theme.colors.textMuted};
    font-size: 13px;
    text-align: center;
`;
