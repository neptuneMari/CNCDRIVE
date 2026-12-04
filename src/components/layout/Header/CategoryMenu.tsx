import { Link } from "react-router";
import { ArrowRight, Search } from "lucide-react";

import { getBrandUrl, manufacturers } from "../../../data/manufacturers";
import { shortcuts } from "../../../data/shortcuts";
import { useProducts } from "../../../hooks/useProducts";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { BrandTile, MenuColumn, MenuFooter, MenuGrid, MenuPanel } from "./styles";

interface CategoryMenuProps {
    onClose: () => void;
    onOpenFinder: () => void;
}

// Menu "Todas as categorias": tipo de peça, problema e marca num lugar só.
export const CategoryMenu = ({ onClose, onOpenFinder }: CategoryMenuProps) => {
    const { products, categories } = useProducts();
    const countOf = (category: string) => products.filter((product) => product.category === category).length;

    return (
        <MenuPanel id="menu-categorias">
            <MenuGrid>
                <MenuColumn>
                    <h2>Tipo de peça</h2>
                    <ul>
                        {categories.map((category) => (
                            <li key={category}>
                                <Link to={`/produtos?categoria=${encodeURIComponent(category)}`} onClick={onClose}>
                                    {category}
                                    <small>{countOf(category)}</small>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </MenuColumn>

                <MenuColumn>
                    <h2>Pelo problema</h2>
                    <ul>
                        {shortcuts.map(({ icon: Icon, label, search, whatsappMessage }) => (
                            <li key={label}>
                                {search ? (
                                    <Link to={`/produtos?busca=${encodeURIComponent(search)}`} onClick={onClose}>
                                        <Icon size={16} aria-hidden="true" />
                                        {label}
                                    </Link>
                                ) : (
                                    <a href={buildWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer" data-hot>
                                        <Icon size={16} aria-hidden="true" />
                                        {label}
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </MenuColumn>

                <MenuColumn $wide>
                    <h2>Marca da máquina</h2>
                    <ul data-brands>
                        {manufacturers.map(({ name, logo }) => (
                            <li key={name}>
                                <BrandTile to={getBrandUrl(name)} onClick={onClose} title={name}>
                                    {logo ? <img src={logo} alt={name} data-brand={name} /> : <b>{name}</b>}
                                </BrandTile>
                            </li>
                        ))}
                    </ul>
                </MenuColumn>
            </MenuGrid>

            <MenuFooter>
                <button
                    type="button"
                    onClick={() => {
                        onClose();
                        onOpenFinder();
                    }}
                >
                    <Search size={16} aria-hidden="true" />
                    Não sabe o nome? Ache sua peça em 3 passos
                </button>
                <Link to="/produtos" onClick={onClose}>
                    Ver todas as peças
                    <ArrowRight size={15} aria-hidden="true" />
                </Link>
            </MenuFooter>
        </MenuPanel>
    );
};
