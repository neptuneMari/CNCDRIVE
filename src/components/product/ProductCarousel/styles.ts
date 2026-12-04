import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Wrapper = styled.div`
    position: relative;
`;

export const Track = styled.ul`
    display: grid;
    grid-auto-columns: calc((100% - 60px) / 4);
    grid-auto-flow: column;
    gap: 20px;
    margin: 0;
    padding: 4px 2px 16px;
    overflow-x: auto;
    list-style: none;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }

    > li {
        scroll-snap-align: start;
    }

    ${media.desktop} {
        grid-auto-columns: calc((100% - 40px) / 3);
    }

    ${media.tablet} {
        grid-auto-columns: 46%;
        gap: 12px;
    }

    ${media.mobile} {
        grid-auto-columns: 78%;
    }
`;

export const Arrow = styled.button<{ $side: "left" | "right" }>`
    position: absolute;
    top: 40%;
    ${({ $side }) => ($side === "left" ? "left: -18px;" : "right: -18px;")}
    z-index: 2;
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border: 0;
    border-radius: 50%;
    background: ${theme.colors.dark};
    color: ${theme.colors.accent};
    box-shadow: ${theme.shadow.md};
    transition: transform 0.2s ease;

    &[hidden] {
        display: none;
    }

    &:hover {
        transform: scale(1.08);
    }

    ${media.tablet} {
        display: none;
    }
`;
