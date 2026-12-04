import type { ProductCondition } from "../types";

// Record garante que TODO estado tenha um texto: se alguém criar
// um estado novo no tipo e esquecer daqui, o TypeScript acusa erro.
export const conditionLabels: Record<ProductCondition, string> = {
    novo: "Novo",
    seminovo: "Seminovo",
    usado: "Usado",
    reparado: "Reparado e testado",
    teste: "Usado em teste",
};

// Explicação curta, mostrada na página do produto.
export const conditionNotes: Record<ProductCondition, string> = {
    novo: "Peça nova, sem uso.",
    seminovo: "Pouco uso, revisada antes da venda.",
    usado: "Peça usada, funcionando. Pergunte pelo histórico se precisar.",
    reparado: "Consertada e testada na nossa bancada antes de sair.",
    teste: "Usada em testes de bancada. A gente explica o estado antes da compra.",
};
