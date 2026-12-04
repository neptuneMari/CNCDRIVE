import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Camera, ChevronRight, LayoutGrid, List, PackageSearch, Search, SlidersHorizontal, X } from "lucide-react";

import { ProductGrid } from "../../components/product/ProductGrid";
import { ProductListItem } from "../../components/product/ProductListItem";
import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { conditionLabels } from "../../data/conditions";
import { useProducts } from "../../hooks/useProducts";
import { useProductFilters } from "../../hooks/useProductFilters";
import type { ListParam, SortOption } from "../../hooks/useProductFilters";
import { formatPrice } from "../../utils/format";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { FilterPanel } from "./FilterPanel";
import {
    Breadcrumb,
    Chip,
    ChipList,
    ClearChip,
    DrawerFooter,
    DrawerHeader,
    EmptyState,
    FilterDrawer,
    FilterToggle,
    HelpCard,
    Layout,
    ListView,
    PageHead,
    Results,
    SearchField,
    Sidebar,
    SortSelect,
    Toolbar,
    ViewToggle,
} from "./styles";

const sortOptions: { value: SortOption; label: string }[] = [
    { value: "relevancia", label: "Mais recentes" },
    { value: "menor-preco", label: "Menor preço" },
    { value: "maior-preco", label: "Maior preço" },
    { value: "nome", label: "Nome (A–Z)" },
];

const availabilityChip: Record<string, string> = {
    "em-estoque": "Pronta entrega",
    "com-preco": "Com preço",
    "fora-de-linha": "Fora de linha",
};

const helpUrl = buildWhatsAppUrl("Olá! Não achei a peça no site. Vou mandar a foto da etiqueta.");

export const Products = () => {
    const { filters, sort, view, setValue, toggleValue, setPriceRange, clearFilters, filteredProducts, activeCount } =
        useProductFilters();
    const { products, status } = useProducts();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const total = filteredProducts.length;
    const onlyBrand = filters.brands.length === 1 ? filters.brands[0] : "";
    const onlyCategory = filters.categories.length === 1 ? filters.categories[0] : "";
    // "Fanuc, Siemens e Yaskawa": junta até 3 marcas no título.
    const brandList =
        filters.brands.length > 1 && filters.brands.length <= 3
            ? `${filters.brands.slice(0, -1).join(", ")} e ${filters.brands[filters.brands.length - 1]}`
            : onlyBrand;
    const title = onlyBrand && onlyCategory
        ? `${onlyCategory} ${onlyBrand}`
        : brandList
          ? `Peças ${brandList}`
          : onlyCategory || (filters.search ? `Resultados para "${filters.search}"` : "Todas as peças");

    // Com a gaveta de filtros aberta no celular, a página de trás não rola.
    useEffect(() => {
        if (!isDrawerOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const handleKey = (event: KeyboardEvent) => event.key === "Escape" && setIsDrawerOpen(false);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener("keydown", handleKey);
        };
    }, [isDrawerOpen]);

    // Etiquetas dos filtros escolhidos: clicar no "x" tira só aquele.
    const chips: { key: string; label: string; remove: () => void }[] = [
        ...(filters.search ? [{ key: "busca", label: `"${filters.search}"`, remove: () => setValue("busca", "") }] : []),
        ...([
            ["categoria", filters.categories, (v: string) => v],
            ["marca", filters.brands, (v: string) => v],
            ["estado", filters.conditions, (v: string) => conditionLabels[v as keyof typeof conditionLabels] ?? v],
            ["so", filters.availability, (v: string) => availabilityChip[v] ?? v],
        ] as [ListParam, string[], (v: string) => string][]).flatMap(([param, values, labelOf]) =>
            values.map((value) => ({ key: `${param}-${value}`, label: labelOf(value), remove: () => toggleValue(param, value) }))
        ),
        ...(filters.minPrice !== undefined || filters.maxPrice !== undefined
            ? [
                  {
                      key: "preco",
                      label: [
                          filters.minPrice !== undefined ? `de ${formatPrice(filters.minPrice)}` : "",
                          filters.maxPrice !== undefined ? `até ${formatPrice(filters.maxPrice)}` : "",
                      ]
                          .filter(Boolean)
                          .join(" "),
                      remove: () => setPriceRange("", ""),
                  },
              ]
            : []),
    ];

    const panel = (
        <FilterPanel products={products} filters={filters} onToggle={toggleValue} onPriceChange={setPriceRange} />
    );

    const helpCard = (
        <HelpCard href={helpUrl} target="_blank" rel="noopener noreferrer">
            <Camera aria-hidden="true" />
            <strong>Não achou a peça?</strong>
            <span>Manda a foto da etiqueta no WhatsApp que a gente procura, inclusive as fora de linha.</span>
            <b>Mandar foto</b>
        </HelpCard>
    );

    return (
        <>
            <PageMeta
                title={onlyBrand ? `Peças ${onlyBrand}` : "Produtos"}
                description="Catálogo de peças para máquinas CNC: drives, servomotores, placas, fontes e IHMs novas, usadas, reparadas e fora de linha. Filtre por marca, tipo e estado."
            />

            <Container>
                <PageHead>
                    <Breadcrumb aria-label="Você está em">
                        <Link to="/">Início</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        {title === "Todas as peças" ? (
                            <span aria-current="page">Produtos</span>
                        ) : (
                            <>
                                <Link to="/produtos">Produtos</Link>
                                <ChevronRight size={14} aria-hidden="true" />
                                <span aria-current="page">{title}</span>
                            </>
                        )}
                    </Breadcrumb>
                    <h1>
                        {title}
                        <small aria-live="polite">
                            {status === "loading" ? "carregando…" : `${total} ${total === 1 ? "peça" : "peças"}`}
                        </small>
                    </h1>
                </PageHead>

                <Layout>
                    <Sidebar aria-label="Filtros">{panel}</Sidebar>

                    <Results>
                        <Toolbar>
                            <SearchField>
                                <Search size={17} aria-hidden="true" />
                                <input
                                    type="search"
                                    value={filters.search}
                                    onChange={(event) => setValue("busca", event.target.value)}
                                    placeholder="Filtrar por código, peça ou marca"
                                    aria-label="Filtrar produtos"
                                />
                            </SearchField>

                            <FilterToggle type="button" onClick={() => setIsDrawerOpen(true)}>
                                <SlidersHorizontal size={17} aria-hidden="true" />
                                Filtrar
                                {activeCount > 0 && <b>{activeCount}</b>}
                            </FilterToggle>

                            <SortSelect>
                                <span>Ordenar</span>
                                <select value={sort} onChange={(event) => setValue("ordem", event.target.value)}>
                                    {sortOptions.map(({ value, label }) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </SortSelect>

                            <ViewToggle role="group" aria-label="Jeito de ver">
                                <button
                                    type="button"
                                    aria-pressed={view === "grade"}
                                    onClick={() => setValue("ver", "")}
                                    title="Ver em grade"
                                >
                                    <LayoutGrid size={18} aria-hidden="true" />
                                    <span className="sr-only">Grade</span>
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={view === "lista"}
                                    onClick={() => setValue("ver", "lista")}
                                    title="Ver em lista"
                                >
                                    <List size={18} aria-hidden="true" />
                                    <span className="sr-only">Lista</span>
                                </button>
                            </ViewToggle>
                        </Toolbar>

                        {chips.length > 0 && (
                            <ChipList>
                                {chips.map(({ key, label, remove }) => (
                                    <li key={key}>
                                        <Chip type="button" onClick={remove} aria-label={`Tirar filtro ${label}`}>
                                            {label}
                                            <X size={14} aria-hidden="true" />
                                        </Chip>
                                    </li>
                                ))}
                                <li>
                                    <ClearChip type="button" onClick={clearFilters}>
                                        Limpar filtros
                                    </ClearChip>
                                </li>
                            </ChipList>
                        )}

                        {total > 0 || status === "loading" ? (
                            view === "lista" && status !== "loading" ? (
                                <ListView>
                                    {filteredProducts.map((product) => (
                                        <li key={product.id}>
                                            <ProductListItem product={product} />
                                        </li>
                                    ))}
                                    <li>{helpCard}</li>
                                </ListView>
                            ) : (
                                <ProductGrid products={filteredProducts} columns={3} extra={helpCard} />
                            )
                        ) : (
                            <EmptyState>
                                <PackageSearch size={48} aria-hidden="true" />
                                <h2>Nenhuma peça com esses filtros</h2>
                                <p>
                                    Tire algum filtro ou mande a foto da etiqueta: muita peça não está no site e a
                                    gente procura para você.
                                </p>
                                <div>
                                    <Button type="button" $variant="outline" onClick={clearFilters}>
                                        Limpar filtros
                                    </Button>
                                    <Button as="a" href={helpUrl} target="_blank" rel="noopener noreferrer" $variant="whatsapp">
                                        <Camera size={17} aria-hidden="true" />
                                        Mandar foto
                                    </Button>
                                </div>
                            </EmptyState>
                        )}
                    </Results>
                </Layout>
            </Container>

            {isDrawerOpen && (
                <FilterDrawer role="dialog" aria-modal="true" aria-label="Filtros" onClick={() => setIsDrawerOpen(false)}>
                    <div onClick={(event) => event.stopPropagation()}>
                        <DrawerHeader>
                            <strong>Filtrar peças</strong>
                            <button type="button" onClick={() => setIsDrawerOpen(false)} aria-label="Fechar filtros">
                                <X size={22} />
                            </button>
                        </DrawerHeader>
                        <div>{panel}</div>
                        <DrawerFooter>
                            <Button type="button" $variant="ghost" onClick={clearFilters}>
                                Limpar
                            </Button>
                            <Button type="button" onClick={() => setIsDrawerOpen(false)}>
                                Ver {total} {total === 1 ? "peça" : "peças"}
                            </Button>
                        </DrawerFooter>
                    </div>
                </FilterDrawer>
            )}
        </>
    );
};
