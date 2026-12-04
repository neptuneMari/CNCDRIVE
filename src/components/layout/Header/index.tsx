import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { ChevronDown, Flame, Lock, Menu, MessageCircle, Search, ShoppingCart, UserCog, X } from "lucide-react";

import { COMPANY } from "../../../config/company";
import { getBrandUrl, manufacturers } from "../../../data/manufacturers";
import { shortcuts } from "../../../data/shortcuts";
import { useCart } from "../../../hooks/useCart";
import { usePartFinder } from "../../../hooks/usePartFinder";
import { formatPrice } from "../../../utils/format";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { CategoryMenu } from "./CategoryMenu";
import {
    Brand,
    BrandName,
    BrandTagline,
    CartBadge,
    CartButton,
    CategoriesButton,
    ContactBlock,
    FinderLink,
    HeaderBar,
    IconButton,
    MainInner,
    MainRow,
    MobileBrands,
    MobileFinderButton,
    MobileNav,
    MobileStaffLink,
    Nav,
    NavInner,
    NavRow,
    OutOfLineLink,
    QuoteLink,
    SearchForm,
    StaffLink,
} from "./styles";

const navigationItems = [
    { label: "Início", to: "/" },
    { label: "Produtos", to: "/produtos" },
    { label: "Serviços", to: "/servicos" },
    { label: "Sobre", to: "/sobre" },
    { label: "Contato", to: "/contato" },
];

const quoteUrl = buildWhatsAppUrl("Olá! Gostaria de solicitar um orçamento à CNCDRIVE.");
const outOfLineUrl = buildWhatsAppUrl("Olá! Estou procurando uma peça que já saiu de linha. Vou mandar a foto da etiqueta.");

// Topo de loja em duas linhas:
// 1) grafite: logo, busca grande, WhatsApp do técnico, painel e carrinho;
// 2) vermelha: "Todas as categorias", páginas e o atalho de peça fora de linha.
export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [search, setSearch] = useState("");
    const navRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { totalItems, subtotal, openCart } = useCart();
    const { openFinder } = usePartFinder();

    const closeMenu = () => setIsMenuOpen(false);
    const closeCategories = () => setIsCategoriesOpen(false);

    // Trocou de página: fecha os menus (guardando a última rota, sem efeito).
    const [lastPath, setLastPath] = useState(pathname);
    if (lastPath !== pathname) {
        setLastPath(pathname);
        setIsMenuOpen(false);
        setIsCategoriesOpen(false);
    }

    // Fecha o menu de categorias ao clicar fora ou apertar Esc.
    useEffect(() => {
        if (!isCategoriesOpen) return;
        const handleClick = (event: MouseEvent) => {
            if (!navRef.current?.contains(event.target as Node)) setIsCategoriesOpen(false);
        };
        const handleKey = (event: KeyboardEvent) => event.key === "Escape" && setIsCategoriesOpen(false);
        document.addEventListener("mousedown", handleClick);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("mousedown", handleClick);
            document.removeEventListener("keydown", handleKey);
        };
    }, [isCategoriesOpen]);

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const query = search.trim();
        navigate(query ? `/produtos?busca=${encodeURIComponent(query)}` : "/produtos");
        closeMenu();
    };

    const navLinks = navigationItems.map(({ label, to }) => (
        // "end" faz o "Início" ficar ativo só na home, e não em todas as rotas.
        <NavLink key={to} to={to} end={to === "/"} onClick={closeMenu}>
            {label}
        </NavLink>
    ));

    return (
        <HeaderBar>
            <MainRow>
                <MainInner>
                    <IconButton
                        type="button"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </IconButton>

                    <Brand as={Link} to="/" aria-label={`${COMPANY.name} - página inicial`} onClick={closeMenu}>
                        <img src="/logo-cncdrive.webp" alt="" width={52} height={52} />
                        <span>
                            {/* "CNC" em branco e "DRIVE" em amarelo, como as letras da logo. */}
                            <BrandName>
                                {COMPANY.name.slice(0, 3)}
                                <em>{COMPANY.name.slice(3)}</em>
                            </BrandName>
                            <BrandTagline>{COMPANY.tagline}</BrandTagline>
                        </span>
                    </Brand>

                    <SearchForm role="search" onSubmit={handleSearch}>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Código da plaqueta, nome da peça ou marca"
                            aria-label="Buscar produtos"
                        />
                        <button type="submit">
                            <Search size={18} aria-hidden="true" />
                            <span>Buscar</span>
                        </button>
                    </SearchForm>

                    <ContactBlock href={quoteUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle aria-hidden="true" />
                        <span>
                            <small>Fale com um técnico</small>
                            <strong>{COMPANY.phoneDisplay}</strong>
                        </span>
                    </ContactBlock>

                    <StaffLink to="/admin" rel="nofollow">
                        <UserCog aria-hidden="true" />
                        <span>
                            <small>Área da equipe</small>
                            <strong>Administrador</strong>
                        </span>
                    </StaffLink>

                    <CartButton
                        type="button"
                        onClick={openCart}
                        aria-label={`Abrir carrinho, ${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
                    >
                        <span>
                            <ShoppingCart aria-hidden="true" />
                            {totalItems > 0 && <CartBadge aria-hidden="true">{totalItems}</CartBadge>}
                        </span>
                        <span aria-hidden="true">
                            <small>Carrinho</small>
                            <strong>{formatPrice(subtotal)}</strong>
                        </span>
                    </CartButton>
                </MainInner>
            </MainRow>

            <NavRow>
                <NavInner ref={navRef}>
                    <CategoriesButton
                        type="button"
                        onClick={() => setIsCategoriesOpen((open) => !open)}
                        aria-expanded={isCategoriesOpen}
                        aria-controls="menu-categorias"
                    >
                        <Menu size={18} aria-hidden="true" />
                        Todas as categorias
                        <ChevronDown size={16} aria-hidden="true" />
                    </CategoriesButton>

                    <Nav aria-label="Navegação principal">{navLinks}</Nav>

                    <FinderLink type="button" onClick={openFinder}>
                        <Search size={15} aria-hidden="true" />
                        Achar minha peça
                    </FinderLink>

                    <OutOfLineLink href={outOfLineUrl} target="_blank" rel="noopener noreferrer">
                        <Flame size={16} aria-hidden="true" />
                        Peça fora de linha?
                    </OutOfLineLink>

                    {isCategoriesOpen && <CategoryMenu onClose={closeCategories} onOpenFinder={openFinder} />}
                </NavInner>
            </NavRow>

            {isMenuOpen && (
                <MobileNav id="mobile-menu" aria-label="Navegação para celular">
                    <MobileFinderButton
                        type="button"
                        onClick={() => {
                            closeMenu();
                            openFinder();
                        }}
                    >
                        <Search size={18} aria-hidden="true" />
                        Achar minha peça em 3 passos
                    </MobileFinderButton>
                    {navLinks}
                    <MobileBrands>
                        <span>Procurar pelo problema</span>
                        <div>
                            {shortcuts.map(({ label, search: term, whatsappMessage }) =>
                                term ? (
                                    <Link key={label} to={`/produtos?busca=${encodeURIComponent(term)}`} onClick={closeMenu}>
                                        {label}
                                    </Link>
                                ) : (
                                    <a key={label} href={buildWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                                        {label}
                                    </a>
                                )
                            )}
                        </div>
                    </MobileBrands>
                    <MobileBrands>
                        <span>Comprar por marca</span>
                        <div>
                            {manufacturers.map(({ name }) => (
                                <Link key={name} to={getBrandUrl(name)} onClick={closeMenu}>
                                    {name}
                                </Link>
                            ))}
                        </div>
                    </MobileBrands>
                    <QuoteLink href={quoteUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                        <MessageCircle size={17} aria-hidden="true" />
                        Falar com um técnico
                    </QuoteLink>
                    <MobileStaffLink to="/admin" rel="nofollow" onClick={closeMenu}>
                        <Lock size={14} aria-hidden="true" />
                        Administrador
                    </MobileStaffLink>
                </MobileNav>
            )}
        </HeaderBar>
    );
};
