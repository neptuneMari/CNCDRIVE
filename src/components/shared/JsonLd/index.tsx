interface JsonLdProps {
    data: Record<string, unknown>;
}

// Dados estruturados (schema.org) ajudam o Google a entender a página
// e podem exibir preço, endereço e horário direto no resultado da busca.
// O replace evita que um "</script>" dentro dos dados quebre a página (segurança).
export const JsonLd = ({ data }: JsonLdProps) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
);
