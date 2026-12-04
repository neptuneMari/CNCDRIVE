import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, HelpCircle, MessageCircle, Search, X } from "lucide-react";

import { manufacturers } from "../../../data/manufacturers";
import { useProducts } from "../../../hooks/useProducts";
import type { Product } from "../../../types";
import { normalizeText } from "../../../utils/format";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { Button } from "../../ui/Button";
import { Choice, ChoiceGrid, Dialog, Footer, Header, Result, Steps } from "./styles";

const ANY = "";

interface PartFinderProps {
    onClose: () => void;
}

const matches = (product: Product, brand: string, category: string, code: string) => {
    const term = normalizeText(code);
    const text = normalizeText([product.code, product.name, product.description].join(" "));
    return (!brand || product.brand === brand) && (!category || product.category === category) && (!term || text.includes(term));
};

// "Ache sua peça em 3 passos": marca → tipo de peça → código da plaqueta.
// No fim mostra quantas peças existem e, se não tiver nenhuma, leva ao WhatsApp.
export const PartFinder = ({ onClose }: PartFinderProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const navigate = useNavigate();
    const { products } = useProducts();

    const [step, setStep] = useState(1);
    const [brand, setBrand] = useState<string | null>(null);
    const [category, setCategory] = useState<string | null>(null);
    const [code, setCode] = useState("");

    // Abre como janela (modal). Não fecha na limpeza do efeito: o React, em
    // desenvolvimento, monta duas vezes e isso fecharia a janela na hora.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
    }, []);

    const countBy = (list: Product[], key: "brand" | "category") =>
        list.reduce<Record<string, number>>((acc, item) => ({ ...acc, [item[key]]: (acc[item[key]] ?? 0) + 1 }), {});

    const brandCounts = useMemo(() => countBy(products, "brand"), [products]);
    const brandOptions = useMemo(() => {
        const known = manufacturers.map(({ name, logo }) => ({ name, logo }));
        const extra = Object.keys(brandCounts)
            .filter((name) => !known.some((item) => item.name === name))
            .map((name) => ({ name, logo: "" }));
        // Marcas com peças no site primeiro.
        return [...known, ...extra].sort((a, b) => (brandCounts[b.name] ?? 0) - (brandCounts[a.name] ?? 0));
    }, [brandCounts]);

    const categoryCounts = useMemo(
        () => countBy(products.filter((item) => !brand || item.brand === brand), "category"),
        [products, brand]
    );

    const found = products.filter((item) => matches(item, brand ?? ANY, category ?? ANY, code));

    const pickBrand = (value: string) => {
        setBrand(value);
        setCategory(null);
        setStep(2);
    };

    const pickCategory = (value: string) => {
        setCategory(value);
        setStep(3);
    };

    const showResults = (event?: FormEvent) => {
        event?.preventDefault();
        const params = new URLSearchParams();
        if (brand) params.set("marca", brand);
        if (category) params.set("categoria", category);
        if (code.trim()) params.set("busca", code.trim());
        onClose();
        navigate(`/produtos${params.size ? `?${params}` : ""}`);
    };

    const whatsappUrl = buildWhatsAppUrl(
        [
            "Olá! Estou procurando uma peça.",
            brand && `Marca: ${brand}.`,
            category && `Tipo: ${category}.`,
            code.trim() && `Código: ${code.trim()}.`,
            "Vou mandar a foto da etiqueta.",
        ]
            .filter(Boolean)
            .join(" ")
    );

    return (
        <Dialog ref={dialogRef} onClose={onClose} onCancel={onClose} aria-labelledby="finder-title">
            <Header>
                <div>
                    <small>Passo {step} de 3</small>
                    <h2 id="finder-title">
                        {step === 1 && "Qual a marca da máquina?"}
                        {step === 2 && "Que tipo de peça você precisa?"}
                        {step === 3 && "Tem o código da plaqueta?"}
                    </h2>
                </div>
                <button type="button" onClick={onClose} aria-label="Fechar">
                    <X size={22} />
                </button>
            </Header>

            <Steps aria-hidden="true">
                {[1, 2, 3].map((item) => (
                    <span key={item} data-done={item <= step || undefined} />
                ))}
            </Steps>

            {step === 1 && (
                <ChoiceGrid>
                    {brandOptions.map(({ name, logo }) => (
                        <li key={name}>
                            <Choice type="button" onClick={() => pickBrand(name)}>
                                {logo ? <img src={logo} alt="" data-brand={name} /> : <b>{name}</b>}
                                <span>{name}</span>
                                <small>{brandCounts[name] ? `${brandCounts[name]} no site` : "consultar"}</small>
                            </Choice>
                        </li>
                    ))}
                    <li>
                        <Choice type="button" onClick={() => pickBrand(ANY)}>
                            <HelpCircle size={28} aria-hidden="true" />
                            <span>Não sei</span>
                            <small>mostrar todas</small>
                        </Choice>
                    </li>
                </ChoiceGrid>
            )}

            {step === 2 && (
                <ChoiceGrid $text>
                    {Object.entries(categoryCounts)
                        .sort(([a], [b]) => a.localeCompare(b, "pt-BR"))
                        .map(([name, count]) => (
                            <li key={name}>
                                <Choice type="button" onClick={() => pickCategory(name)}>
                                    <span>{name}</span>
                                    <small>{count} {count === 1 ? "peça" : "peças"}</small>
                                </Choice>
                            </li>
                        ))}
                    <li>
                        <Choice type="button" onClick={() => pickCategory(ANY)}>
                            <span>Não sei / outra</span>
                            <small>ver todos os tipos</small>
                        </Choice>
                    </li>
                </ChoiceGrid>
            )}

            {step === 3 && (
                <form onSubmit={showResults}>
                    <label>
                        <span>Código da peça (opcional)</span>
                        <input
                            autoFocus
                            value={code}
                            onChange={(event) => setCode(event.target.value)}
                            placeholder="Ex.: A06B-0075-B403"
                        />
                    </label>

                    <Result $empty={found.length === 0} role="status">
                        {found.length > 0 ? (
                            <>
                                <strong>{found.length}</strong> {found.length === 1 ? "peça encontrada" : "peças encontradas"}
                                {brand && ` da ${brand}`}
                            </>
                        ) : (
                            <>
                                <strong>Não está no site agora</strong>, mas a gente procura para você. Muitas peças ficam
                                fora do catálogo.
                            </>
                        )}
                    </Result>

                    <Footer>
                        {found.length > 0 ? (
                            <Button type="submit" $size="lg" $fullWidth>
                                <Search size={18} aria-hidden="true" />
                                Ver {found.length === 1 ? "a peça" : `as ${found.length} peças`}
                            </Button>
                        ) : (
                            <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer" $variant="whatsapp" $size="lg" $fullWidth>
                                <MessageCircle size={18} aria-hidden="true" />
                                Procurem para mim
                            </Button>
                        )}
                        {found.length > 0 && (
                            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                                Prefiro mandar a foto da etiqueta no WhatsApp
                                <ArrowRight size={14} aria-hidden="true" />
                            </a>
                        )}
                    </Footer>
                </form>
            )}

            {step > 1 && (
                <Button type="button" $variant="ghost" onClick={() => setStep(step - 1)}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Voltar
                </Button>
            )}
        </Dialog>
    );
};
