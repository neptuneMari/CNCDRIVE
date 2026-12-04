import styled from "styled-components";
import { theme } from "../../../styles/theme";

const sizes = {
    card: "1 / 1",
    large: "4 / 3",
    thumb: "1 / 1",
};

export const Frame = styled.div<{ $size: keyof typeof sizes }>`
    position: relative;
    display: grid;
    place-items: center;
    aspect-ratio: ${({ $size }) => sizes[$size]};
    width: 100%;
    overflow: hidden;
    border-radius: ${({ $size }) => ($size === "thumb" ? theme.radius.sm : theme.radius.md)};
    background: ${theme.colors.surface};

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        padding: ${({ $size }) => ($size === "thumb" ? "4px" : "18px")};
    }
`;

export const Placeholder = styled.div`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: #c3c8cf;

    svg {
        width: 38%;
        height: 38%;
        max-width: 120px;
        stroke-width: 1.2;
    }
`;

export const Badge = styled.span`
    position: absolute;
    left: 10px;
    bottom: 10px;
    padding: 4px 8px;
    border-radius: ${theme.radius.pill};
    background: rgb(255 255 255 / 85%);
    color: ${theme.colors.textMuted};
    font-size: 10px;
    font-weight: 600;
`;

// "Plaqueta" com a logo do fabricante e o código da peça,
// usada enquanto o produto não tem foto própria.
export const BrandPlaceholder = styled.div<{ $size: keyof typeof sizes }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${({ $size }) => ($size === "large" ? "18px" : "12px")};
    width: 100%;
    height: 100%;
    padding: 24px;
    background-image:
        linear-gradient(rgb(18 19 23 / 4%) 1px, transparent 1px),
        linear-gradient(90deg, rgb(18 19 23 / 4%) 1px, transparent 1px);
    background-size: 22px 22px;

    > img {
        width: ${({ $size }) => ($size === "large" ? "48%" : "62%")};
        height: auto;
        max-height: 34%;
        padding: 0;
        object-fit: contain;
        opacity: 0.85;
        filter: grayscale(0.15);
    }

    strong {
        color: #8b919b;
        font-family: ${theme.fonts.display};
        font-size: ${({ $size }) => ($size === "large" ? "44px" : "30px")};
        font-weight: 800;
        letter-spacing: 1px;
        text-transform: uppercase;
    }

    code {
        padding: 4px 10px;
        border: 1px dashed #c3c8cf;
        border-radius: ${theme.radius.sm};
        background: ${theme.colors.white};
        color: ${theme.colors.text};
        font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
        font-size: ${({ $size }) => ($size === "large" ? "15px" : "11px")};
        font-weight: 600;
        letter-spacing: 0.3px;
        text-align: center;
        word-break: break-all;
    }

    span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: ${theme.colors.textMuted};
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.4px;
        text-transform: uppercase;

        svg {
            width: 13px;
            height: 13px;
        }
    }
`;
