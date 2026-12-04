import { useState } from "react";
import { ListChecks } from "lucide-react";

import { Field, Input, Select } from "../styles";
import { BackToList } from "./styles";

const NEW_OPTION = "__nova__";

interface ChoiceFieldProps {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
    newLabel: string; // ex.: "+ Cadastrar nova marca"
    newPlaceholder: string;
}

// Lista de escolha com a opção de cadastrar um valor novo.
// Mais fácil que digitar: evita "Fanuc", "FANUC" e "fanuc" virarem 3 marcas.
export const ChoiceField = ({ label, value, options, onChange, newLabel, newPlaceholder }: ChoiceFieldProps) => {
    const [typingNew, setTypingNew] = useState(Boolean(value) && !options.includes(value));

    if (typingNew) {
        return (
            <Field as="div">
                <label>
                    <span>{label} *</span>
                    <Input required autoFocus value={value} placeholder={newPlaceholder} onChange={(event) => onChange(event.target.value)} />
                </label>
                <BackToList
                    type="button"
                    onClick={() => {
                        setTypingNew(false);
                        onChange("");
                    }}
                >
                    <ListChecks size={14} aria-hidden="true" />
                    Escolher da lista
                </BackToList>
            </Field>
        );
    }

    return (
        <Field>
            <span>{label} *</span>
            <Select
                required
                value={value}
                onChange={(event) => {
                    if (event.target.value === NEW_OPTION) {
                        setTypingNew(true);
                        onChange("");
                    } else {
                        onChange(event.target.value);
                    }
                }}
            >
                <option value="" disabled>
                    Selecione…
                </option>
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
                <option value={NEW_OPTION}>{newLabel}</option>
            </Select>
        </Field>
    );
};
