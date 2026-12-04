import type { ProductCondition } from "../types";



export const conditionLabels: Record<ProductCondition, string> = {
    novo: "Novo",
    seminovo: "Seminovo",
    usado: "Usado",
    reparado: "Reparado e testado",
    teste: "Usado em teste",
};


export const conditionNotes: Record<ProductCondition, string> = {
    novo: "Peça nova, sem uso.",
    seminovo: "Pouco uso, revisada antes da venda.",
    usado: "Peça usada, funcionando. Pergunte pelo histórico se precisar.",
    reparado: "Consertada e testada na nossa bancada antes de sair.",
    teste: "Usada em testes de bancada. A gente explica o estado antes da compra.",
};
