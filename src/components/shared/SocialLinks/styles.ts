import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const List = styled.ul`
    && {
        flex-direction: row;
    }

    display: flex;
    gap: 10px;
    margin: 6px 0 0;
    padding: 0;
    list-style: none;

    a {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border: 1px solid rgb(255 255 255 / 14%);
        border-radius: 50%;
        color: ${theme.colors.white};
        transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

        &:hover,
        &:focus-visible {
            border-color: ${theme.colors.accent};
            background: ${theme.colors.accent};
        }

        /* A cor vai direto no ícone: o estilo dos links do rodapé deixava ele amarelo no fundo amarelo. */
        &:hover svg,
        &:focus-visible svg {
            color: ${theme.colors.dark};
        }
    }

    svg {
        width: 19px;
        height: 19px;
    }
`;
