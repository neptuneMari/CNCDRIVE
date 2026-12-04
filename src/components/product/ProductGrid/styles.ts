import styled, { keyframes } from "styled-components";
import { media, theme } from "../../../styles/theme";

export const Grid = styled.ul<{ $columns: number }>`
    display: grid;
    grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
    gap: 20px;
    margin: 0;
    padding: 0;
    list-style: none;

    ${media.desktop} {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    ${media.tablet} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }

    @media (max-width: 400px) {
        grid-template-columns: 1fr;
    }
`;

const shimmer = keyframes`
    from { background-position: 200% 0; }
    to { background-position: -200% 0; }
`;

export const SkeletonCard = styled.div`
    height: 420px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    background: linear-gradient(90deg, ${theme.colors.surface} 25%, #eceef1 50%, ${theme.colors.surface} 75%);
    background-size: 200% 100%;
    animation: ${shimmer} 1.4s linear infinite;
`;
