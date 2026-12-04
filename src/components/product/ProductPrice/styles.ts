import styled from "styled-components";
import { theme } from "../../../styles/theme";

type Size = "md" | "lg";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
`;

export const Price = styled.strong<{ $size: Size }>`
    color: ${theme.colors.text};
    font-size: ${({ $size }) => ($size === "lg" ? "32px" : "21px")};
    font-weight: 800;
    letter-spacing: -0.5px;
`;

export const Consult = styled.strong<{ $size: Size }>`
    color: ${theme.colors.primary};
    font-size: ${({ $size }) => ($size === "lg" ? "26px" : "18px")};
    font-weight: 800;
`;

export const Label = styled.span`
    color: ${theme.colors.success};
    font-size: 12px;
    font-weight: 600;
`;

export const Detail = styled.span`
    color: ${theme.colors.textMuted};
    font-size: 12px;

    strong {
        color: ${theme.colors.text};
    }
`;
