import { Minus, Plus } from "lucide-react";

import { MAX_QUANTITY } from "../../../contexts/cart/cartReducer";
import { Wrapper } from "./styles";

interface QuantitySelectorProps {
    value: number;
    onChange: (value: number) => void;
    label: string;
    size?: "sm" | "md";
    max?: number; // ex.: quantidade em estoque
}

export const QuantitySelector = ({ value, onChange, label, size = "md", max = MAX_QUANTITY }: QuantitySelectorProps) => (
    <Wrapper $size={size} role="group" aria-label={label}>
        <button
            type="button"
            onClick={() => onChange(value - 1)}
            disabled={value <= 1}
            aria-label="Diminuir quantidade"
        >
            <Minus size={15} />
        </button>
        <output aria-live="polite">{value}</output>
        <button
            type="button"
            onClick={() => onChange(value + 1)}
            disabled={value >= Math.min(max, MAX_QUANTITY)}
            aria-label="Aumentar quantidade"
        >
            <Plus size={15} />
        </button>
    </Wrapper>
);
