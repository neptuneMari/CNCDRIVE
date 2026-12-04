import styled, { css } from "styled-components";
import { theme } from "../../styles/theme";

type ButtonVariant = "primary" | "accent" | "outline" | "light" | "whatsapp" | "ghost";

interface ButtonProps {
    $variant?: ButtonVariant;
    $fullWidth?: boolean;
    $size?: "md" | "lg";
}

// Um único botão para o site inteiro, com variações por prop.
// O "$" (transient prop) impede que a prop vá parar no HTML.
// Use `as={Link}` para links internos ou `as="a"` para links externos.
const variants = {
    primary: css`
        background: ${theme.gradients.red};
        border-color: ${theme.colors.primaryDark};
        color: ${theme.colors.white};
        box-shadow: 0 6px 16px rgb(215 25 32 / 22%);

        &:hover:not(:disabled) {
            background: ${theme.colors.primaryDark};
            box-shadow: 0 8px 22px rgb(215 25 32 / 32%);
        }
    `,
    // Amarelo da logo: para a ação mais importante em fundos escuros.
    accent: css`
        background: ${theme.gradients.gold};
        border-color: ${theme.colors.accentDark};
        color: ${theme.colors.dark};
        box-shadow: ${theme.shadow.glow};

        &:hover:not(:disabled) {
            background: ${theme.colors.accent};
        }
    `,
    outline: css`
        background: transparent;
        border-color: ${theme.colors.primary};
        color: ${theme.colors.primary};

        &:hover:not(:disabled) {
            background: ${theme.colors.primarySoft};
        }
    `,
    light: css`
        background: transparent;
        border-color: rgb(255 255 255 / 40%);
        color: ${theme.colors.white};

        &:hover:not(:disabled) {
            background: rgb(255 255 255 / 8%);
            border-color: ${theme.colors.accent};
            color: ${theme.colors.accent};
        }
    `,
    whatsapp: css`
        background: ${theme.colors.whatsapp};
        border-color: ${theme.colors.whatsapp};
        color: #0b3d1f;

        &:hover:not(:disabled) {
            filter: brightness(0.95);
        }
    `,
    ghost: css`
        background: transparent;
        border-color: transparent;
        color: ${theme.colors.text};

        &:hover:not(:disabled) {
            color: ${theme.colors.primary};
        }
    `,
};

export const Button = styled.button<ButtonProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
    min-height: ${({ $size }) => ($size === "lg" ? "52px" : "44px")};
    padding: 0 ${({ $size }) => ($size === "lg" ? "24px" : "18px")};
    border: 1px solid transparent;
    border-radius: ${theme.radius.sm};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.2px;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

    ${({ $variant = "primary" }) => variants[$variant]}

    &:active:not(:disabled) {
        transform: translateY(1px);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    svg {
        flex-shrink: 0;
    }
`;
