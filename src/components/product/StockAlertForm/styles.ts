import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Box = styled.section`
    scroll-margin-top: 140px;
    padding: 22px;
    border: 2px dashed ${theme.colors.accentDark};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.accentSoft};

    h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 22px;
    }

    > p {
        margin: 6px 0 16px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
        line-height: 1.6;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        text-align: center;
    }
`;

export const Fields = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;

    input {
        min-height: 48px;
        padding: 0 14px;
        border: 1px solid #d5d9df;
        border-radius: ${theme.radius.md};
        background: ${theme.colors.white};
        font-size: 15px;

        &:focus {
            border-color: ${theme.colors.accentDark};
            outline: none;
            box-shadow: 0 0 0 3px rgb(255 194 14 / 25%);
        }
    }

    ${media.mobile} {
        grid-template-columns: 1fr;
    }
`;

export const ErrorText = styled.p`
    color: ${theme.colors.primaryDark};
    font-size: 13px;
    font-weight: 600;
`;

export const Done = styled.div`
    display: flex;
    gap: 12px;
    padding: 20px;
    border-radius: ${theme.radius.lg};
    background: #e8f7ee;
    color: #17643a;

    p {
        margin-top: 2px;
        font-size: 14px;
    }
`;
