import styled, { keyframes } from "styled-components";
import { media, theme } from "../../../styles/theme";

const pop = keyframes`
    from {
        opacity: 0;
        transform: translateY(12px) scale(0.98);
    }

    to {
        opacity: 1;
        transform: none;
    }
`;

export const Dialog = styled.dialog`
    width: min(760px, 94vw);
    max-height: 90vh;
    padding: 28px;
    border: 0;
    border-top: 5px solid ${theme.colors.accent};
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.white};
    color: ${theme.colors.text};
    box-shadow: 0 30px 80px rgb(0 0 0 / 35%);
    animation: ${pop} 0.25s ease;

    &::backdrop {
        background: rgb(10 11 13 / 70%);
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    label {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 14px;
        font-weight: 700;
    }

    input {
        min-height: 52px;
        padding: 0 16px;
        border: 2px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        font-family: ui-monospace, monospace;
        font-size: 18px;

        &:focus {
            border-color: ${theme.colors.accentDark};
            outline: none;
        }
    }

    > button:last-child {
        margin-top: 14px;
    }

    ${media.mobile} {
        padding: 20px;
    }
`;

export const Header = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;

    small {
        color: ${theme.colors.primary};
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 1px;
        text-transform: uppercase;
    }

    h2 {
        margin-top: 4px;
        font-size: clamp(24px, 3vw, 30px);
        line-height: 1.1;
    }

    button {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 50%;
        background: ${theme.colors.surface};
        color: ${theme.colors.text};
    }
`;

export const Steps = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    margin: 18px 0 20px;

    span {
        height: 5px;
        border-radius: 3px;
        background: ${theme.colors.border};
        transition: background 0.3s ease;

        &[data-done] {
            background: ${theme.colors.accent};
        }
    }
`;

export const ChoiceGrid = styled.ul<{ $text?: boolean }>`
    display: grid;
    grid-template-columns: repeat(${({ $text }) => ($text ? 3 : 4)}, minmax(0, 1fr));
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;

    ${media.tablet} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
`;

export const Choice = styled.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    min-height: 104px;
    padding: 12px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.white};
    color: ${theme.colors.text};
    transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;

    img {
        max-width: 100%;
        height: 28px;
        object-fit: contain;
    }

    img[data-brand="Heidenhain"] {
        transform: scale(3);
    }

    img[data-brand="Okuma"] {
        transform: scale(2.4);
    }

    b {
        font-family: ${theme.fonts.display};
        font-size: 18px;
    }

    > svg {
        color: ${theme.colors.textMuted};
    }

    span {
        font-size: 14px;
        font-weight: 700;
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
    }

    &:hover {
        border-color: ${theme.colors.accentDark};
        background: ${theme.colors.accentSoft};
    }
`;

export const Result = styled.p<{ $empty: boolean }>`
    padding: 16px 18px;
    border-radius: ${theme.radius.md};
    background: ${({ $empty }) => ($empty ? theme.colors.primarySoft : "#e8f7ee")};
    color: ${({ $empty }) => ($empty ? theme.colors.primaryDark : "#17643a")};
    font-size: 15px;
    line-height: 1.5;

    strong {
        font-size: ${({ $empty }) => ($empty ? "15px" : "22px")};
    }
`;

export const Footer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;

    > a:last-child:not(:first-child) {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: ${theme.colors.textMuted};
        font-size: 13px;
        font-weight: 600;
    }
`;
