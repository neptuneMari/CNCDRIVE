import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Stats = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
    margin: 0 0 20px;
    padding: 0;
    list-style: none;

    li {
        padding: 16px 18px;
        border: 1px solid ${theme.colors.border};
        border-left: 4px solid ${theme.colors.accent};
        border-radius: ${theme.radius.md};
        background: ${theme.colors.white};
    }

    strong {
        display: block;
        font-family: ${theme.fonts.display};
        font-size: 30px;
        line-height: 1;
    }

    span {
        color: ${theme.colors.textMuted};
        font-size: 13px;
    }

    ${media.mobile} {
        gap: 8px;

        li {
            padding: 12px;
        }

        strong {
            font-size: 24px;
        }

        span {
            font-size: 11px;
        }
    }
`;

export const Toolbar = styled.div`
    display: flex;
    gap: 12px;
    margin-bottom: 18px;

    label {
        position: relative;
        flex: 1;

        svg {
            position: absolute;
            top: 50%;
            left: 14px;
            color: ${theme.colors.textMuted};
            transform: translateY(-50%);
        }

        input {
            padding-left: 42px;
        }
    }

    select {
        width: 180px;
    }

    ${media.mobile} {
        flex-direction: column;

        select {
            width: 100%;
        }
    }
`;

export const ProductList = styled.ul`
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: grid;
        grid-template-columns: 56px minmax(0, 1fr) 130px 90px auto;
        align-items: center;
        gap: 16px;
        padding: 12px 4px;
        border-top: 1px solid ${theme.colors.border};
        transition: opacity 0.2s ease;

        &[aria-busy="true"] {
            opacity: 0.5;
        }

        > div:first-child {
            width: 56px;
            border: 1px solid ${theme.colors.border};
        }

        > strong {
            font-size: 14px;
            text-align: right;
        }
    }

    ${media.tablet} {
        li {
            grid-template-columns: 52px minmax(0, 1fr) auto;
            gap: 8px 12px;

            > div:first-child {
                grid-row: span 3;
                align-self: start;
                width: 52px;
            }

            > strong {
                text-align: left;
            }
        }
    }
`;

export const RowInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    a {
        overflow: hidden;
        color: ${theme.colors.text};
        font-weight: 700;
        text-decoration: none;
        text-overflow: ellipsis;
        white-space: nowrap;

        &:hover {
            color: ${theme.colors.primary};
        }
    }

    span {
        overflow: hidden;
        color: ${theme.colors.textMuted};
        font-size: 12px;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    code {
        font-size: 11px;
    }

    ${media.tablet} {
        grid-column: 2 / -1;
    }
`;

export const RowActions = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 6px;

    a,
    button {
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.sm};
        background: ${theme.colors.white};
        color: ${theme.colors.text};
        transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

        &:hover:not(:disabled) {
            border-color: ${theme.colors.accentDark};
            background: ${theme.colors.accentSoft};
        }

        &[data-danger]:hover:not(:disabled) {
            border-color: ${theme.colors.primary};
            background: ${theme.colors.primarySoft};
            color: ${theme.colors.primary};
        }

        &:disabled {
            cursor: wait;
        }
    }

    ${media.tablet} {
        grid-column: 2 / -1;
        justify-content: flex-start;
    }
`;

export const EmptyList = styled.p`
    padding: 40px 0;
    color: ${theme.colors.textMuted};
    text-align: center;
`;
