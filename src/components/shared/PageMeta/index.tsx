import { COMPANY } from "../../../config/company";

interface PageMetaProps {
    title: string;
    description: string;
}

// No React 19, <title> e <meta> podem ser renderizados dentro de qualquer
// componente: o React move automaticamente para o <head> da página.
// Cada página usa este componente para ter título e descrição próprios no Google.
export const PageMeta = ({ title, description }: PageMetaProps) => (
    <>
        <title>{`${title} | ${COMPANY.name}`}</title>
        <meta name="description" content={description} />
    </>
);
