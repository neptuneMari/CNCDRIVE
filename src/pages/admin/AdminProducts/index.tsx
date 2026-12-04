import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Pencil, Plus, Search, Trash2 } from "lucide-react";

import { ProductImage } from "../../../components/product/ProductImage";
import { Button } from "../../../components/ui/Button";
import { useProducts } from "../../../hooks/useProducts";
import { deleteProduct, fetchAllProductRows, updateProduct } from "../../../services/productsApi";
import type { ProductRow } from "../../../services/productsApi";
import { formatPrice, normalizeText } from "../../../utils/format";
import { Alert, Input, PageHeader, Panel, Select, StatusPill } from "../styles";
import { EmptyList, ProductList, RowActions, RowInfo, Stats, Toolbar } from "./styles";

type VisibilityFilter = "todos" | "visiveis" | "ocultos";

export const AdminProducts = () => {
    const location = useLocation();
    const { reload } = useProducts();
    const [rows, setRows] = useState<ProductRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [visibility, setVisibility] = useState<VisibilityFilter>("todos");
    const [busyId, setBusyId] = useState<number | null>(null);

    // Mensagem vinda do formulário ("Produto salvo!").
    const [notice, setNotice] = useState<string>((location.state as { notice?: string } | null)?.notice ?? "");

    useEffect(() => {
        let cancelled = false;

        fetchAllProductRows()
            .then((data) => {
                if (!cancelled) setRows(data);
            })
            .catch((caught: unknown) => {
                if (!cancelled) setError(caught instanceof Error ? caught.message : "Erro ao carregar os produtos.");
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const filtered = useMemo(() => {
        const term = normalizeText(search);
        return rows.filter((row) => {
            const matchesText = normalizeText([row.name, row.code, row.brand, row.category].join(" ")).includes(term);
            const matchesVisibility =
                visibility === "todos" || (visibility === "visiveis" ? row.is_active : !row.is_active);
            return matchesText && matchesVisibility;
        });
    }, [rows, search, visibility]);

    const activeCount = rows.filter(({ is_active }) => is_active).length;
    const withoutPhoto = rows.filter(({ image_url }) => !image_url).length;

    const toggleVisibility = async (row: ProductRow) => {
        setBusyId(row.id);
        try {
            const updated = await updateProduct(row.id, { is_active: !row.is_active });
            setRows((current) => current.map((item) => (item.id === row.id ? updated : item)));
            setNotice(updated.is_active ? `"${row.name}" voltou a aparecer no site.` : `"${row.name}" foi ocultado do site.`);
            reload();
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Não foi possível alterar.");
        } finally {
            setBusyId(null);
        }
    };

    const handleDelete = async (row: ProductRow) => {
        const confirmed = window.confirm(
            `Apagar "${row.name}" (${row.code}) de vez?\n\nIsso não pode ser desfeito. Se a peça só foi vendida, prefira "Ocultar".`
        );
        if (!confirmed) return;

        setBusyId(row.id);
        try {
            await deleteProduct(row);
            setRows((current) => current.filter((item) => item.id !== row.id));
            setNotice(`"${row.name}" foi apagado.`);
            reload();
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Não foi possível apagar.");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <>
            <PageHeader>
                <div>
                    <h1>Produtos</h1>
                    <p>Cadastre, edite e escolha o que aparece na loja.</p>
                </div>
                <Button as={Link} to="/admin/produtos/novo" $variant="accent" $size="lg">
                    <Plus size={18} aria-hidden="true" />
                    Novo produto
                </Button>
            </PageHeader>

            {notice && (
                <Alert $tone="success" role="status">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    {notice}
                </Alert>
            )}
            {error && (
                <Alert $tone="error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    {error}
                </Alert>
            )}

            <Stats>
                <li>
                    <strong>{rows.length}</strong>
                    <span>cadastrados</span>
                </li>
                <li>
                    <strong>{activeCount}</strong>
                    <span>visíveis no site</span>
                </li>
                <li>
                    <strong>{withoutPhoto}</strong>
                    <span>sem foto</span>
                </li>
            </Stats>

            <Panel>
                <Toolbar>
                    <label>
                        <Search size={18} aria-hidden="true" />
                        <Input
                            type="search"
                            placeholder="Buscar por nome, código, marca…"
                            aria-label="Buscar produtos"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>
                    <Select
                        aria-label="Mostrar"
                        value={visibility}
                        onChange={(event) => setVisibility(event.target.value as VisibilityFilter)}
                    >
                        <option value="todos">Todos</option>
                        <option value="visiveis">Só visíveis</option>
                        <option value="ocultos">Só ocultos</option>
                    </Select>
                </Toolbar>

                {loading ? (
                    <EmptyList role="status">Carregando produtos…</EmptyList>
                ) : filtered.length === 0 ? (
                    <EmptyList>
                        {rows.length === 0 ? "Nenhum produto cadastrado ainda." : "Nenhum produto encontrado."}
                    </EmptyList>
                ) : (
                    <ProductList>
                        {filtered.map((row) => (
                            <li key={row.id} aria-busy={busyId === row.id}>
                                <ProductImage src={row.image_url ?? ""} alt="" size="thumb" />

                                <RowInfo>
                                    <Link to={`/admin/produtos/${row.id}`}>{row.name}</Link>
                                    <span>
                                        <code>{row.code}</code> · {row.brand} · {row.category}
                                    </span>
                                </RowInfo>

                                <strong>{row.price === null ? "Sob consulta" : formatPrice(Number(row.price))}</strong>

                                <StatusPill $active={row.is_active}>{row.is_active ? "Visível" : "Oculto"}</StatusPill>

                                <RowActions>
                                    <Link to={`/admin/produtos/${row.id}`} title="Editar" aria-label={`Editar ${row.name}`}>
                                        <Pencil size={17} />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => toggleVisibility(row)}
                                        disabled={busyId === row.id}
                                        title={row.is_active ? "Ocultar do site" : "Mostrar no site"}
                                        aria-label={row.is_active ? `Ocultar ${row.name} do site` : `Mostrar ${row.name} no site`}
                                    >
                                        {row.is_active ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(row)}
                                        disabled={busyId === row.id}
                                        title="Apagar"
                                        aria-label={`Apagar ${row.name}`}
                                        data-danger
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </RowActions>
                            </li>
                        ))}
                    </ProductList>
                )}
            </Panel>
        </>
    );
};
