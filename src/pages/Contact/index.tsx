import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Clock, MapPin, MessageCircle, Send } from "lucide-react";

import { BusinessAddress } from "../../components/shared/BusinessAddress";
import { JsonLd } from "../../components/shared/JsonLd";
import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { PageHero } from "../../components/ui/PageHero";
import { Section } from "../../components/ui/Section";
import { COMPANY } from "../../config/company";
import { buildLocalBusinessSchema } from "../../utils/structuredData";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { ContactGrid, ErrorText, Field, Form, FormRow, InfoCard, InfoList } from "./styles";

const subjects = ["Compra de peças", "Assistência técnica", "Retrofit", "Outro assunto"];

interface ContactForm {
    name: string;
    company: string;
    subject: string;
    message: string;
}

const initialForm: ContactForm = { name: "", company: "", subject: subjects[0], message: "" };

export const Contact = () => {
    const [form, setForm] = useState<ContactForm>(initialForm);
    const [showErrors, setShowErrors] = useState(false);

    // Valores derivados: calculados a partir do estado, sem precisar de outro useState.
    const errors = {
        name: form.name.trim() ? "" : "Informe seu nome.",
        message: form.message.trim().length >= 10 ? "" : "Descreva o que precisa (mínimo 10 caracteres).",
    };
    const isValid = !errors.name && !errors.message;

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!isValid) {
            setShowErrors(true);
            return;
        }

        const message = [
            `Olá! Meu nome é ${form.name.trim()}${form.company ? `, da empresa ${form.company.trim()}` : ""}.`,
            `Assunto: ${form.subject}`,
            "",
            form.message.trim(),
        ].join("\n");

        window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
        setForm(initialForm);
        setShowErrors(false);
    };

    return (
        <>
            <PageMeta
                title="Contato"
                description="Fale com a CNCDRIVE pelo WhatsApp para comprar peças, solicitar assistência técnica ou orçamento de retrofit."
            />
            <JsonLd data={buildLocalBusinessSchema()} />

            <PageHero
                eyebrow="Fale com a CNCDRIVE"
                title="Vamos encontrar a solução para sua máquina"
                description="Consulte peças, assistência técnica ou retrofit. Respondemos pelo WhatsApp em horário comercial."
            />

            <Section>
                <Container>
                    <ContactGrid>
                        <InfoList>
                            <InfoCard>
                                <MessageCircle aria-hidden="true" />
                                <div>
                                    <h2>WhatsApp</h2>
                                    <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                                        {COMPANY.phoneDisplay}
                                    </a>
                                </div>
                            </InfoCard>
                            <InfoCard>
                                <MapPin aria-hidden="true" />
                                <div>
                                    <h2>Endereço</h2>
                                    <BusinessAddress />
                                </div>
                            </InfoCard>
                            <InfoCard>
                                <Clock aria-hidden="true" />
                                <div>
                                    <h2>Horário</h2>
                                    <p>{COMPANY.businessHours}</p>
                                </div>
                            </InfoCard>
                        </InfoList>

                        <Form onSubmit={handleSubmit} noValidate>
                            <h2>Envie uma mensagem</h2>
                            <p>Preencha os campos e a conversa abre no WhatsApp com tudo pronto.</p>

                            <FormRow>
                                <Field>
                                    <span>Nome *</span>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        autoComplete="name"
                                        aria-invalid={showErrors && Boolean(errors.name)}
                                        aria-describedby="name-error"
                                    />
                                    {showErrors && errors.name && <ErrorText id="name-error">{errors.name}</ErrorText>}
                                </Field>
                                <Field>
                                    <span>Empresa</span>
                                    <input name="company" value={form.company} onChange={handleChange} autoComplete="organization" />
                                </Field>
                            </FormRow>

                            <Field>
                                <span>Assunto</span>
                                <select name="subject" value={form.subject} onChange={handleChange}>
                                    {subjects.map((subject) => (
                                        <option key={subject}>{subject}</option>
                                    ))}
                                </select>
                            </Field>

                            <Field>
                                <span>Mensagem *</span>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="Ex.: preciso do código A06B-0075-B403 ou meu drive está com alarme..."
                                    aria-invalid={showErrors && Boolean(errors.message)}
                                    aria-describedby="message-error"
                                />
                                {showErrors && errors.message && <ErrorText id="message-error">{errors.message}</ErrorText>}
                            </Field>

                            <Button type="submit" $size="lg" $variant="whatsapp">
                                <Send size={18} aria-hidden="true" />
                                Enviar pelo WhatsApp
                            </Button>
                        </Form>
                    </ContactGrid>
                </Container>
            </Section>
        </>
    );
};
