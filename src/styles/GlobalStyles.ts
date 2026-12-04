import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export const GlobalStyles = createGlobalStyle`
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    html {
        scroll-behavior: smooth;
        scroll-padding-top: 140px;
    }

    body {
        margin: 0;
        min-height: 100vh;
        font-family: ${theme.fonts.body};
        background: ${theme.colors.white};
        color: ${theme.colors.text};
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
    }

    #root {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    h1, h2, h3, h4, p {
        margin: 0;
    }

    h1, h2 {
        font-family: ${theme.fonts.display};
        font-weight: 800;
        letter-spacing: -0.5px;
    }

    button,
    input,
    textarea,
    select {
        font: inherit;
        color: inherit;
    }

    button {
        cursor: pointer;
    }

    button,
    a {
        -webkit-tap-highlight-color: transparent;
    }

    img {
        display: block;
        max-width: 100%;
    }

    a {
        color: inherit;
    }

    /* Foco visível só para quem navega pelo teclado (acessibilidade). */
    :focus-visible {
        outline: 3px solid ${theme.colors.primary};
        outline-offset: 2px;
    }

    /* Esconde visualmente, mas mantém o texto para leitores de tela. */
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
    }

    ::selection {
        background: ${theme.colors.accent};
        color: ${theme.colors.dark};
    }

    @media (prefers-reduced-motion: reduce) {
        html {
            scroll-behavior: auto;
        }

        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }
`;
