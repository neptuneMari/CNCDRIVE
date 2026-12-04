import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const FloatLink = styled.a`
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 90;
    display: grid;
    place-items: center;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: ${theme.colors.whatsapp};
    color: ${theme.colors.white};
    box-shadow: 0 10px 24px rgb(37 211 102 / 35%);
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.07);
    }
`;
