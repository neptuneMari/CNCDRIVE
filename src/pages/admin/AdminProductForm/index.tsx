import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { AlertCircle, ArrowLeft, Camera, ExternalLink, ImageOff, Save } from "lucide-react";

import { ProductCard } from "../../../components/product/ProductCard";
import { ProductImage } from "../../../components/product/ProductImage";
import { Button } from "../../../components/ui/Button";
import { manufacturers } from "../../../data/manufacturers";
import { useProducts } from "../../../hooks/useProducts";
import {
    createProduct,
    fetchProductRow,
    removeProductImage,
    updateProduct,
    uploadProductImage,
} from "../../../services/productsApi";
import type { ProductInput, ProductRow } from "../../../services/productsApi";
import type { Product, ProductCondition, ProductSection } from "../../../types";
import { slugify } from "../../../utils/format";
import { Alert, Field, FieldGrid, Input, PageHeader, Panel, Select, Textarea } from "../styles";
import { ChoiceField } from "./ChoiceField";
import { Checkbox, FormLayout, PhotoBox, PreviewBox, StickyActions } from "./styles";

// Categorias comuns de peças CNC, para a lista já começar útil.
const DEFAULT_CATEGORIES = [
    "Baterias",
    "Cabos e conectores",
    "Drives",
    "Encoders",
    "Fontes",
    "Inversores",
    "Módulos eletrônicos",
    "Monitores e IHMs",
    "Painéis CNC",
    "Painéis de operador",
    "Placas eletrônicas",
    "Pneumática",
    "Servomotores",
    "Spindles",
];

const mergeSorted = (...lists: string[][]) =>
    [...new Set(lists.flat().filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));

interface FormState {
    name: string;
    code: string;
    brand: string;
    category: string;
    description: string;
    condition: ProductCondition | "";
    onRequest: boolean; // "sob consulta"
    price: string; // texto, para aceitar "3.490,00"
    pixDiscount: string;
    installmentCount: string;
    section: ProductSection | "";
    isActive: boolean;
    slug: string;
    stock: string; // vazio = não controlar
    discontinued: boolean;
}

const emptyForm: FormState = {
    name: "",
    code: "",
    brand: "",
    category: "",
    description: "",
    condition: "",
    onRequest: false,
    price: "",
    pixDiscount: "5",
    installmentCount: "6",
    section: "",
    isActive: true,
    slug: "",
    stock: "",
    discontinued: false,
};

const rowToForm = (row: ProductRow): FormState => ({
    name: row.name,
    code: row.code,
    brand: row.brand,
    category: row.category,
    description: row.description,
    condition: row.condition ?? "",
    onRequest: row.price === null,
    price: row.price === null ? "" : Number(row.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 }),
    pixDiscount: String(row.pix_discount),
    installmentCount: String(row.installment_count),
    section: row.section ?? "",
    isActive: row.is_active,
    slug: row.slug,
    stock: row.stock === null || row.stock === undefined ? "" : String(row.stock),
    discontinued: row.discontinued ?? false,
});

// Aceita "3490", "3.490,00", "3490.5" e "R$ 3.490,00".
const parsePrice = (text: string): number | null => {
    const clean = text.replace(/[R$\s]/g, "");
    if (!clean) return null;
    const normalized = clean.includes(",") ? clean.replace(/\./g, "").replace(",", ".") : clean;
    const value = Number(normalized);
    return Number.isFinite(value) ? value : null;
};

const toInt = (text: string, fallback: number) => {
    const value = Number.parseInt(text, 10);
    return Number.isFinite(value) ? value : fallback;
};

export const AdminProductForm = () => {
    const { id } = useParams();
    const isEditing = Boolean(id);
    const navigate = useNavigate();
    const { categories, brands, reload } = useProducts();

    const [form, setForm] = useState<FormState>(emptyForm);
    const [original, setOriginal] = useState<ProductRow | null>(null);
    const [slugTouched, setSlugTouched] = useState(false);
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Foto: arquivo novo escolhido (ainda não enviado) e se a atual deve ser removida.
    const [newImage, setNewImage] = useState<File | null>(null);
    const [removeImage, setRemoveImage] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const newImagePreview = useMemo(() => (newImage ? URL.createObjectURL(newImage) : ""), [newImage]);
    useEffect(() => () => {
        if (newImagePreview) URL.revokeObjectURL(newImagePreview);
    }, [newImagePreview]);

    useEffect(() => {
        if (!id) return;

        fetchProductRow(Number(id))
            .then((row) => {
                if (!row) {
                    setError("Produto não encontrado.");
                    return;
                }
                setOriginal(row);
                setForm(rowToForm(row));
                setSlugTouched(true);
            })
            .catch((caught: unknown) => setError(caught instanceof Error ? caught.message : "Erro ao carregar."))
            .finally(() => setLoading(false));
    }, [id]);

    // Sugestões para os campos de marca e categoria (a pessoa pode digitar uma nova).
    const brandOptions = useMemo(() => mergeSorted(manufacturers.map(({ name }) => name), brands), [brands]);
    const categoryOptions = useMemo(() => mergeSorted(DEFAULT_CATEGORIES, categories), [categories]);

    const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
        setForm((current) => {
            const next = { ...current, [key]: value };
            // O endereço (slug) acompanha nome + marca até a pessoa editar à mão.
            if (!slugTouched && (key === "name" || key === "brand")) {
                next.slug = slugify(`${next.name} ${next.brand}`);
            }
            return next;
        });
    };

    const handleText = (key: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        update(key, event.target.value as never);

    const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setError("Escolha um arquivo de imagem (JPG, PNG ou WebP).");
            return;
        }
        setNewImage(file);
        setRemoveImage(false);
        setError("");
    };

    const currentImage = newImagePreview || (removeImage ? "" : original?.image_url ?? "");
    const price = form.onRequest ? null : parsePrice(form.price);

    // Produto "montado" a partir do formulário, para a prévia do card.
    const previewProduct: Product = {
        id: original?.id ?? 0,
        slug: form.slug || "previa",
        code: form.code || "CÓDIGO",
        name: form.name || "Nome do produto",
        brand: form.brand || "Marca",
        category: form.category,
        description: form.description,
        image: currentImage,
        condition: form.condition || undefined,
        price: price ?? undefined,
        pixDiscount: toInt(form.pixDiscount, 0) || undefined,
        installmentCount: toInt(form.installmentCount, 1) > 1 ? toInt(form.installmentCount, 1) : undefined,
        section: form.section || undefined,
        stock: form.stock.trim() === "" ? undefined : Math.max(0, toInt(form.stock, 0)),
        discontinued: form.discontinued || undefined,
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        const slug = slugify(form.slug || `${form.name} ${form.brand}`);
        if (!form.onRequest && (price === null || price <= 0)) {
            setError('Informe um preço válido ou marque "Sob consulta".');
            return;
        }
        if (!slug) {
            setError("Preencha o nome do produto.");
            return;
        }

        setSaving(true);
        try {
            let imageUrl = removeImage ? null : original?.image_url ?? null;
            if (newImage) {
                imageUrl = await uploadProductImage(newImage, slug);
            }

            const input: ProductInput = {
                slug,
                code: form.code.trim(),
                name: form.name.trim(),
                brand: form.brand.trim(),
                category: form.category.trim(),
                description: form.description.trim(),
                condition: form.condition || null,
                price,
                pix_discount: form.onRequest ? 0 : Math.min(50, Math.max(0, toInt(form.pixDiscount, 0))),
                installment_count: form.onRequest ? 1 : Math.min(24, Math.max(1, toInt(form.installmentCount, 1))),
                image_url: imageUrl,
                section: form.section || null,
                is_active: form.isActive,
                // Mesmo cuidado do estoque: só envia se marcado ou se o banco já tem a coluna.
                ...(form.discontinued || (original && "discontinued" in original)
                    ? { discontinued: form.discontinued }
                    : {}),
                // Só envia o estoque se foi preenchido (ou se o banco já tem a coluna),
                // assim o painel continua funcionando antes da atualização do banco.
                ...(form.stock.trim() !== "" || (original && "stock" in original)
                    ? { stock: form.stock.trim() === "" ? null : Math.max(0, toInt(form.stock, 0)) }
                    : {}),
            };

            const saved = original ? await updateProduct(original.id, input) : await createProduct(input);

            // Foto antiga trocada ou removida: apaga do armazenamento.
            if (original?.image_url && original.image_url !== saved.image_url) {
                await removeProductImage(original.image_url);
            }

            reload();
            navigate("/admin", { state: { notice: `"${saved.name}" foi ${original ? "atualizado" : "cadastrado"} com sucesso.` } });
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Não foi possível salvar.");
            setSaving(false);
        }
    };

    if (loading) {
        return <p role="status">Carregando produto…</p>;
    }

    return (
        <>
            <PageHeader>
                <div>
                    <Button as={Link} to="/admin" $variant="ghost">
                        <ArrowLeft size={17} aria-hidden="true" />
                        Voltar para a lista
                    </Button>
                    <h1>{isEditing ? "Editar produto" : "Novo produto"}</h1>
                </div>
                {original?.is_active && (
                    <Button as="a" href={`/produtos/${original.slug}`} target="_blank" rel="noopener noreferrer" $variant="outline">
                        <ExternalLink size={16} aria-hidden="true" />
                        Ver no site
                    </Button>
                )}
            </PageHeader>

            {error && (
                <Alert $tone="error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    {error}
                </Alert>
            )}

            <FormLayout onSubmit={handleSubmit}>
                <div>
                    <Panel>
                        <h2>Informações da peça</h2>
                        <FieldGrid>
                            <Field>
                                <span>Nome do produto *</span>
                                <Input required value={form.name} onChange={handleText("name")} placeholder="Ex.: Servo Motor BIS 8/3000" />
                            </Field>
                            <Field>
                                <span>Código da peça *</span>
                                <Input required value={form.code} onChange={handleText("code")} placeholder="Ex.: A06B-0075-B403" />
                                <small>O código da plaqueta. É por ele que o cliente mais busca.</small>
                            </Field>
                        </FieldGrid>
                        <FieldGrid>
                            <ChoiceField
                                key={`marca-${original?.id ?? "novo"}`}
                                label="Marca"
                                value={form.brand}
                                options={brandOptions}
                                onChange={(value) => update("brand", value)}
                                newLabel="+ Cadastrar nova marca"
                                newPlaceholder="Digite o nome da marca"
                            />
                            <ChoiceField
                                key={`categoria-${original?.id ?? "novo"}`}
                                label="Categoria"
                                value={form.category}
                                options={categoryOptions}
                                onChange={(value) => update("category", value)}
                                newLabel="+ Cadastrar nova categoria"
                                newPlaceholder="Digite o nome da categoria"
                            />
                        </FieldGrid>
                        <FieldGrid>
                            <Field>
                                <span>Estado da peça</span>
                                <Select value={form.condition} onChange={handleText("condition")}>
                                    <option value="">Não informar</option>
                                    <option value="novo">Novo</option>
                                    <option value="seminovo">Seminovo</option>
                                    <option value="usado">Usado</option>
                                    <option value="reparado">Reparado e testado</option>
                                    <option value="teste">Usado em teste de bancada</option>
                                </Select>
                            </Field>
                            <Field>
                                <span>Vitrine da página inicial</span>
                                <Select value={form.section} onChange={handleText("section")}>
                                    <option value="">Não mostrar na página inicial</option>
                                    <option value="destaques">Produtos em destaque</option>
                                    <option value="novidades">Novidades</option>
                                </Select>
                            </Field>
                        </FieldGrid>
                        <FieldGrid $columns={1}>
                            <Field>
                                <span>Descrição</span>
                                <Textarea
                                    value={form.description}
                                    onChange={handleText("description")}
                                    placeholder="Detalhes técnicos, modelo da máquina compatível, estado de conservação…"
                                />
                            </Field>
                        </FieldGrid>
                        <Checkbox>
                            <input
                                type="checkbox"
                                checked={form.discontinued}
                                onChange={(event) => update("discontinued", event.target.checked)}
                            />
                            <span>
                                <strong>Fora de linha</strong>
                                <small>O fabricante não produz mais este modelo. Mostra o selo "Fora de linha" no site.</small>
                            </span>
                        </Checkbox>
                    </Panel>

                    <Panel>
                        <h2>Preço</h2>
                        <Checkbox>
                            <input
                                type="checkbox"
                                checked={form.onRequest}
                                onChange={(event) => update("onRequest", event.target.checked)}
                            />
                            <span>
                                <strong>Sob consulta</strong>
                                <small>Sem preço no site: o cliente pede o valor pelo WhatsApp.</small>
                            </span>
                        </Checkbox>

                        {!form.onRequest && (
                            <FieldGrid $columns={3}>
                                <Field>
                                    <span>Preço (R$) *</span>
                                    <Input inputMode="decimal" value={form.price} onChange={handleText("price")} placeholder="Ex.: 3.490,00" />
                                </Field>
                                <Field>
                                    <span>Desconto no PIX (%)</span>
                                    <Input type="number" min={0} max={50} value={form.pixDiscount} onChange={handleText("pixDiscount")} />
                                </Field>
                                <Field>
                                    <span>Parcelas no cartão</span>
                                    <Input type="number" min={1} max={24} value={form.installmentCount} onChange={handleText("installmentCount")} />
                                    <small>1 = só à vista.</small>
                                </Field>
                            </FieldGrid>
                        )}
                    </Panel>

                    <Panel>
                        <h2>Publicação</h2>
                        <Checkbox>
                            <input type="checkbox" checked={form.isActive} onChange={(event) => update("isActive", event.target.checked)} />
                            <span>
                                <strong>Mostrar no site</strong>
                                <small>Desmarque para esconder a peça (por exemplo, quando foi vendida) sem apagar o cadastro.</small>
                            </span>
                        </Checkbox>
                        <FieldGrid $columns={1}>
                            <Field>
                                <span>Quantidade em estoque</span>
                                <Input
                                    type="number"
                                    min={0}
                                    inputMode="numeric"
                                    value={form.stock}
                                    onChange={handleText("stock")}
                                    placeholder="Deixe vazio para não mostrar"
                                />
                                <small>
                                    <strong>1</strong> mostra "Última unidade". <strong>0</strong> mostra "Esgotado" e o botão
                                    "Me avise quando chegar". Vazio não mostra nada.
                                </small>
                            </Field>
                        </FieldGrid>
                        <FieldGrid $columns={1}>
                            <Field>
                                <span>Endereço da página</span>
                                <Input
                                    value={form.slug}
                                    onChange={(event) => {
                                        setSlugTouched(true);
                                        update("slug", event.target.value);
                                    }}
                                    onBlur={() => update("slug", slugify(form.slug))}
                                />
                                <small>
                                    cncdrive.com.br/produtos/<strong>{form.slug || "…"}</strong> — criado automaticamente, não precisa mexer.
                                </small>
                            </Field>
                        </FieldGrid>
                    </Panel>
                </div>

                <aside>
                    <Panel>
                        <h2>Foto</h2>
                        <PhotoBox>
                            <ProductImage src={currentImage} alt="Foto do produto" size="large" brand={form.brand || "Sem marca"} />
                            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} hidden />
                            <Button type="button" $variant="accent" $fullWidth onClick={() => fileInputRef.current?.click()}>
                                <Camera size={18} aria-hidden="true" />
                                {currentImage ? "Trocar foto" : "Escolher ou tirar foto"}
                            </Button>
                            {currentImage && (
                                <Button
                                    type="button"
                                    $variant="ghost"
                                    $fullWidth
                                    onClick={() => {
                                        setNewImage(null);
                                        setRemoveImage(true);
                                        if (fileInputRef.current) fileInputRef.current.value = "";
                                    }}
                                >
                                    <ImageOff size={17} aria-hidden="true" />
                                    Remover foto
                                </Button>
                            )}
                            <small>
                                Dica: fundo claro, peça inteira e a plaqueta visível. A foto é reduzida automaticamente.
                            </small>
                        </PhotoBox>
                    </Panel>

                    <Panel>
                        <h2>Prévia no site</h2>
                        <PreviewBox inert>
                            <ProductCard product={previewProduct} />
                        </PreviewBox>
                    </Panel>
                </aside>

                <StickyActions>
                    <Button as={Link} to="/admin" $variant="ghost">
                        Cancelar
                    </Button>
                    <Button type="submit" $size="lg" disabled={saving}>
                        <Save size={18} aria-hidden="true" />
                        {saving ? "Salvando…" : isEditing ? "Salvar alterações" : "Cadastrar produto"}
                    </Button>
                </StickyActions>
            </FormLayout>
        </>
    );
};
