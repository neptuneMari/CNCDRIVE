import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const Wrapper = styled.div<{ $align: "left" | "center"; $light: boolean }>`
    max-width: ${({ $align }) => ($align === "center" ? "680px" : "none")};
    margin: ${({ $align }) => ($align === "center" ? "0 auto 40px" : "0 0 28px")};
    text-align: ${({ $align }) => $align};

    h2 {
        margin-top: 12px;
        color: ${({ $light }) => ($light ? theme.colors.white : theme.colors.text)};
        font-size: clamp(26px, 3vw, 36px);
        line-height: 1.12;
    }

    /* Em fundo escuro, o "olho" do título fica amarelo. */
    ${({ $light }) => $light && `> span { color: ${theme.colors.accent}; }`}

    p {
        max-width: 640px;
        margin-top: 10px;
        color: ${({ $light }) => ($light ? "#c9ced6" : theme.colors.textMuted)};
        font-size: 15px;
        line-height: 1.7;
    }
`;

export const Eyebrow = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: ${theme.colors.primary};
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;

    /* Barrinha amarela + vermelha: as duas cores da logo. */
    &::before {
        content: "";
        width: 28px;
        height: 4px;
        border-radius: 2px;
        background: linear-gradient(90deg, ${theme.colors.accent} 0 55%, ${theme.colors.primary} 55% 100%);
    }
`;
