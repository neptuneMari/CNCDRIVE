import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ShoppingCart, Trash2, X } from "lucide-react";

import { useCart } from "../../../hooks/useCart";
import { formatPrice } from "../../../utils/format";
import { buildOrderMessage } from "../../../utils/order";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { ProductImage } from "../../product/ProductImage";
import { Button } from "../../ui/Button";
import { QuantitySelector } from "../../ui/QuantitySelector";
import {
    CloseButton,
    Drawer,
    DrawerFooter,
    DrawerHeader,
    EmptyState,
    ItemInfo,
    ItemList,
    ItemRow,
    Overlay,
    RemoveButton,
    SubtotalRow,
} from "./styles";

export const CartDrawer = () => {
    const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalItems } = useCart();
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    // Efeitos colaterais ao abrir: travar a rolagem da página,
    // focar o botão de fechar e permitir fechar com a tecla Esc.
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeCart();
            }
        };

        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);
        closeButtonRef.current?.focus();

        // Função de limpeza: desfaz tudo quando o drawer fecha.
        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, closeCart]);

    if (!isOpen) {
        return null;
    }

    const checkoutUrl = buildWhatsAppUrl(buildOrderMessage(items));

    return (
        <>
            <Overlay onClick={closeCart} aria-hidden="true" />

            <Drawer role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
                <DrawerHeader>
                    <h2 id="cart-drawer-title">
                        Carrinho <span>({totalItems})</span>
                    </h2>
                    <CloseButton ref={closeButtonRef} type="button" onClick={closeCart} aria-label="Fechar carrinho">
                        <X size={22} />
                    </CloseButton>
                </DrawerHeader>

                {items.length === 0 ? (
                    <EmptyState>
                        <ShoppingCart size={44} aria-hidden="true" />
                        <p>Seu carrinho está vazio.</p>
                        <Button as={Link} to="/produtos" onClick={closeCart}>
                            Ver produtos
                        </Button>
                    </EmptyState>
                ) : (
                    <>
                        <ItemList>
                            {items.map(({ product, quantity }) => (
                                <ItemRow key={product.id}>
                                    <ProductImage src={product.image} alt={product.name} size="thumb" />

                                    <ItemInfo>
                                        <Link to={`/produtos/${product.slug}`} onClick={closeCart}>
                                            {product.name}
                                        </Link>
                                        <small>
                                            {product.brand} · Cód. {product.code}
                                        </small>
                                        <strong>
                                            {product.price !== undefined
                                                ? formatPrice(product.price * quantity)
                                                : "Sob consulta"}
                                        </strong>
                                        <QuantitySelector
                                            size="sm"
                                            value={quantity}
                                            onChange={(value) => updateQuantity(product.id, value)}
                                            label={`Quantidade de ${product.name}`}
                                        />
                                    </ItemInfo>

                                    <RemoveButton
                                        type="button"
                                        onClick={() => removeItem(product.id)}
                                        aria-label={`Remover ${product.name} do carrinho`}
                                    >
                                        <Trash2 size={18} />
                                    </RemoveButton>
                                </ItemRow>
                            ))}
                        </ItemList>

                        <DrawerFooter>
                            <SubtotalRow>
                                <span>Subtotal</span>
                                <strong>{formatPrice(subtotal)}</strong>
                            </SubtotalRow>
                            <small>Frete e condições de pagamento combinados no atendimento.</small>

                            <Button as="a" href={checkoutUrl} target="_blank" rel="noopener noreferrer" $variant="whatsapp" $fullWidth $size="lg">
                                Finalizar pedido pelo WhatsApp
                            </Button>
                            <Button as={Link} to="/carrinho" onClick={closeCart} $variant="outline" $fullWidth>
                                Ver carrinho completo
                            </Button>
                        </DrawerFooter>
                    </>
                )}
            </Drawer>
        </>
    );
};
