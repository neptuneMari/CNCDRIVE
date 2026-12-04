import { useState } from "react";
import type { FormEvent } from "react";
import { BellRing, CheckCircle2, MessageCircle } from "lucide-react";

import { isSupabaseConfigured } from "../../../lib/supabase";
import { createStockAlert, isValidPhone } from "../../../services/alertsApi";
import type { Product } from "../../../types";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { Button } from "../../ui/Button";
import { Box, Done, ErrorText, Fields } from "./styles";

interface StockAlertFormProps {
    product: Product;
}

// Peça esgotada: o cliente deixa nome e WhatsApp, e a equipe vê a lista no painel.
export const StockAlertForm = ({ product }: StockAlertFormProps) => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [state, setState] = useState<"idle" | "sending" | "done" | "fallback">(
        isSupabaseConfigured ? "idle" : "fallback"
    );
    const [error, setError] = useState("");

    const whatsappUrl = buildWhatsAppUrl(
        `Olá! A peça ${product.code} — ${product.name} (${product.brand}) está esgotada no site. Podem me avisar quando chegar?`
    );

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (name.trim().length < 2) {
            setError("Escreva seu nome.");
            return;
        }
        if (!isValidPhone(phone)) {
            setError("Confira o WhatsApp com DDD. Ex.: (19) 99999-9999");
            return;
        }

        setError("");
        setState("sending");
        try {
            await createStockAlert(product, name, phone);
            setState("done");
        } catch {
            // Banco ainda sem a tabela de avisos: oferece o WhatsApp no lugar.
            setState("fallback");
        }
    };

    if (state === "done") {
        return (
            <Done id="avise" role="status">
                <CheckCircle2 size={22} aria-hidden="true" />
                <div>
                    <strong>Pronto, {name.split(" ")[0]}!</strong>
                    <p>Assim que a peça chegar, a gente te chama no WhatsApp.</p>
                </div>
            </Done>
        );
    }

    return (
        <Box id="avise">
            <h2>
                <BellRing size={20} aria-hidden="true" />
                Me avise quando chegar
            </h2>
            <p>Essa peça acabou. Deixe seu WhatsApp e a gente te chama assim que ela voltar.</p>

            {state === "fallback" ? (
                <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer" $variant="whatsapp" $fullWidth>
                    <MessageCircle size={18} aria-hidden="true" />
                    Pedir aviso pelo WhatsApp
                </Button>
            ) : (
                <form onSubmit={handleSubmit} noValidate>
                    <Fields>
                        <input
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Seu nome"
                            aria-label="Seu nome"
                            autoComplete="name"
                            maxLength={80}
                        />
                        <input
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            placeholder="WhatsApp com DDD"
                            aria-label="Seu WhatsApp com DDD"
                            autoComplete="tel"
                            inputMode="tel"
                            maxLength={20}
                        />
                    </Fields>
                    {error && <ErrorText role="alert">{error}</ErrorText>}
                    <Button type="submit" $variant="accent" $fullWidth disabled={state === "sending"}>
                        <BellRing size={18} aria-hidden="true" />
                        {state === "sending" ? "Enviando…" : "Quero ser avisado"}
                    </Button>
                    <small>Usamos seu número só para avisar sobre esta peça.</small>
                </form>
            )}
        </Box>
    );
};
