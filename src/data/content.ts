import {
    BadgeCheck,
    Barcode,
    CircuitBoard,
    ClipboardList,
    Cog,
    CreditCard,
    Factory,
    Gauge,
    Handshake,
    History,
    PackageCheck,
    PackageOpen,
    ScanLine,
    Truck,
    Zap,
    PackageSearch,
    RefreshCw,
    RotateCw,
    Search,
    Settings2,
    ShieldCheck,
    Target,
    Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Textos fixos do site separados dos componentes.
// Assim a página fica focada em "como mostrar" e este arquivo em "o que mostrar".

interface InfoItem {
    icon: LucideIcon;
    title: string;
    text: string;
}

export const storeBenefits: InfoItem[] = [
    { icon: CreditCard, title: "Pagamento em até 6x", text: "No cartão de crédito" },
    { icon: ClipboardList, title: "Orçamento sem compromisso", text: "Fale com nossa equipe" },
    { icon: BadgeCheck, title: "Garantia", text: "Peças avaliadas na bancada" },
    { icon: Barcode, title: "Desconto no PIX", text: "Com total segurança" },
];

export const services: (InfoItem & { details: string[] })[] = [
    {
        icon: CircuitBoard,
        title: "Assistência técnica",
        text: "Diagnóstico e reparo em bancada de eletrônica industrial e motores.",
        details: [
            "Motores elétricos e servomotores",
            "Spindles e acionamentos",
            "Drives e inversores de frequência",
            "Placas eletrônicas",
            "Monitores e vídeos",
            "Encoders e outros periféricos",
        ],
    },
    {
        icon: PackageSearch,
        title: "Peças de reposição",
        text: "Componentes novos, seminovos, usados e reparados, inclusive de linhas descontinuadas.",
        details: ["Novos e seminovos", "Usados e reparados", "Linhas fora de fabricação", "Busca sob encomenda"],
    },
    {
        icon: Truck,
        title: "Atendimento na sua empresa",
        text: "Nossa equipe vai até a sua fábrica quando a máquina não pode sair do lugar.",
        details: ["Manutenção corretiva: máquina com defeito", "Manutenção preventiva: evita a próxima parada", "Diagnóstico no local", "Visitas técnicas na região"],
    },
    {
        icon: RefreshCw,
        title: "Retrofit e modernização",
        text: "Modernização de máquinas-ferramenta para ampliar a vida útil e a produtividade.",
        details: ["Retrofit de comandos CNC", "Motores, servomotores e spindles", "Acionamentos", "Automação de processos"],
    },
];

export const companyValues: InfoItem[] = [
    {
        icon: Target,
        title: "Rápido de verdade",
        text: "Máquina parada é prejuízo. Respondemos no mesmo dia e dizemos o prazo real, sem enrolar.",
    },
    {
        icon: ShieldCheck,
        title: "Avaliado na bancada",
        text: "Toda peça passa pela bancada antes de sair, e você sabe o estado exato antes de comprar. Se der problema, a garantia é com a gente.",
    },
    {
        icon: Handshake,
        title: "Papo reto",
        text: "Se não compensa consertar, falamos. Se não temos a peça, falamos também.",
    },
];

export const companyActivities: InfoItem[] = [
    { icon: Wrench, title: "Manutenção", text: "Eletrônica industrial e comandos CNC" },
    { icon: CircuitBoard, title: "Reparo", text: "Placas e módulos eletrônicos" },
    { icon: Cog, title: "Retrofit", text: "Modernização de equipamentos" },
    { icon: PackageSearch, title: "Fornecimento", text: "Peças novas, seminovas e reparadas" },
];

// Em que estado a peça pode vir. Cada uma é informada no anúncio do produto.
export const partConditions: InfoItem[] = [
    { icon: PackageCheck, title: "Novas", text: "Sem uso, direto da embalagem." },
    { icon: PackageOpen, title: "Seminovas", text: "Pouco uso, revisadas antes da venda." },
    { icon: RotateCw, title: "Usadas", text: "Funcionando, com preço mais em conta." },
    { icon: Wrench, title: "Reparadas", text: "Consertadas e testadas na nossa bancada." },
    { icon: Gauge, title: "Para testes", text: "Usadas em teste de bancada, a gente explica o estado." },
    { icon: History, title: "Fora de linha", text: "Modelos que o fabricante não produz mais." },
];

// As quatro situações em que o cliente chega até a gente.
export const customerSituations: InfoItem[] = [
    { icon: Search, title: "Preciso trocar uma peça", text: "Você manda o código e a gente diz se tem, o estado e o preço." },
    { icon: History, title: "Minha peça saiu de linha", text: "A gente procura componentes antigos e descontinuados para você." },
    { icon: Wrench, title: "Quero consertar a minha", text: "Manda para a bancada: diagnóstico, orçamento e reparo com teste." },
    { icon: Factory, title: "Preciso de alguém aqui", text: "Manutenção corretiva ou preventiva direto na sua empresa." },
];

// Explicação rápida das peças mais comuns, para quem não é da área técnica.
export const partGlossary: InfoItem[] = [
    { icon: Settings2, title: "Servo drive", text: "Comanda o servomotor: controla velocidade, posição e força (torque)." },
    { icon: RotateCw, title: "Servomotor", text: "Motor de movimento preciso, que leva os eixos da máquina ao ponto certo." },
    { icon: Cog, title: "Motor de spindle", text: "Gira o eixo-árvore, a parte que segura a ferramenta durante a usinagem." },
    { icon: CircuitBoard, title: "Placa eletrônica", text: "Faz o controle, a comunicação e o processamento do equipamento." },
    { icon: Zap, title: "Inversor de frequência", text: "Ajusta a frequência e, com isso, a velocidade de motores elétricos." },
    { icon: ScanLine, title: "Encoder", text: "Sensor que informa ao comando a posição e a velocidade do motor." },
];

// Marcas atendidas que não têm cartão próprio na página de serviços.
export const extraBrands = ["Danfoss", "Schneider", "SEM", "Reliance", "Voges", "Fuji", "Moeller"];

