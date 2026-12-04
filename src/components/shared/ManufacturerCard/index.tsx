import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";

import type { Manufacturer } from "../../../types";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { Card, ContactLink, Description, EquipmentList, LogoBox, MoreButton } from "./styles";

// Quantos equipamentos aparecem antes do "Ver todos" (lista longa deixava a página enorme).
const VISIBLE_ITEMS = 4;

interface ManufacturerCardProps {
    manufacturer: Manufacturer;
}

export const ManufacturerCard = ({ manufacturer }: ManufacturerCardProps) => {
    const { name, logo, description, equipment } = manufacturer;
    const [expanded, setExpanded] = useState(false);
    const hidden = equipment.length - VISIBLE_ITEMS;
    const visibleItems = expanded ? equipment : equipment.slice(0, VISIBLE_ITEMS);
    const listId = `equipamentos-${name.toLowerCase().replace(/W+/g, "-")}`;

    const whatsappUrl = buildWhatsAppUrl(
        `Olá! Gostaria de informações sobre manutenção de equipamentos ${name}.`
    );

    return (
        <Card>
            <h3>
                <LogoBox>
                    <img src={logo} alt={name} data-brand={name} />
                </LogoBox>
            </h3>
            <Description>{description}</Description>

            {equipment.length > 0 ? (
                <div>
                    <EquipmentList id={listId}>
                        {visibleItems.map((item) => (
                            <li key={item}>
                                <CheckCircle2 size={16} aria-hidden="true" />
                                {item}
                            </li>
                        ))}
                    </EquipmentList>
                    {hidden > 0 && (
                        <MoreButton
                            type="button"
                            onClick={() => setExpanded((open) => !open)}
                            aria-expanded={expanded}
                            aria-controls={listId}
                        >
                            {expanded ? "Ver menos" : `Ver todos os ${equipment.length} equipamentos`}
                            <ChevronDown size={15} aria-hidden="true" />
                        </MoreButton>
                    )}
                </div>
            ) : (
                <Description>Consulte nossa equipe sobre o modelo e a disponibilidade de atendimento.</Description>
            )}

            <ContactLink href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Consultar manutenção {name}
                <ArrowUpRight size={17} aria-hidden="true" />
            </ContactLink>
        </Card>
    );
};
