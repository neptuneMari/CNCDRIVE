


export const COMPANY = {
    name: "CNCDRIVE",
    tagline: "Tecnologia Industrial",
    whatsappNumber: "5519999343812",
    phoneDisplay: "(19) 99934-3812",
    address: {
        street: "Rua Júlio Giacomo Packer, 118",
        district: "Mato Alto",
        city: "Saltinho",
        state: "SP",
        zipCode: "13442-136",
    },

    foundedYear: 2011,

    businessHours: "Segunda a sexta, das 8h às 18h",



    legalName: "CNC Drive Peças e Serviços em Máquinas Industriais Ltda." as string,
    cnpj: "13.468.600/0001-20" as string,



    social: {
        instagram: "https://www.instagram.com/" as string,
        facebook: "https://www.facebook.com/" as string,
        linkedin: "https://www.linkedin.com/" as string,
    },
} as const;

export const FULL_ADDRESS = `${COMPANY.address.street}, ${COMPANY.address.district}, ${COMPANY.address.city} - ${COMPANY.address.state}, CEP ${COMPANY.address.zipCode}`;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`;

export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&output=embed`;
