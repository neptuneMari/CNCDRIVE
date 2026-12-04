import styled from "styled-components";
import { media, theme } from "../../styles/theme";

// ---------- Cabeçalho compacto da página ----------

export const PageHead = styled.div`
    padding: 22px 0 18px;

    h1 {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
        margin-top: 8px;
        font-size: clamp(26px, 3vw, 34px);
    }

    h1 small {
        color: ${theme.colors.textMuted};
        font-family: ${theme.fonts.body};
        font-size: 15px;
        font-weight: 500;
    }
`;

export const Breadcrumb = styled.nav`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    color: ${theme.colors.textMuted};
    font-size: 13px;

    a {
        color: inherit;
        text-decoration: none;
    }

    a:hover {
        color: ${theme.colors.primary};
    }

    [aria-current] {
        color: ${theme.colors.text};
        font-weight: 600;
    }
`;

// ---------- Lateral de filtros + resultados ----------

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    align-items: start;
    gap: 28px;
    padding-bottom: 72px;

    ${media.desktop} {
        grid-template-columns: 1fr;
    }
`;

export const Sidebar = styled.aside`
    position: sticky;
    top: 140px;
    max-height: calc(100vh - 160px);
    overflow-y: auto;
    padding: 4px 18px 8px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.white};

    ${media.desktop} {
        display: none;
    }
`;

export const FilterGroup = styled.fieldset`
    margin: 0;
    padding: 16px 0;
    border: 0;
    border-bottom: 1px solid ${theme.colors.border};

    &:last-child {
        border-bottom: 0;
    }

    legend {
        float: left;
        width: 100%;
        margin-bottom: 10px;
        color: ${theme.colors.text};
        font-family: ${theme.fonts.display};
        font-size: 16px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.4px;
    }

    legend + * {
        clear: both;
    }
`;

export const CheckOption = styled.label<{ $checked: boolean }>`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 0;
    color: ${({ $checked }) => ($checked ? theme.colors.text : theme.colors.textMuted)};
    font-size: 14px;
    font-weight: ${({ $checked }) => ($checked ? 600 : 400)};
    cursor: pointer;

    input {
        position: absolute;
        opacity: 0;
        pointer-events: none;
    }

    > span {
        display: grid;
        flex-shrink: 0;
        place-items: center;
        width: 18px;
        height: 18px;
        border: 1.5px solid ${({ $checked }) => ($checked ? theme.colors.primary : "#b9bec6")};
        border-radius: 4px;
        background: ${({ $checked }) => ($checked ? theme.colors.primary : theme.colors.white)};
        color: ${theme.colors.white};
        transition: background 0.15s ease, border-color 0.15s ease;
    }

    input:focus-visible + span {
        outline: 2px solid ${theme.colors.accent};
        outline-offset: 2px;
    }

    small {
        margin-left: auto;
        padding: 1px 8px;
        border-radius: ${theme.radius.pill};
        background: ${theme.colors.surface};
        color: ${theme.colors.textMuted};
        font-size: 12px;
        font-weight: 600;
    }

    &:hover {
        color: ${theme.colors.text};
    }

    &:hover > span {
        border-color: ${theme.colors.primary};
    }
`;

export const PriceForm = styled.form`
    display: flex;
    align-items: center;
    gap: 6px;

    input {
        width: 100%;
        min-width: 0;
        height: 38px;
        padding: 0 10px;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.sm};
        font-size: 14px;

        &:focus {
            border-color: ${theme.colors.primary};
            outline: 0;
        }
    }

    span {
        color: ${theme.colors.textMuted};
    }

    button {
        flex-shrink: 0;
        height: 38px;
        padding: 0 12px;
        border: 0;
        border-radius: ${theme.radius.sm};
        background: ${theme.colors.dark};
        color: ${theme.colors.white};
        font-size: 13px;
        font-weight: 700;

        &:hover {
            background: ${theme.colors.primary};
        }
    }
`;

export const Results = styled.div`
    min-width: 0;
`;

// ---------- Barra acima dos produtos ----------

const control = `
    height: 44px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.white};
    font-size: 14px;
`;

export const Toolbar = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;

    ${media.tablet} {
        flex-wrap: wrap;
    }
`;

export const SearchField = styled.label`
    ${control}
    display: flex;
    flex: 1;
    align-items: center;
    gap: 10px;
    min-width: 0;
    padding: 0 14px;
    color: ${theme.colors.textMuted};

    &:focus-within {
        border-color: ${theme.colors.primary};
    }

    input {
        flex: 1;
        min-width: 0;
        height: 100%;
        border: 0;
        outline: 0;
        background: transparent;
        color: ${theme.colors.text};
    }

    ${media.tablet} {
        flex-basis: 100%;
    }
`;

export const FilterToggle = styled.button`
    ${control}
    display: none;
    align-items: center;
    gap: 8px;
    padding: 0 16px;
    color: ${theme.colors.text};
    font-weight: 700;

    b {
        display: grid;
        place-items: center;
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: ${theme.radius.pill};
        background: ${theme.colors.primary};
        color: ${theme.colors.white};
        font-size: 11px;
    }

    ${media.desktop} {
        display: inline-flex;
    }

    ${media.tablet} {
        flex: 1;
        justify-content: center;
    }
`;

export const SortSelect = styled.label`
    ${control}
    display: flex;
    align-items: center;
    gap: 6px;
    padding-left: 12px;

    span {
        color: ${theme.colors.textMuted};
        font-size: 13px;
        white-space: nowrap;
    }

    select {
        height: 100%;
        padding-right: 8px;
        border: 0;
        outline: 0;
        background: transparent;
        color: ${theme.colors.text};
        font-weight: 600;
    }

    ${media.tablet} {
        flex: 1;

        span {
            display: none;
        }

        select {
            width: 100%;
        }
    }
`;

export const ViewToggle = styled.div`
    ${control}
    display: flex;
    overflow: hidden;

    button {
        display: grid;
        place-items: center;
        width: 42px;
        border: 0;
        background: transparent;
        color: ${theme.colors.textMuted};
    }

    button + button {
        border-left: 1px solid ${theme.colors.border};
    }

    button[aria-pressed="true"] {
        background: ${theme.colors.dark};
        color: ${theme.colors.accent};
    }

    /* No celular a grade já vira uma coluna: o botão de lista só ocuparia espaço. */
    ${media.mobile} {
        display: none;
    }
`;

export const ChipList = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 18px;
    padding: 0;
    list-style: none;
`;

export const Chip = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 10px 0 12px;
    border: 1px solid ${theme.colors.dark};
    border-radius: ${theme.radius.pill};
    background: ${theme.colors.dark};
    color: ${theme.colors.white};
    font-size: 13px;
    font-weight: 600;

    svg {
        color: ${theme.colors.accent};
    }

    &:hover {
        background: ${theme.colors.primary};
        border-color: ${theme.colors.primary};
    }
`;

export const ClearChip = styled.button`
    height: 32px;
    padding: 0 12px;
    border: 0;
    background: none;
    color: ${theme.colors.primary};
    font-size: 13px;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;
`;

export const ListView = styled.ul`
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

// Último cartão da lista: pedido de ajuda pelo WhatsApp.
export const HelpCard = styled.a`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    height: 100%;
    min-height: 180px;
    padding: 24px;
    border: 2px dashed ${theme.colors.accentDark};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.accentSoft};
    color: ${theme.colors.text};
    text-decoration: none;
    transition: border-color 0.2s ease, transform 0.2s ease;

    svg {
        width: 34px;
        height: 34px;
        color: ${theme.colors.primary};
    }

    strong {
        font-family: ${theme.fonts.display};
        font-size: 22px;
    }

    span {
        color: ${theme.colors.textMuted};
        font-size: 14px;
        line-height: 1.6;
    }

    b {
        color: ${theme.colors.primary};
        font-size: 14px;
    }

    &:hover {
        border-color: ${theme.colors.primary};
    }
`;

export const EmptyState = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 60px 20px;
    border: 1px dashed ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    text-align: center;

    svg {
        color: #c3c8cf;
    }

    h2 {
        font-size: 20px;
    }

    p {
        max-width: 440px;
        margin-bottom: 8px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
    }

    > div {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
    }

    > div svg {
        color: inherit;
    }
`;

// ---------- Gaveta de filtros (celular e tablet) ----------

export const FilterDrawer = styled.div`
    position: fixed;
    inset: 0;
    z-index: 300;
    display: flex;
    justify-content: flex-end;
    background: rgb(18 19 23 / 55%);

    > div {
        display: flex;
        flex-direction: column;
        width: min(380px, 100%);
        height: 100%;
        background: ${theme.colors.white};
    }

    > div > div:nth-child(2) {
        flex: 1;
        overflow-y: auto;
        padding: 0 20px;
    }
`;

export const DrawerHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid ${theme.colors.border};

    strong {
        font-family: ${theme.fonts.display};
        font-size: 20px;
    }

    button {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border: 0;
        background: none;
        color: ${theme.colors.text};
    }
`;

export const DrawerFooter = styled.div`
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 10px;
    padding: 14px 20px;
    border-top: 1px solid ${theme.colors.border};
`;
