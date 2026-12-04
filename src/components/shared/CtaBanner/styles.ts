import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Banner = styled.section`
    position: relative;
    overflow: hidden;
    padding: 72px 0;
    background: ${theme.colors.primary};
    color: ${theme.colors.white};

    /* Faixa de segurança amarelo/grafite no topo. */
    &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 8px;
        background: ${theme.hazardStripe};
    }
`;

export const Inner = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    width: min(${theme.container}, 92%);
    margin: 0 auto;

    h2 {
        font-size: clamp(30px, 3.6vw, 42px);
        line-height: 1.1;
    }

    p {
        max-width: 620px;
        margin-top: 10px;
        color: rgb(255 255 255 / 85%);
        font-size: 15px;
        line-height: 1.7;
    }

    /* Botão amarelo da logo sobre o vermelho: máximo destaque. */
    a {
        flex-shrink: 0;
        background: ${theme.gradients.gold};
        border-color: ${theme.colors.accentDark};
        color: ${theme.colors.dark};
        box-shadow: 0 10px 24px rgb(0 0 0 / 20%);

        &:hover {
            background: ${theme.colors.accent};
        }
    }

    ${media.tablet} {
        flex-direction: column;
        align-items: flex-start;
    }
`;
