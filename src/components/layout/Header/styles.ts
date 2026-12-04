import { Link } from "react-router";
import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

// Topo de loja em duas linhas: grafite (logo, busca, contato, carrinho)
// e vermelha (categorias e páginas), com as cores da logo.
export const HeaderBar = styled.header`
    position: sticky;
    top: 0;
    z-index: 100;
    background: ${theme.colors.dark};
    color: ${theme.colors.white};
    box-shadow: 0 6px 24px rgb(0 0 0 / 18%);
`;

// ---------- Linha 1: grafite ----------

export const MainRow = styled.div`
    border-bottom: 1px solid rgb(255 255 255 / 6%);
`;

export const MainInner = styled.div`
    display: flex;
    align-items: center;
    gap: 22px;
    width: min(${theme.container}, 92%);
    min-height: 80px;
    margin: 0 auto;

    ${media.desktop} {
        flex-wrap: wrap;
        gap: 10px 12px;
        min-height: 0;
        padding: 10px 0 12px;
    }
`;

const linkStyles = `
    color: #d4d7dc;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover,
    &.active {
        color: ${theme.colors.white};
    }
`;

export const Brand = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
    text-decoration: none;

    img {
        width: 52px;
        height: 52px;
        object-fit: contain;
    }

    > span {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    ${media.mobile} {
        img {
            width: 44px;
            height: 44px;
        }
    }
`;
export const BrandName = styled.span`
    color: ${theme.colors.white};
    font-family: ${theme.fonts.display};
    font-size: 26px;
    font-weight: 800;
    letter-spacing: 0.5px;
    line-height: 1;

    em {
        color: ${theme.colors.accent};
        font-style: normal;
    }

    ${media.mobile} {
        font-size: 22px;
    }
`;
export const BrandTagline = styled.span`
    color: ${theme.colors.silver};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2.4px;
    text-transform: uppercase;
`;

export const SearchForm = styled.form`
    display: flex;
    flex: 1;
    align-items: center;
    min-width: 0;
    height: 48px;
    overflow: hidden;
    border: 2px solid transparent;
    border-radius: ${theme.radius.md};
    background: ${theme.colors.white};
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:focus-within {
        border-color: ${theme.colors.accent};
        box-shadow: 0 0 0 4px rgb(255 194 14 / 20%);
    }

    input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0 8px 0 16px;
        border: 0;
        outline: 0;
        background: transparent;
        color: ${theme.colors.text};
        font-size: 15px;

        &::placeholder {
            color: #8b919b;
        }
    }

    button {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 100%;
        padding: 0 20px;
        border: 0;
        background: ${theme.colors.accent};
        color: ${theme.colors.dark};
        font-size: 14px;
        font-weight: 800;
        text-transform: uppercase;
        transition: background 0.2s ease;

        &:hover {
            background: #ffd84d;
        }
    }

    ${media.desktop} {
        order: 10;
        flex-basis: 100%;
        height: 44px;
    }

    ${media.mobile} {
        input {
            font-size: 14px;
        }

        button {
            padding: 0 14px;
        }

        button span {
            display: none;
        }
    }
`;

// Bloco com ícone + duas linhas (rótulo pequeno e valor), usado no contato, painel e carrinho.
const infoBlock = `
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 10px;
    color: ${theme.colors.white};
    text-decoration: none;

    > svg {
        width: 30px;
        height: 30px;
        flex-shrink: 0;
    }

    > span {
        display: flex;
        flex-direction: column;
        line-height: 1.2;
        text-align: left;
    }

    small {
        color: ${theme.colors.silver};
        font-size: 11px;
        font-weight: 500;
    }

    strong {
        font-size: 14px;
        font-weight: 800;
    }
`;

export const ContactBlock = styled.a`
    ${infoBlock}

    > svg {
        color: ${theme.colors.whatsapp};
    }

    &:hover strong {
        color: ${theme.colors.accent};
    }

    @media (max-width: 1200px) {
        > span {
            display: none;
        }
    }

    ${media.desktop} {
        display: none;
    }
`;

export const StaffLink = styled(Link)`
    ${infoBlock}

    > svg {
        width: 26px;
        height: 26px;
        color: ${theme.colors.silver};
    }

    strong {
        font-size: 13px;
    }

    &:hover strong,
    &:hover > svg {
        color: ${theme.colors.accent};
    }

    @media (max-width: 1200px) {
        > span {
            display: none;
        }
    }

    ${media.desktop} {
        display: none;
    }
`;

export const CartButton = styled.button`
    ${infoBlock}
    padding: 6px 12px 6px 8px;
    border: 1px solid rgb(255 255 255 / 14%);
    border-radius: ${theme.radius.md};
    background: transparent;

    > span:first-child {
        position: relative;
        display: grid;
        place-items: center;
    }

    > span:first-child svg {
        width: 26px;
        height: 26px;
        color: ${theme.colors.accent};
    }

    strong {
        color: ${theme.colors.accent};
    }

    &:hover {
        border-color: ${theme.colors.accent};
    }

    ${media.desktop} {
        margin-left: auto;
    }

    ${media.tablet} {
        padding: 6px;
        border: 0;

        > span:last-child {
            display: none;
        }
    }
`;

export const CartBadge = styled.span`
    position: absolute;
    top: -8px;
    right: -10px;
    display: grid;
    place-items: center;
    min-width: 20px;
    height: 20px;
    padding: 0 5px;
    border: 2px solid ${theme.colors.dark};
    border-radius: ${theme.radius.pill};
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    font-size: 10px;
    font-weight: 800;
`;

export const IconButton = styled.button`
    display: none;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: ${theme.radius.sm};
    background: transparent;
    color: ${theme.colors.white};

    &:hover {
        background: rgb(255 255 255 / 8%);
        color: ${theme.colors.accent};
    }

    ${media.desktop} {
        display: grid;
        margin-left: -8px;
    }
`;

// ---------- Linha 2: faixa vermelha ----------

export const NavRow = styled.div`
    background: ${theme.colors.primary};

    ${media.desktop} {
        display: none;
    }
`;

export const NavInner = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;
    width: min(${theme.container}, 92%);
    height: 48px;
    margin: 0 auto;
`;

export const CategoriesButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    height: 100%;
    margin-right: 14px;
    padding: 0 18px;
    border: 0;
    background: ${theme.colors.primaryDark};
    color: ${theme.colors.white};
    font-size: 14px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.3px;

    svg:last-child {
        transition: transform 0.2s ease;
    }

    &[aria-expanded="true"] {
        background: ${theme.colors.dark};
        color: ${theme.colors.accent};
    }

    &[aria-expanded="true"] svg:last-child {
        transform: rotate(180deg);
    }

    &:hover {
        background: ${theme.colors.dark};
    }
`;

export const Nav = styled.nav`
    display: flex;
    align-items: center;
    height: 100%;

    a {
        display: inline-flex;
        align-items: center;
        height: 100%;
        padding: 0 14px;
        color: ${theme.colors.white};
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
        transition: background 0.2s ease;
    }

    a:hover {
        background: rgb(0 0 0 / 14%);
    }

    a.active {
        background: rgb(0 0 0 / 22%);
        box-shadow: inset 0 -3px 0 ${theme.colors.accent};
    }
`;

export const FinderLink = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    margin-left: auto;
    padding: 0 14px;
    border: 1px solid rgb(255 255 255 / 45%);
    border-radius: ${theme.radius.sm};
    background: transparent;
    color: ${theme.colors.white};
    font-size: 13px;
    font-weight: 700;

    &:hover {
        border-color: ${theme.colors.white};
        background: rgb(255 255 255 / 10%);
    }
`;

export const OutOfLineLink = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    padding: 0 14px;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.accent};
    color: ${theme.colors.dark};
    font-size: 13px;
    font-weight: 800;
    text-decoration: none;
    white-space: nowrap;

    &:hover {
        background: #ffd84d;
    }
`;

// ---------- Menu "Todas as categorias" ----------

export const MenuPanel = styled.div`
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 60;
    padding: 24px;
    border-top: 4px solid ${theme.colors.accent};
    border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
    background: ${theme.colors.white};
    color: ${theme.colors.text};
    box-shadow: 0 24px 60px rgb(18 19 23 / 25%);
`;

export const MenuGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 2fr;
    gap: 32px;
`;

export const MenuColumn = styled.div<{ $wide?: boolean }>`
    h2 {
        margin-bottom: 10px;
        padding-bottom: 8px;
        border-bottom: 2px solid ${theme.colors.border};
        color: ${theme.colors.primary};
        font-size: 15px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    ul {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    ul:not([data-brands]) a {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 6px;
        border-radius: ${theme.radius.sm};
        color: ${theme.colors.text};
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;

        svg {
            color: ${theme.colors.primary};
        }

        small {
            margin-left: auto;
            color: ${theme.colors.textMuted};
            font-size: 12px;
        }

        &:hover {
            background: ${theme.colors.surface};
            color: ${theme.colors.primary};
        }

        &[data-hot] {
            color: ${theme.colors.primary};
        }
    }

    ul[data-brands] {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
    }
`;

export const BrandTile = styled(Link)`
    display: grid;
    place-items: center;
    height: 58px;
    padding: 8px 12px;
    overflow: hidden;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.sm};
    color: ${theme.colors.text};
    text-decoration: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    img {
        max-width: 100%;
        height: 26px;
        object-fit: contain;
    }

    /* Esses dois arquivos têm muita sobra em volta do desenho. */
    img[data-brand="Heidenhain"] {
        transform: scale(3);
    }

    img[data-brand="Okuma"] {
        transform: scale(2.4);
    }

    b {
        font-family: ${theme.fonts.display};
        font-size: 16px;
    }

    &:hover {
        border-color: ${theme.colors.primary};
        box-shadow: ${theme.shadow.sm};
    }
`;

export const MenuFooter = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid ${theme.colors.border};

    button {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        padding: 0 16px;
        border: 0;
        border-radius: ${theme.radius.sm};
        background: ${theme.colors.accent};
        color: ${theme.colors.dark};
        font-size: 14px;
        font-weight: 800;
    }

    a {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: ${theme.colors.primary};
        font-weight: 700;
        text-decoration: none;
    }
`;

// ---------- Menu do celular ----------

export const QuoteLink = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 48px;
    padding: 0 18px;
    border-radius: ${theme.radius.sm};
    background: ${theme.gradients.gold};
    color: ${theme.colors.dark};
    font-size: 14px;
    font-weight: 800;
    text-decoration: none;
`;

export const MobileBrands = styled.div`
    padding: 18px 0 4px;

    > span {
        color: ${theme.colors.silver};
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 1px;
        text-transform: uppercase;
    }

    div {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
    }

    a {
        padding: 8px 14px;
        border: 1px solid rgb(255 255 255 / 16%);
        border-radius: ${theme.radius.pill};
        color: #e4e6ea;
        font-size: 13px;
        font-weight: 600;
        text-decoration: none;

        &:hover {
            border-color: ${theme.colors.accent};
            color: ${theme.colors.accent};
        }
    }
`;
export const MobileStaffLink = styled(Link)`
    && {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        margin-top: 10px;
        padding: 10px;
        border-bottom: 0;
        color: #7d838c;
        font-size: 13px;
        font-weight: 500;
        text-decoration: none;
    }
`;
export const MobileFinderButton = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    margin: 12px 0 4px;
    border: 0;
    border-radius: ${theme.radius.md};
    background: ${theme.colors.accent};
    color: ${theme.colors.dark};
    font-size: 15px;
    font-weight: 800;
`;
export const MobileNav = styled.nav`
    display: none;

    ${media.desktop} {
        display: flex;
        flex-direction: column;
        max-height: calc(100vh - 120px);
        overflow-y: auto;
        padding: 6px 4% 24px;
        border-top: 1px solid rgb(255 255 255 / 10%);
        background: ${theme.colors.dark};

        > a {
            ${linkStyles}
            padding: 14px 0;
            border-bottom: 1px solid rgb(255 255 255 / 8%);
            font-size: 16px;
        }

        > a.active {
            color: ${theme.colors.accent};
        }

        > a:nth-last-child(2) {
            display: inline-flex;
            align-self: stretch;
            justify-content: center;
            margin-top: 18px;
            padding: 0 16px;
            border-bottom: 0;
            color: ${theme.colors.dark};
        }
    }
`;
