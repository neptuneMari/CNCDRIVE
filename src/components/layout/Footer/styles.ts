import { Link } from "react-router";
import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const FooterBar = styled.footer`
    margin-top: auto;
    position: relative;
    background: ${theme.colors.dark};
    color: #aeb4bd;
    border-top: 4px solid ${theme.colors.accent};
`;

export const Columns = styled.div`
    display: grid;
    grid-template-columns: 1.4fr 0.8fr 0.8fr 1.3fr;
    gap: 40px;
    width: min(${theme.container}, 92%);
    margin: 0 auto;
    padding: 56px 0 40px;

    ${media.desktop} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    ${media.mobile} {
        grid-template-columns: 1fr;
        gap: 32px;
    }
`;

export const Column = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 14px;
    line-height: 1.7;

    h2 {
        margin-bottom: 4px;
        color: ${theme.colors.white};
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
    }

    ul {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    a {
        text-decoration: none;
        transition: color 0.2s ease;

        &:hover {
            color: ${theme.colors.accent};
        }
    }
`;

export const FooterBrand = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: ${theme.colors.white};
    font-family: ${theme.fonts.display};
    font-size: 26px;
    font-weight: 800;
    letter-spacing: 0.5px;

    em {
        color: ${theme.colors.accent};
        font-style: normal;
    }

    img {
        width: 48px;
        height: 48px;
    }
`;

export const InfoLine = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin: 0;

    svg {
        flex-shrink: 0;
        color: ${theme.colors.accent};
    }
`;

export const Payments = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 24px;
    width: min(${theme.container}, 92%);
    margin: 0 auto;
    padding: 20px 0;
    border-top: 1px solid rgb(255 255 255 / 8%);
    font-size: 13px;

    span {
        display: inline-flex;
        align-items: center;
        gap: 8px;
    }

    span:first-child {
        color: ${theme.colors.white};
        font-weight: 700;
    }

    svg {
        color: ${theme.colors.accent};
    }
`;

export const Bottom = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 24px;
    padding: 20px 4%;
    border-top: 1px solid rgb(255 255 255 / 8%);
    font-size: 12px;
    text-align: center;
`;

// Quase invisível de propósito: quem é da equipe sabe que está ali.
export const StaffLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: inherit;
    font-size: 11px;
    text-decoration: none;
    opacity: 0.45;
    transition: opacity 0.2s ease, color 0.2s ease;

    &:hover,
    &:focus-visible {
        color: ${theme.colors.accent};
        opacity: 1;
    }
`;
