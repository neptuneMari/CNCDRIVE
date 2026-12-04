import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { FloatLink } from "./styles";

// Botão flutuante: atalho para o WhatsApp em qualquer página.
export const WhatsAppFloat = () => (
    <FloatLink href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp">
        <MessageCircle size={28} aria-hidden="true" />
    </FloatLink>
);
