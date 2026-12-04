import { Eyebrow, Wrapper } from "./styles";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    light?: boolean;
}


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
