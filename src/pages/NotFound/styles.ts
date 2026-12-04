import styled from "styled-components";
import { theme } from "../../styles/theme";

export const Wrapper = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 100px 0;
    text-align: center;

    strong {
        color: ${theme.colors.primary};
        font-size: 72px;
        line-height: 1;
    }

    h1 {
        font-size: 28px;
    }

    p {
        color: ${theme.colors.textMuted};
    }

    div {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        margin-top: 12px;
    }
`;
