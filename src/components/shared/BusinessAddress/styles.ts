import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const Address = styled.address`
    font-size: 14px;
    font-style: normal;
    line-height: 1.7;

    a {
        display: inline-flex;
        align-items: flex-start;
        gap: 10px;
        color: inherit;
        text-decoration: none;
    }

    a:hover span {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    svg {
        flex-shrink: 0;
        margin-top: 3px;
        color: ${theme.colors.primary};
    }
`;
