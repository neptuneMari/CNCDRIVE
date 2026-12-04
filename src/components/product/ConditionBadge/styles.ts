import styled from "styled-components";

import { theme } from "../../../styles/theme";
import type { ProductCondition } from "../../../types";

type BadgeKind = ProductCondition | "fora-de-linha";

const colors: Record<BadgeKind, { background: string; color: string }> = {
    novo: { background: "#e8f7ee", color: theme.colors.success },
    seminovo: { background: "#eef3fb", color: "#2a5fa8" },
    usado: { background: "#f0f1f3", color: "#4a4f57" },
    reparado: { background: "#fff6e5", color: "#9a6200" },
    teste: { background: "#f3eefb", color: "#6b3fa8" },
    "fora-de-linha": { background: theme.colors.dark, color: theme.colors.accent },
};

export const Badge = styled.span<{ $condition: BadgeKind }>`
    display: inline-flex;
    align-self: flex-start;
    padding: 3px 9px;
    border-radius: ${theme.radius.pill};
    background: ${({ $condition }) => colors[$condition].background};
    color: ${({ $condition }) => colors[$condition].color};
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    white-space: nowrap;
`;
