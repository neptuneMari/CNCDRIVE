import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Grid = styled.ul`
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 14px;
    margin: 0;
    padding: 0;
    list-style: none;

    ${media.desktop} {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    ${media.tablet} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
`;

export const Tile = styled.a`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    aspect-ratio: 1 / 1;
    padding: 18px;
    overflow: hidden;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.white};
    text-decoration: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

    img {
        width: 100%;
        height: 44px;
        object-fit: contain;
        filter: grayscale(1);
        opacity: 0.75;
        transition: filter 0.2s ease, opacity 0.2s ease;
    }

    img[data-brand="Heidenhain"] {
        transform: scale(3);
    }

    img[data-brand="Okuma"] {
        transform: scale(2.4);
    }

    span {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
    }

    &:hover {
        border-color: ${theme.colors.primary};
        box-shadow: ${theme.shadow.md};

        img {
            filter: none;
            opacity: 1;
        }

        span {
            color: ${theme.colors.primary};
        }
    }

    ${media.tablet} {
        aspect-ratio: auto;
        padding: 24px 16px;
    }
`;
