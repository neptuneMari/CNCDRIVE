import { Battery, Cpu, Flame, Gauge, Monitor, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Shortcut {
    icon: LucideIcon;
    label: string;
    // Palavra procurada no catálogo (nome, código, categoria e descrição).
    search?: string;
    // Sem "search": abre o WhatsApp com esta mensagem.
    whatsappMessage?: string;
}

// Atalhos da barra abaixo do cabeçalho: o cliente chega pelo problema, não pela marca.
// Para mudar, é só editar esta lista.
export const shortcuts: Shortcut[] = [
    { icon: Zap, label: "Drive com defeito", search: "drive" },
    { icon: Gauge, label: "Servomotor", search: "servo" },
    { icon: Cpu, label: "Placa eletrônica", search: "placa" },
    { icon: Battery, label: "Fonte", search: "fonte" },
    { icon: Monitor, label: "Monitor e IHM", search: "ihm" },
    {
        icon: Flame,
        label: "Fora de linha",
        whatsappMessage: "Olá! Estou procurando uma peça que já saiu de linha. Vou mandar a foto da etiqueta.",
    },
];
