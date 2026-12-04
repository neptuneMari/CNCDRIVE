import styled from "styled-components";
import { media, theme } from "../../styles/theme";

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 240px 1fr;
    align-items: start;
    gap: 56px;

    ${media.desktop} {
        grid-template-columns: 1fr;
        gap: 28px;
    }
`;

export const Sidebar = styled.nav`
    position: sticky;
    top: 150px;
    padding: 20px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};

    > span {
        color: ${theme.colors.textMuted};
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
    }

    ul {
        display: grid;
        gap: 4px;
        margin: 12px 0 0;
        padding: 0;
        list-style: none;
    }

    a {
        display: block;
        padding: 8px 0;
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;

        &:hover {
            color: ${theme.colors.primary};
        }
    }

    ${media.desktop} {
        position: static;

        ul {
            display: flex;
            flex-wrap: wrap;
            gap: 4px 18px;
        }
    }
`;

export const Content = styled.div`
    display: grid;
    gap: 40px;
    max-width: 760px;
`;

export const PolicyBlock = styled.section`
    h2 {
        margin-bottom: 14px;
        padding-bottom: 10px;
        border-bottom: 2px solid ${theme.colors.primary};
        font-size: 24px;
        letter-spacing: -0.4px;
    }

    p {
        margin-top: 10px;
        color: ${theme.colors.textMuted};
        font-size: 16px;
        line-height: 1.75;
    }
`;

export const HelpBox = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 26px;
    border-radius: ${theme.radius.lg};
    background: ${theme.colors.surface};

    h2 {
        font-size: 19px;
    }

    p {
        margin-top: 4px;
        color: ${theme.colors.textMuted};
        font-size: 14px;
    }

    ${media.tablet} {
        flex-direction: column;
        align-items: flex-start;
    }
`;
