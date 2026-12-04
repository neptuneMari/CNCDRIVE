import { Eyebrow, Wrapper } from "./styles";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    light?: boolean;
}

// Título padrão de seção: evita repetir eyebrow + h2 + parágrafo em cada página.
export const SectionHeading = ({
    eyebrow,
    title,
    description,
    align = "left",
    light = false,
}: SectionHeadingProps) => (
    <Wrapper $align={align} $light={light}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
    </Wrapper>
);

export { Eyebrow };
