import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const Wrapper = styled.div<{ $size: "sm" | "md" }>`
    display: inline-flex;
    align-items: center;
    height: ${({ $size }) => ($size === "sm" ? "34px" : "44px")};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.white};

    button {
        display: grid;
        place-items: center;
        width: ${({ $size }) => ($size === "sm" ? "32px" : "40px")};
        height: 100%;
        border: 0;
        background: transparent;
        color: ${theme.colors.text};

        &:hover:not(:disabled) {
            color: ${theme.colors.primary};
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
    }

    output {
        min-width: 28px;
        text-align: center;
        font-size: 14px;
        font-weight: 700;
    }
`;
