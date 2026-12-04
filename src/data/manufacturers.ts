import type { Manufacturer } from "../types";

export const manufacturers: Manufacturer[] = [
    {
        name: "Fanuc",
        logo: "/images/logos/fanuc.svg",
        description:
            "Manutenção e reparo de componentes eletrônicos e sistemas CNC Fanuc.",
        equipment: [
            "Power Supply",
            "Servo Amplifier Module",
            "Spindle Amplifier Module",
            "IHM",
            "Servomotores",
            "Motores de spindle",
            "Pulse coder",
            "Built-in sensor",
            "Cabos de potência e encoder",
            "Conectores",
            "Baterias",
            "Membranas",
        ],
    },
    {
        name: "Siemens",
        logo: "/images/logos/siemens.svg",
        description:
            "Atendimento a sistemas CNC, acionamentos e componentes Siemens.",
        equipment: [
            "Sinumerik",
            "Simodrive",
            "Sinamics",
            "Sistemas 3, 805, 840C, 802D, 810D, 828D e 840D",
            "Fontes de alimentação",
            "Drives",
            "Placas de controle analógicas e digitais",
            "Servomotores",
            "Motores de spindle",
            "Encoders",
            "Sensor Sizag",
            "Cabos de potência e encoder",
            "Conectores",
            "Baterias",
            "Membranas",
            "Inversores",
            "Micromaster 420 e 440",
            "Sitop",
        ],
    },
    {
        name: "Yaskawa",
        logo: "/images/logos/yaskawa.svg",
        description:
            "Manutenção de inversores, servoacionamentos e motores Yaskawa.",
        equipment: [
            "Inversores V1000, V7, G5 e F7",
            "Sigma I",
            "Sigma II",
            "Sigma IV",
            "Servo Drives",
            "Servo Pack",
            "Servomotores",
        ],
    },
    {
        name: "Fagor",
        logo: "/images/logos/fagor.svg",
        description:
            "Manutenção de comandos CNC e componentes de acionamento Fagor.",
        equipment: [
            "CNC 8055",
            "Drives AMK",
            "Fontes APX",
            "Servomotores FXM",
            "Membranas",
            "Encoders",
        ],
    },
    {
        name: "Mitsubishi Electric",
        logo: "/images/logos/mitsubishi-electric.svg",
        description:
            "Manutenção e reparo de componentes eletrônicos e sistemas CNC Mitsubishi.",
        equipment: [
            "Power Supply",
            "Servo Amplifier Module",
            "Spindle Amplifier Module",
            "IHM",
            "Servomotores",
            "Motores de spindle",
            "Pulse coder",
            "Built-in sensor",
            "Cabos de potência e encoder",
            "Conectores",
            "Baterias",
            "Membranas",
        ],
    },
    {
        name: "Okuma",
        logo: "/images/logos/okuma.svg",
        description:
            "Manutenção de drives, fontes e motores para equipamentos Okuma.",
        equipment: [
            "Drives MIP e MIV",
            "Encoders",
            "Servomotores",
            "Motores de spindle",
            "Fontes MPS e MPR",
        ],
    },
    {
        name: "Romi",
        logo: "/images/logos/romi.svg",
        description:
            "Atendimento a equipamentos e sistemas CNC utilizados em máquinas Romi.",
        equipment: ["Mach 8", "Mach 9", "Mach 10"],
    },
    {
        name: "Mazak",
        logo: "/images/logos/mazak.svg",
        description:
            "Suporte multimarca para componentes e sistemas de máquinas CNC Mazak.",
        equipment: [],
    },
    {
        name: "Heidenhain",
        logo: "/images/logos/heidenhain.svg",
        description:
            "Equipamentos de automação e medição Heidenhain.",
        equipment: ["Comandos CNC", "Encoders", "Réguas de medição"],
    },
    {
        name: "Duplomatic",
        logo: "/images/logos/duplomatic.png",
        description:
            "Suporte a componentes Duplomatic, conforme modelo e disponibilidade.",
        equipment: [],
    },
    {
        name: "WEG",
        logo: "/images/logos/weg.svg",
        description:
            "Motores e componentes WEG.",
        equipment: ["Motores elétricos", "Inversores de frequência", "Componentes de automação"],
    },
    {
        name: "ABB",
        logo: "/images/logos/abb.svg",
        description:
            "Equipamentos industriais e acionamentos ABB.",
        equipment: ["Inversores de frequência", "Drives", "Motores"],
    },
];

// Marcas que aparecem direto no menu (como na referência cncshop).
// As demais aparecem só nas páginas de marcas e serviços.
const MAIN_BRAND_NAMES = ["Fanuc", "Siemens", "Mitsubishi Electric", "Okuma", "Heidenhain", "Romi", "Yaskawa"];

export const mainBrands = manufacturers.filter(({ name }) => MAIN_BRAND_NAMES.includes(name));

export const getBrandUrl = (brand: string): string => `/produtos?marca=${encodeURIComponent(brand)}`;
