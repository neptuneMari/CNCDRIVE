import { COMPANY } from "../config/company";
import type { Product } from "../types";
import { getPixPrice } from "./pricing";

const getOrigin = (): string => (typeof window !== "undefined" ? window.location.origin : "");

export const buildLocalBusinessSchema = () => {
    const { street, district, city, state, zipCode } = COMPANY.address;

    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: COMPANY.name,
        description: "Peças, assistência técnica e retrofit para máquinas CNC.",
        url: getOrigin(),
        logo: `${getOrigin()}/logo-cncdrive.webp`,
        // O CNPJ provisório (com "X") não vai para o Google.
        ...(COMPANY.cnpj && !COMPANY.cnpj.includes("X") ? { taxID: COMPANY.cnpj, legalName: COMPANY.legalName || COMPANY.name } : {}),
        telephone: `+${COMPANY.whatsappNumber}`,
        address: {
            "@type": "PostalAddress",
            streetAddress: `${street}, ${district}`,
            addressLocality: city,
            addressRegion: state,
            postalCode: zipCode,
            addressCountry: "BR",
        },
    };
};

export const buildProductSchema = (product: Product) => {
    const { name, brand, code, description, image, slug, price } = product;
    const url = `${getOrigin()}/produtos/${slug}`;

    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name,
        sku: code,
        mpn: code,
        description,
        // Fotos do Supabase já têm endereço completo; sem foto, o campo é omitido.
        ...(image && { image: image.startsWith("http") ? image : `${getOrigin()}${image}` }),
        brand: { "@type": "Brand", name: brand },
        url,
        // Só informamos oferta quando há preço; "sob consulta" não tem.
        ...(price !== undefined && {
            offers: {
                "@type": "Offer",
                url,
                priceCurrency: "BRL",
                price: (getPixPrice(product) ?? price).toFixed(2),
                seller: { "@type": "Organization", name: COMPANY.name },
            },
        }),
    };
};
