import type { ProductCondition } from "../../../types";
import { conditionLabels } from "../../../data/conditions";
import { Badge } from "./styles";

interface ConditionBadgeProps {
    condition?: ProductCondition;
}

export const ConditionBadge = ({ condition }: ConditionBadgeProps) =>
    condition ? <Badge $condition={condition}>{conditionLabels[condition]}</Badge> : null;


export const DiscontinuedBadge = ({ show }: { show?: boolean }) =>
    show ? <Badge $condition="fora-de-linha">Fora de linha</Badge> : null;
