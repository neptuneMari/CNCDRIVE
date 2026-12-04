import styled from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Hero = styled.section`
    position: relative;
    overflow: hidden;
    padding: 64px 0 56px;
    background: ${theme.colors.dark};
    color: ${theme.colors.white};

    &::before {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 6px;
        background: ${theme.hazardStripe};
        opacity: 0.9;
    }


    ${media.tablet} {
        padding: 44px 0 40px;
    }
`;

export const Content = styled.div`
    position: relative;
    z-index: 1;
    max-width: 760px;

    > span:first-child {
        color: ${theme.colors.accent};
    }

    h1 {
        margin-top: 14px;
        font-size: clamp(38px, 5vw, 60px);
        line-height: 1.02;
    }

    p {
        margin-top: 16px;
        color: #c9ced6;
        font-size: 16px;
        line-height: 1.75;
    }
`;
