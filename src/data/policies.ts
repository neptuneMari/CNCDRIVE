// Textos da página /politicas.
// ATENÇÃO: revise com a empresa (e, se possível, com um advogado ou contador)
// antes de publicar. Os prazos legais citados são os mínimos do Código de
// Defesa do Consumidor; a empresa pode oferecer condições melhores.

export interface PolicySection {
    id: string;
    title: string;
    paragraphs: string[];
}

export const policySections: PolicySection[] = [
    {
        id: "garantia",
        title: "Garantia",
        paragraphs: [
            "Todos os produtos são avaliados antes do envio, e o estado de cada peça (novo, seminovo, usado, reparado ou usado em teste) é informado no anúncio.",
            "Os produtos têm, no mínimo, a garantia legal de 90 dias prevista no Código de Defesa do Consumidor (art. 26) para bens duráveis, contada a partir do recebimento. O prazo de garantia de cada peça é informado no orçamento.",
            "A garantia não cobre danos causados por instalação incorreta, sobrecarga elétrica, mau uso ou intervenção de terceiros.",
        ],
    },
    {
        id: "trocas",
        title: "Trocas e devoluções",
        paragraphs: [
            "Em compras feitas pela internet ou pelo WhatsApp, você pode desistir da compra em até 7 dias corridos após o recebimento do produto, conforme o artigo 49 do Código de Defesa do Consumidor.",
            "Para solicitar troca ou devolução, fale com a nossa equipe pelo WhatsApp informando o número do pedido. O produto deve ser devolvido na embalagem original, sem sinais de uso ou instalação.",
        ],
    },
    {
        id: "envio",
        title: "Envio e frete",
        paragraphs: [
            "O valor e o prazo do frete são calculados no atendimento, de acordo com o destino, o peso e as dimensões da peça.",
            "Assim que o pedido for enviado, você recebe as informações de rastreamento pelo WhatsApp.",
        ],
    },
    {
        id: "pagamento",
        title: "Formas de pagamento",
        paragraphs: [
            "PIX com desconto, conforme indicado na página de cada produto.",
            "Cartão de crédito em até 6 parcelas. O número de parcelas pode variar de acordo com o produto.",
            "O pedido é confirmado após a aprovação do pagamento.",
        ],
    },
    {
        id: "privacidade",
        title: "Privacidade e dados pessoais",
        paragraphs: [
            "Este site não armazena seus dados em servidores. O carrinho fica salvo apenas no seu próprio navegador.",
            "Os dados preenchidos nos formulários (nome, empresa e mensagem) são enviados diretamente para o nosso WhatsApp e usados somente para responder ao seu contato, de acordo com a Lei Geral de Proteção de Dados (LGPD).",
            "Para pedir a exclusão das suas informações, fale com a nossa equipe.",
        ],
    },
];
