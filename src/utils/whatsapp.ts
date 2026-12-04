import { COMPANY } from "../config/company";

export const DEFAULT_WHATSAPP_MESSAGE =
    "Olá! Gostaria de falar com a CNCDRIVE sobre peças ou assistência técnica CNC.";


export const buildWhatsAppUrl = (message: string = DEFAULT_WHATSAPP_MESSAGE): string =>
    `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
