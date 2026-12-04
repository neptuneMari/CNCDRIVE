import { useState } from "react";
import type { FormEvent } from "react";
import { Check } from "lucide-react";

import { conditionLabels } from "../../data/conditions";
import type { ListParam } from "../../hooks/useProductFilters";
import type { Product, ProductCondition } from "../../types";
import { availabilityValues, countBy } from "../../utils/productFilters";
import type { AvailabilityOption, FacetKey, ProductFilterState } from "../../utils/productFilters";
import { CheckOption, FilterGroup, PriceForm } from "./styles";

const availabilityLabels: Record<AvailabilityOption, string> = {
    "em-estoque": "Pronta entrega",
    "com-preco": "Com preço no site",
    "fora-de-linha": "Fora de linha",
};

interface FilterPanelProps {
    products: Product[];
    filters: ProductFilterState;
    onToggle: (key: ListParam, value: string) => void;
    onPriceChange: (min: string, max: string) => void;
}

interface Option {
    value: string;
    label: string;
    count: number;
}

// Monta as opções de um grupo: só aparecem as que trazem alguma peça
// (ou as que já estão marcadas, para poder desmarcar).
const buildOptions = <T extends string>(
    counts: Map<T, number>,
    selected: string[],
    labelOf: (value: T) => string,
    order?: T[]
): Option[] => {
    const values = order ?? ([...counts.keys()].sort((a, b) => a.localeCompare(b, "pt-BR")) as T[]);
    const all = [...new Set([...values, ...(selected as T[])])];
    return all
        .filter((value) => (counts.get(value) ?? 0) > 0 || selected.includes(value))
        .map((value) => ({ value, label: labelOf(value), count: counts.get(value) ?? 0 }));
};

const Group = ({
    title,
    param,
    options,
    selected,
    onToggle,
}: {
    title: string;
    param: ListParam;
    options: Option[];
    selected: string[];
    onToggle: FilterPanelProps["onToggle"];
}) =>
    options.length === 0 ? null : (
        <FilterGroup>
            <legend>{title}</legend>
            {options.map(({ value, label, count }) => {
                const checked = selected.includes(value);
                return (
                    <CheckOption key={value} $checked={checked}>
                        <input type="checkbox" checked={checked} onChange={() => onToggle(param, value)} />
                        <span aria-hidden="true">{checked && <Check size={13} strokeWidth={3} />}</span>
                        {label}
                        <small>{count}</small>
                    </CheckOption>
                );
            })}
        </FilterGroup>
    );

export const FilterPanel = ({ products, filters, onToggle, onPriceChange }: FilterPanelProps) => {
    const count = <T extends string>(facet: FacetKey, valueOf: (product: Product) => T | T[] | undefined) =>
        countBy(products, filters, facet, valueOf);

    const formatInput = (value?: number) => (value === undefined ? "" : String(value).replace(".", ","));
    const [min, setMin] = useState(formatInput(filters.minPrice));
    const [max, setMax] = useState(formatInput(filters.maxPrice));
    // Se os filtros mudarem por fora (ex.: "Limpar filtros"), os campos acompanham.
    const [lastRange, setLastRange] = useState([filters.minPrice, filters.maxPrice]);
    if (lastRange[0] !== filters.minPrice || lastRange[1] !== filters.maxPrice) {
        setLastRange([filters.minPrice, filters.maxPrice]);
        setMin(formatInput(filters.minPrice));
        setMax(formatInput(filters.maxPrice));
    }

    const handlePrice = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onPriceChange(min.trim(), max.trim());
    };

    return (
        <>
            <Group
                title="Tipo de peça"
                param="categoria"
                selected={filters.categories}
                options={buildOptions(count("categories", (p) => p.category), filters.categories, (v) => v)}
                onToggle={onToggle}
            />
            <Group
                title="Marca"
                param="marca"
                selected={filters.brands}
                options={buildOptions(count("brands", (p) => p.brand), filters.brands, (v) => v)}
                onToggle={onToggle}
            />
            <Group
                title="Estado da peça"
                param="estado"
                selected={filters.conditions}
                options={buildOptions(
                    count<ProductCondition>("conditions", (p) => p.condition),
                    filters.conditions,
                    (v) => conditionLabels[v],
                    Object.keys(conditionLabels) as ProductCondition[]
                )}
                onToggle={onToggle}
            />
            <Group
                title="Disponibilidade"
                param="so"
                selected={filters.availability}
                options={buildOptions(
                    count<AvailabilityOption>("availability", availabilityValues),
                    filters.availability,
                    (v) => availabilityLabels[v],
                    Object.keys(availabilityLabels) as AvailabilityOption[]
                )}
                onToggle={onToggle}
            />

            <FilterGroup>
                <legend>Preço (R$)</legend>
                <PriceForm onSubmit={handlePrice}>
                    <input
                        inputMode="decimal"
                        value={min}
                        onChange={(event) => setMin(event.target.value)}
                        placeholder="Mínimo"
                        aria-label="Preço mínimo"
                    />
                    <span aria-hidden="true">–</span>
                    <input
                        inputMode="decimal"
                        value={max}
                        onChange={(event) => setMax(event.target.value)}
                        placeholder="Máximo"
                        aria-label="Preço máximo"
                    />
                    <button type="submit">OK</button>
                </PriceForm>
            </FilterGroup>
        </>
    );
};
