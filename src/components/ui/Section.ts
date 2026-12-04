import styled from "styled-components";
import { media, theme } from "../../styles/theme";

type SectionTone = "white" | "surface" | "dark";

const backgrounds: Record<SectionTone, string> = {
    white: theme.colors.white,
    surface: theme.colors.surface,
    dark: theme.colors.dark,
};


export const Section = styled.section<{ $tone?: SectionTone }>`
    padding: 80px 0;
    background: ${({ $tone = "white" }) => backgrounds[$tone]};
    color: ${({ $tone }) => ($tone === "dark" ? theme.colors.white : "inherit")};

    ${media.tablet} {
        padding: 56px 0;
    }
`;
