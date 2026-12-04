import styled, { css } from "styled-components";
import { theme } from "../../../styles/theme";

export const Card = styled.article`
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.white};
    transition: border-color 0.2s ease, box-shadow 0.25s ease, transform 0.25s ease;

    /* Faixa amarela que acende no topo do card ao passar o mouse. */
    &::before {
        content: "";
        position: absolute;
        z-index: 2;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: ${theme.gradients.gold};
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.3s ease;
    }

    &:hover,
    &:focus-within {
        border-color: ${theme.colors.accent};
        box-shadow: ${theme.shadow.md};

        &::before {
            transform: scaleX(1);
        }
    }

    &:hover img {
        transform: scale(1.04);
    }
`;

export const ImageArea = styled.div`
    position: relative;

    > div {
        border-radius: 0;
    }

    /* No celular (1 coluna), a foto mais baixa evita rolar demais. */
    @media (max-width: 400px) {
        > div {
            aspect-ratio: 4 / 3;
        }
    }

    img {
        transition: transform 0.35s ease;
    }
`;

// Selo de estado (Novo / Seminovo / Reparado) sobre a foto.
export const Tag = styled.div`
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;

    span {
        box-shadow: ${theme.shadow.sm};
    }
`;

export const Info = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 8px;
    padding: 16px 16px 14px;
    border-top: 1px solid ${theme.colors.border};
`;

export const Meta = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 4px 10px;

    > span:first-child {
        color: ${theme.colors.primary};
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.8px;
        text-transform: uppercase;
    }
`;

export const Code = styled.span`
    padding: 2px 7px;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.surface};
    color: ${theme.colors.textMuted};
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 600;
`;

export const Name = styled.h3`
    margin-bottom: 4px;
    font-family: ${theme.fonts.display};
    font-size: 20px;
    font-weight: 700;
    line-height: 1.2;

    a {
        color: ${theme.colors.text};
        text-decoration: none;
        transition: color 0.2s ease;

        /* Link "esticado": cobre o card inteiro, então qualquer clique abre o produto. */
        &::after {
            content: "";
            position: absolute;
            inset: 0;
            z-index: 1;
        }

        &:focus-visible {
            outline: none;
        }
    }

    ${Card}:hover & a {
        color: ${theme.colors.primary};
    }

    ${Card}:has(a:focus-visible) & a {
        text-decoration: underline;
    }
`;

export const Actions = styled.div`
    position: relative;
    z-index: 2; /* fica acima do link esticado */
    display: flex;
    gap: 8px;
    margin-top: auto;
    padding-top: 12px;

    a,
    button {
        font-size: 13px;
        text-transform: uppercase;
    }
`;

export const WhatsAppIconLink = styled.a`
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.whatsapp};
    color: #0b3d1f;
    transition: filter 0.2s ease, transform 0.2s ease;

    &:hover {
        filter: brightness(0.95);
    }
`;

export const DetailsHint = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    color: ${theme.colors.textMuted};
    font-size: 12px;
    font-weight: 600;
    transition: color 0.2s ease, gap 0.2s ease;

    ${Card}:hover & {
        gap: 8px;
        color: ${theme.colors.primary};
    }
`;

// Selo vermelho para o que acabou de chegar.
export const NewBadge = styled.span`
    padding: 4px 10px;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
`;

// Selo amarelo com o desconto no PIX, no canto da foto.
export const PixBadge = styled.span`
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 4px 9px;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.accent};
    color: ${theme.colors.dark};
    font-size: 12px;
    font-weight: 800;
    box-shadow: ${theme.shadow.sm};
`;

// "Última unidade" em vermelho; "Esgotado" fica escuro.
export const StockBadge = styled.span<{ $tone: "last" | "out" }>`
    padding: 4px 10px;
    border-radius: ${theme.radius.sm};
    color: ${theme.colors.white};
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.5px;
    text-transform: uppercase;

    ${({ $tone }) =>
        $tone === "last"
            ? css`
                  background: ${theme.colors.primary};
              `
            : css`
                  background: ${theme.colors.dark};
              `}
`;
