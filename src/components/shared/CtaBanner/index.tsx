import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { Button } from "../../ui/Button";
import { Banner, Inner } from "./styles";

interface CtaBannerProps {
    title: string;
    description: string;
    buttonLabel?: string;
    whatsappMessage?: string;
}

// Chamada para ação reaproveitada no fim das páginas.
export const CtaBanner = ({
    title,
    description,
    buttonLabel = "Falar com a equipe",
    whatsappMessage,
}: CtaBannerProps) => (
    <Banner>
        <Inner>
            <div>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
            <Button as="a" href={buildWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer" $size="lg">
                <MessageCircle size={18} aria-hidden="true" />
                {buttonLabel}
            </Button>
        </Inner>
    </Banner>
);
