import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const PageHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 28px;

    h1 {
        font-size: clamp(28px, 3.6vw, 38px);
        letter-spacing: -0.8px;
    }
`;

export const PageLayout = styled.div`
    display: grid;
    grid-template-columns: 1fr 380px;
    align-items: start;
    gap: 40px;

    ${media.desktop} {
        grid-template-columns: 1fr;
    }
`;

export const CartTable = styled.table`
    width: 100%;
    margin-bottom: 16px;
    border-collapse: collapse;

    th {
        padding: 0 12px 12px;
        border-bottom: 1px solid ${theme.colors.border};
        color: ${theme.colors.textMuted};
        font-size: 12px;
        font-weight: 700;
        text-align: left;
        text-transform: uppercase;
    }

    td {
        padding: 18px 12px;
        border-bottom: 1px solid ${theme.colors.border};
        vertical-align: middle;
    }

    /* No celular a tabela vira uma lista de cartões. */
    ${media.tablet} {
        thead {
            display: none;
        }

        tr {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 12px;
            padding: 16px 0;
            border-bottom: 1px solid ${theme.colors.border};
        }

        td {
            padding: 0;
            border: 0;
        }

        td:first-child {
            grid-column: 1 / -1;
        }
    }
`;

export const ItemName = styled.div`
    display: flex;
    align-items: center;
    gap: 14px;

    > div:first-child {
        flex: 0 0 72px;
    }

    > div:last-child {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    a {
        font-weight: 700;
        text-decoration: none;

        &:hover {
            color: ${theme.colors.primary};
        }
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
    }
`;

export const ItemPrice = styled.strong`
    font-size: 16px;
    white-space: nowrap;
`;

export const RemoveButton = styled.button`
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 0;
    border-radius: ${theme.radius.sm};
    background: transparent;
    color: ${theme.colors.textMuted};

    &:hover {
        background: ${theme.colors.primarySoft};
        color: ${theme.colors.primary};
    }
`;

export const Summary = styled.aside`
    position: sticky;
    top: 150px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 26px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.surface};

    h2 {
        font-size: 19px;
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        line-height: 1.5;
    }

    ${media.desktop} {
        position: static;
    }
`;

export const SummaryRow = styled.div`
    display: flex;
    justify-content: space-between;
    font-size: 15px;

    strong {
        font-size: 20px;
    }
`;

export const FormField = styled.label`
    display: flex;
    flex-direction: column;
    gap: 6px;

    span {
        font-size: 13px;
        font-weight: 600;
    }

    input,
    textarea {
        width: 100%;
        padding: 11px 12px;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.sm};
        background: ${theme.colors.white};
        resize: vertical;

        &:focus {
            border-color: ${theme.colors.primary};
            outline: none;
        }
    }
`;

export const EmptyCart = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    padding: 40px 0;
    text-align: center;

    svg {
        color: #c3c8cf;
    }

    h1 {
        font-size: 28px;
    }

    p {
        margin-bottom: 8px;
        color: ${theme.colors.textMuted};
    }
`;
