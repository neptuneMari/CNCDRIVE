import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const ContactGrid = styled.div`
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    align-items: start;
    gap: 40px;

    ${media.desktop} {
        grid-template-columns: 1fr;
    }
`;

export const InfoList = styled.div`
    display: grid;
    gap: 16px;
`;

export const InfoCard = styled.div`
    display: flex;
    gap: 16px;
    padding: 24px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};

    > svg {
        flex-shrink: 0;
        width: 26px;
        height: 26px;
        color: ${theme.colors.primary};
    }

    h2 {
        margin-bottom: 6px;
        font-size: 16px;
    }

    a,
    p {
        color: ${theme.colors.textMuted};
        font-size: 15px;
    }

    /* O endereço já tem ícone próprio; aqui o cartão já mostra um. */
    address svg {
        display: none;
    }
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding: 32px;
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.surface};

    h2 {
        font-size: 24px;
    }

    > p {
        margin-top: -10px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
    }

    button {
        align-self: flex-start;
    }

    ${media.mobile} {
        padding: 22px;

        button {
            align-self: stretch;
        }
    }
`;

export const FormRow = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;

    ${media.tablet} {
        grid-template-columns: 1fr;
    }
`;

export const Field = styled.label`
    display: flex;
    flex-direction: column;
    gap: 6px;

    span {
        font-size: 13px;
        font-weight: 600;
    }

    input,
    select,
    textarea {
        width: 100%;
        padding: 12px 14px;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.sm};
        background: ${theme.colors.white};
        resize: vertical;

        &:focus {
            border-color: ${theme.colors.primary};
            outline: none;
        }

        &[aria-invalid="true"] {
            border-color: ${theme.colors.primary};
        }
    }
`;

export const ErrorText = styled.small`
    color: ${theme.colors.primary};
    font-size: 12px;
    font-weight: 600;
`;
