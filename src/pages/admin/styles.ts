import styled, { css } from "styled-components";
import { media, theme } from "../../styles/theme";

// Peças visuais compartilhadas pelas telas do painel /admin.

export const Shell = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background: ${theme.colors.surface};
`;

export const TopBar = styled.header`
    position: sticky;
    top: 0;
    z-index: 50;
    background: ${theme.colors.dark};
    border-bottom: 4px solid ${theme.colors.accent};
    color: ${theme.colors.white};
`;

export const TopBarInner = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    width: min(1200px, 94%);
    min-height: 64px;
    margin: 0 auto;

    > a:first-child {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        color: inherit;
        text-decoration: none;
    }

    img {
        width: 38px;
        height: 38px;
    }

    strong {
        font-family: ${theme.fonts.display};
        font-size: 20px;
        letter-spacing: 0.5px;

        em {
            color: ${theme.colors.accent};
            font-style: normal;
        }
    }

    small {
        display: block;
        color: ${theme.colors.silver};
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 1.5px;
        text-transform: uppercase;
    }
`;

export const TopBarActions = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;

    > span {
        margin-right: 8px;
        color: #a9aeb6;
        font-size: 13px;

        ${media.tablet} {
            display: none;
        }
    }

    a,
    button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 38px;
        padding: 0 12px;
        border: 1px solid rgb(255 255 255 / 16%);
        border-radius: ${theme.radius.sm};
        background: transparent;
        color: ${theme.colors.white};
        font-size: 13px;
        font-weight: 600;
        text-decoration: none;

        &:hover {
            border-color: ${theme.colors.accent};
            color: ${theme.colors.accent};
        }
    }
`;

export const Main = styled.main`
    width: min(1200px, 94%);
    margin: 0 auto;
    padding: 32px 0 64px;

    ${media.tablet} {
        padding: 20px 0 48px;
    }
`;

export const PageHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 24px;

    h1 {
        font-size: clamp(28px, 4vw, 36px);
        line-height: 1.1;
    }

    p {
        margin-top: 4px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
    }
`;

export const Panel = styled.section`
    padding: 24px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.white};
    box-shadow: ${theme.shadow.sm};

    & + & {
        margin-top: 20px;
    }

    > h2 {
        margin-bottom: 18px;
        font-size: 20px;
    }

    ${media.mobile} {
        padding: 18px;
    }
`;

const controlStyles = css`
    width: 100%;
    min-height: 46px;
    padding: 10px 14px;
    border: 1px solid #d5d9df;
    border-radius: ${theme.radius.md};
    background: ${theme.colors.white};
    font-size: 15px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:focus {
        border-color: ${theme.colors.accentDark};
        outline: none;
        box-shadow: 0 0 0 3px rgb(255 194 14 / 25%);
    }

    &[aria-invalid="true"] {
        border-color: ${theme.colors.primary};
    }
`;

export const Input = styled.input`
    ${controlStyles}
`;

export const Select = styled.select`
    ${controlStyles}
`;

export const Textarea = styled.textarea`
    ${controlStyles}
    min-height: 110px;
    resize: vertical;
    line-height: 1.6;
`;

export const Field = styled.label`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;

    > span,
    > label > span {
        font-size: 13px;
        font-weight: 700;
    }

    /* Quando o Field é uma <div> com um <label> dentro (campo + botão). */
    > label {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    > small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        line-height: 1.5;
    }
`;

export const FieldGrid = styled.div<{ $columns?: number }>`
    display: grid;
    grid-template-columns: repeat(${({ $columns = 2 }) => $columns}, minmax(0, 1fr));
    gap: 18px;

    & + & {
        margin-top: 18px;
    }

    ${media.tablet} {
        grid-template-columns: 1fr;
    }
`;

export const Alert = styled.p<{ $tone?: "error" | "success" | "info" }>`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 18px;
    padding: 12px 14px;
    border-radius: ${theme.radius.md};
    font-size: 14px;
    line-height: 1.5;

    ${({ $tone = "info" }) =>
        ({
            error: css`
                background: ${theme.colors.primarySoft};
                color: ${theme.colors.primaryDark};
            `,
            success: css`
                background: #e8f7ee;
                color: #17643a;
            `,
            info: css`
                background: ${theme.colors.accentSoft};
                color: #6b4e00;
            `,
        })[$tone]}

    svg {
        flex-shrink: 0;
        margin-top: 1px;
    }
`;

export const StatusPill = styled.span<{ $active: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: ${theme.radius.pill};
    background: ${({ $active }) => ($active ? "#e8f7ee" : "#eef0f3")};
    color: ${({ $active }) => ($active ? "#17643a" : theme.colors.textMuted)};
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;

    &::before {
        content: "";
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: currentColor;
    }
`;

// Tela centralizada (login, carregando, sem permissão).
export const CenterScreen = styled.div`
    display: grid;
    place-items: center;
    min-height: 100vh;
    padding: 24px;
    background:
        radial-gradient(circle at 80% 10%, rgb(215 25 32 / 25%), transparent 40%),
        radial-gradient(circle at 10% 90%, rgb(255 194 14 / 12%), transparent 35%),
        ${theme.colors.dark};
`;

export const AuthCard = styled.div`
    width: min(420px, 100%);
    padding: 36px 32px;
    border-top: 5px solid ${theme.colors.accent};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.white};
    box-shadow: 0 30px 70px rgb(0 0 0 / 40%);

    > img {
        display: block;
        width: 72px;
        height: 72px;
        margin: 0 auto 14px;
    }

    > h1 {
        font-size: 28px;
        text-align: center;
    }

    > p {
        margin: 6px 0 24px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
        line-height: 1.6;
        text-align: center;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    code {
        padding: 2px 6px;
        border-radius: 4px;
        background: ${theme.colors.surface};
        font-size: 12px;
    }

    ${media.mobile} {
        padding: 28px 20px;
    }
`;
