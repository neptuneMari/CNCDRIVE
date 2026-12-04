import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const AlertList = styled.ul`
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto auto;
        align-items: center;
        gap: 16px;
        padding: 14px 0;
        border-bottom: 1px solid ${theme.colors.border};

        &:last-child {
            border-bottom: 0;
        }

        &[data-done] {
            opacity: 0.6;
        }

        > div:first-child {
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        > div:last-child {
            display: flex;
            align-items: center;
            gap: 6px;
        }

        span {
            font-family: ui-monospace, monospace;
            font-size: 14px;
        }

        small {
            color: ${theme.colors.textMuted};
            font-size: 12px;
        }

        button {
            display: grid;
            place-items: center;
            width: 36px;
            height: 36px;
            border: 1px solid ${theme.colors.border};
            border-radius: ${theme.radius.sm};
            background: ${theme.colors.white};
            color: ${theme.colors.textMuted};

            &:hover {
                border-color: ${theme.colors.text};
                color: ${theme.colors.text};
            }
        }

        ${media.tablet} {
            grid-template-columns: 1fr;
            gap: 10px;
            justify-items: start;
        }
    }
`;
