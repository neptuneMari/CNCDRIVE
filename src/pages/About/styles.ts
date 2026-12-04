import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const StoryGrid = styled.div`
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    align-items: center;
    gap: 64px;

    ${media.desktop} {
        grid-template-columns: 1fr;
        gap: 40px;
    }
`;

export const StoryText = styled.div`
    > div {
        margin-bottom: 20px;
    }

    p {
        margin-top: 14px;
        color: ${theme.colors.textMuted};
        font-size: 16px;
        line-height: 1.8;
    }
`;

export const ActivityGrid = styled.ul`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 28px;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: grid;
        grid-template-columns: 26px 1fr;
        gap: 2px 12px;
        padding: 16px 0;
        border-top: 1px solid ${theme.colors.border};
    }

    svg {
        grid-row: span 2;
        width: 22px;
        height: 22px;
        margin-top: 2px;
        color: ${theme.colors.primary};
    }

    strong {
        font-size: 16px;
    }

    span {
        color: ${theme.colors.textMuted};
        font-size: 14px;
    }

    ${media.mobile} {
        grid-template-columns: 1fr;
    }
`;

export const ValueGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 32px;

    article {
        padding: 18px 0 8px;
        border-top: 3px solid ${theme.colors.dark};
    }

    svg {
        width: 24px;
        height: 24px;
        color: ${theme.colors.primary};
    }

    h3 {
        margin-top: 10px;
        font-size: 19px;
    }

    p {
        margin-top: 6px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
        line-height: 1.65;
    }

    ${media.tablet} {
        grid-template-columns: 1fr;
        gap: 20px;
    }
`;

export const LocationGrid = styled.div`
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 32px;

    ${media.desktop} {
        grid-template-columns: 1fr;
    }
`;

export const LocationCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 32px;
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.dark};
    color: #c9ced6;

    > svg {
        color: ${theme.colors.primary};
    }

    h2 {
        color: ${theme.colors.white};
        font-size: 24px;
    }

    p {
        font-size: 15px;
        line-height: 1.7;
    }
`;

export const MapFrame = styled.iframe`
    width: 100%;
    min-height: 360px;
    border: 0;
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.surface};
`;

export const SituationGrid = styled(ValueGrid)`
    grid-template-columns: repeat(4, minmax(0, 1fr));

    article {
        border-top-color: ${theme.colors.primary};
    }

    b {
        color: ${theme.colors.primary};
        font-family: ${theme.fonts.display};
        font-size: 34px;
        font-weight: 800;
        line-height: 1;
    }

    ${media.desktop} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    ${media.mobile} {
        grid-template-columns: 1fr;
    }
`;

export const LegalLine = styled.p`
    && {
        color: ${theme.colors.textMuted};
        font-size: 13px;
    }
`;
