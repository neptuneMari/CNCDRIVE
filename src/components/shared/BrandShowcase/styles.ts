import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Header = styled.div`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 28px;
    padding-bottom: 20px;
    border-bottom: 3px solid ${theme.colors.primary};

    p {
        margin-top: 10px;
        color: ${theme.colors.textMuted};
        font-size: 15px;
    }

    ${media.tablet} {
        flex-direction: column;
        align-items: flex-start;
    }
`;

export const LogoBox = styled.div`
    height: 48px;

    img {
        width: auto;
        height: 100%;
    }
`;
