import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const FormLayout = styled.form`
    display: grid;
    grid-template-columns: minmax(0, 1fr) 340px;
    align-items: start;
    gap: 20px;

    > aside {
        position: sticky;
        top: 88px;
    }

    ${media.desktop} {
        grid-template-columns: 1fr;

        > aside {
            position: static;
        }
    }
`;

export const Checkbox = styled.label`
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 18px;
    padding: 14px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.surface};
    cursor: pointer;

    input {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        margin-top: 1px;
        accent-color: ${theme.colors.primary};
    }

    span {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    strong {
        font-size: 14px;
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        line-height: 1.5;
    }
`;

export const PhotoBox = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;

    > div:first-child {
        margin-bottom: 6px;
        border: 1px dashed #c3c8cf;
    }

    > small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        line-height: 1.5;
        text-align: center;
    }
`;

// A prévia é só para olhar: os botões do card não funcionam aqui.
export const PreviewBox = styled.div`
    max-width: 300px;
    margin: 0 auto;
    pointer-events: none;
    user-select: none;
`;

export const StickyActions = styled.div`
    position: sticky;
    bottom: 0;
    z-index: 10;
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    grid-column: 1 / -1;
    padding: 14px 0;
    border-top: 1px solid ${theme.colors.border};
    background: ${theme.colors.surface};

    ${media.mobile} {
        > :last-child {
            flex: 1;
        }
    }
`;

export const BackToList = styled.button`
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    gap: 5px;
    padding: 0;
    border: 0;
    background: none;
    color: ${theme.colors.primary};
    font-size: 12px;
    font-weight: 700;

    &:hover {
        text-decoration: underline;
    }
`;
