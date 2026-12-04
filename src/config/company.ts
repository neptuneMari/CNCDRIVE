// Dados da empresa centralizados em um único lugar.
// Se o telefone ou endereço mudar, basta alterar aqui.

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
    // Ano de fundação (cadastro da empresa: 23/03/2011).
    foundedYear: 2011,
    // ATENÇÃO: confirme o horário real de atendimento.
    businessHours: "Segunda a sexta, das 8h às 18h",

    // ⚠️ OBRIGATÓRIO para loja online (Decreto 7.962/2013): razão social e CNPJ
    // aparecem no rodapé. Enquanto estiverem vazios, o rodapé não mostra a linha.
    legalName: "CNC Drive Peças e Serviços em Máquinas Industriais Ltda." as string,
    cnpj: "13.468.600/0001-20" as string,

    // Redes sociais: cole o link completo do perfil. Os vazios não aparecem no rodapé.
    // TROCAR: por enquanto apontam só para a página inicial de cada rede (provisório).
    social: {
        instagram: "https://www.instagram.com/" as string,
        facebook: "https://www.facebook.com/" as string,
        linkedin: "https://www.linkedin.com/" as string,
    },
} as const;

export const FULL_ADDRESS = `${COMPANY.address.street}, ${COMPANY.address.district}, ${COMPANY.address.city} - ${COMPANY.address.state}, CEP ${COMPANY.address.zipCode}`;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`;

export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&output=embed`;
