import { Battery, Cpu, Flame, Gauge, Monitor, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Shortcut {
    icon: LucideIcon;
    label: string;

    search?: string;

    whatsappMessage?: string;
}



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
