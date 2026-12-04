import { COMPANY } from "../../../config/company";

interface PageMetaProps {
    title: string;
    description: string;
}




export const PageMeta = ({ title, description }: PageMetaProps) => (
    <>
        <title>{`${title} | ${COMPANY.name}`}</title>
        <meta name="description" content={description} />
    </>
);
