import { Link } from "react-router";
import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Row = styled.article`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) 220px 150px;
    align-items: center;
    gap: 20px;
    padding: 14px 18px 14px 14px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.white};
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:hover {
        border-color: ${theme.colors.primary};
        box-shadow: ${theme.shadow.sm};
    }

    ${media.desktop} {
        grid-template-columns: 80px minmax(0, 1fr) 180px;

        > :last-child {
            grid-column: 2 / -1;
            justify-self: start;
        }
    }

    ${media.tablet} {
        grid-template-columns: 72px minmax(0, 1fr);
        gap: 12px;

        > :nth-child(3),
        > :last-child {
            grid-column: 2;
        }
    }
`;

export const Thumb = styled(Link)`
    display: block;
    overflow: hidden;
    aspect-ratio: 1;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.surface};

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`;

export const Info = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;

    h3 {
        font-size: 17px;
        line-height: 1.3;
    }

    h3 a {
        color: ${theme.colors.text};
        text-decoration: none;
    }

    h3 a:hover {
        color: ${theme.colors.primary};
    }
`;

export const Code = styled.span`
    overflow: hidden;
    color: ${theme.colors.textMuted};
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;

    strong {
        color: ${theme.colors.primary};
        text-transform: uppercase;
    }
`;

export const Badges = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    &:empty {
        display: none;
    }
`;

export const Stock = styled.span<{ $tone: "out" | "last" }>`
    padding: 3px 9px;
    border-radius: ${theme.radius.pill};
    background: ${({ $tone }) => ($tone === "out" ? theme.colors.dark : theme.colors.primarySoft)};
    color: ${({ $tone }) => ($tone === "out" ? theme.colors.white : theme.colors.primary)};
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
`;

export const Actions = styled.div`
    display: flex;
    justify-content: flex-end;

    a,
    button {
        width: 100%;
    }

    ${media.desktop} {
        a,
        button {
            width: auto;
        }
    }
`;
