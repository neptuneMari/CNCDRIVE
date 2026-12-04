import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const Card = styled.article`
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: 100%;
    padding: 20px 0 8px;
    border-top: 3px solid ${theme.colors.dark};
`;

export const LogoBox = styled.span`
    display: flex;
    align-items: center;
    height: 44px;
    overflow: hidden;

    img {
        width: min(100%, 170px);
        height: 40px;
        object-fit: contain;
        object-position: left center;
    }

    img[data-brand="Heidenhain"] {
        transform: scale(3.2, 2.4);
        transform-origin: left center;
    }

    img[data-brand="Okuma"] {
        transform: scale(2.4, 1.8);
        transform-origin: left center;
    }
`;

export const Description = styled.p`
    color: ${theme.colors.textMuted};
    font-size: 14px;
    line-height: 1.7;
`;

export const EquipmentList = styled.ul`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px 12px;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 13px;
        line-height: 1.45;
    }

    svg {
        flex-shrink: 0;
        margin-top: 1px;
        color: ${theme.colors.primary};
    }
`;

export const ContactLink = styled.a`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid ${theme.colors.border};
    color: ${theme.colors.primary};
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;

    &:hover {
        color: ${theme.colors.primaryDark};
    }
`;

export const MoreButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: 10px;
    padding: 0;
    border: 0;
    background: none;
    color: ${theme.colors.primary};
    font-size: 13px;
    font-weight: 700;

    svg {
        transition: transform 0.2s ease;
    }

    &[aria-expanded="true"] svg {
        transform: rotate(180deg);
    }

    &:hover {
        text-decoration: underline;
    }
`;
