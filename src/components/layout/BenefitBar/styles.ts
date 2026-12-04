import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Bar = styled.section`
    background: ${theme.colors.white};
    border-bottom: 1px solid ${theme.colors.border};
`;

export const List = styled.ul`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
    width: min(${theme.container}, 92%);
    margin: 0 auto;
    padding: 14px 0;
    list-style: none;

    /* No celular vira uma faixa única que desliza para o lado,
       em vez de ocupar meia tela antes do conteúdo. */
    ${media.tablet} {
        display: flex;
        gap: 22px;
        width: 100%;
        padding: 10px 4%;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;

        &::-webkit-scrollbar {
            display: none;
        }
    }
`;

export const Benefit = styled.li`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;

    > svg {
        flex-shrink: 0;
        width: 38px;
        height: 38px;
        padding: 9px;
        border-radius: 50%;
        background: ${theme.colors.dark};
        color: ${theme.colors.accent};
        stroke-width: 1.9;
    }

    span {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    strong {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.3px;
        text-transform: uppercase;
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
    }

    ${media.tablet} {
        flex-shrink: 0;
        scroll-snap-align: start;

        > svg {
            width: 32px;
            height: 32px;
            padding: 7px;
        }

        strong,
        small {
            font-size: 11px;
            white-space: nowrap;
        }
    }
`;
