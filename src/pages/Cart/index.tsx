import { useState } from "react";
import type { ChangeEvent } from "react";
import { Link } from "react-router";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";

import { ProductImage } from "../../components/product/ProductImage";
import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { QuantitySelector } from "../../components/ui/QuantitySelector";
import { Section } from "../../components/ui/Section";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/format";
import { buildOrderMessage } from "../../utils/order";
import type { CustomerInfo } from "../../utils/order";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import {
    CartTable,
    EmptyCart,
    FormField,
    ItemName,
    ItemPrice,
    PageHeader,
    PageLayout,
    RemoveButton,
    Summary,
    SummaryRow,
} from "./styles";

const initialCustomer: CustomerInfo = { name: "", company: "", notes: "" };

export const Cart = () => {
    const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
    const [customer, setCustomer] = useState<CustomerInfo>(initialCustomer);

    // Um único handler para todos os campos: o "name" do input diz qual chave atualizar.
    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setCustomer((current) => ({ ...current, [name]: value }));
    };

    if (items.length === 0) {
        return (
            <Section>
                <PageMeta title="Carrinho" description="Revise os itens do seu pedido e finalize pelo WhatsApp." />
                <Container>
                    <EmptyCart>
                        <ShoppingCart size={56} aria-hidden="true" />
                        <h1>Seu carrinho está vazio</h1>
                        <p>Explore o catálogo e adicione as peças que você precisa.</p>
                        <Button as={Link} to="/produtos" $size="lg">
                            Ver produtos
                        </Button>
                    </EmptyCart>
                </Container>
            </Section>
        );
    }

    const hasConsultItems = items.some(({ product }) => product.price === undefined);
    const checkoutUrl = buildWhatsAppUrl(buildOrderMessage(items, customer));

    return (
        <Section>
            <PageMeta title="Carrinho" description="Revise os itens do seu pedido e finalize pelo WhatsApp." />
            <Container>
                <PageHeader>
                    <h1>Carrinho</h1>
                    <Button as={Link} to="/produtos" $variant="ghost">
                        <ArrowLeft size={17} aria-hidden="true" />
                        Continuar comprando
                    </Button>
                </PageHeader>

                <PageLayout>
                    <div>
                        <CartTable>
                            <caption className="sr-only">Itens no carrinho</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Produto</th>
                                    <th scope="col">Quantidade</th>
                                    <th scope="col">Total</th>
                                    <th scope="col">
                                        <span className="sr-only">Remover</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map(({ product, quantity }) => (
                                    <tr key={product.id}>
                                        <td>
                                            <ItemName>
                                                <ProductImage src={product.image} alt={product.name} size="thumb" />
                                                <div>
                                                    <Link to={`/produtos/${product.slug}`}>{product.name}</Link>
                                                    <small>
                                                        {product.brand} · Cód. {product.code}
                                                    </small>
                                                    {product.price !== undefined && (
                                                        <small>{formatPrice(product.price)} cada</small>
                                                    )}
                                                </div>
                                            </ItemName>
                                        </td>
                                        <td data-label="Quantidade">
                                            <QuantitySelector
                                                size="sm"
                                                value={quantity}
                                                onChange={(value) => updateQuantity(product.id, value)}
                                                label={`Quantidade de ${product.name}`}
                                            />
                                        </td>
                                        <td data-label="Total">
                                            <ItemPrice>
                                                {product.price !== undefined
                                                    ? formatPrice(product.price * quantity)
                                                    : "Sob consulta"}
                                            </ItemPrice>
                                        </td>
                                        <td>
                                            <RemoveButton
                                                type="button"
                                                onClick={() => removeItem(product.id)}
                                                aria-label={`Remover ${product.name}`}
                                            >
                                                <Trash2 size={18} />
                                            </RemoveButton>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </CartTable>

                        <Button type="button" $variant="ghost" onClick={clearCart}>
                            <Trash2 size={16} aria-hidden="true" />
                            Esvaziar carrinho
                        </Button>
                    </div>

                    <Summary aria-labelledby="summary-title">
                        <h2 id="summary-title">Resumo do pedido</h2>

                        <SummaryRow>
                            <span>Subtotal</span>
                            <strong>{formatPrice(subtotal)}</strong>
                        </SummaryRow>
                        <SummaryRow>
                            <span>Frete</span>
                            <span>A combinar</span>
                        </SummaryRow>
                        {hasConsultItems && <small>Itens "sob consulta" terão o valor informado no atendimento.</small>}

                        <FormField>
                            <span>Seu nome</span>
                            <input name="name" value={customer.name} onChange={handleChange} autoComplete="name" />
                        </FormField>
                        <FormField>
                            <span>Empresa (opcional)</span>
                            <input name="company" value={customer.company} onChange={handleChange} autoComplete="organization" />
                        </FormField>
                        <FormField>
                            <span>Observações (opcional)</span>
                            <textarea name="notes" value={customer.notes} onChange={handleChange} rows={3} />
                        </FormField>

                        <Button as="a" href={checkoutUrl} target="_blank" rel="noopener noreferrer" $variant="whatsapp" $size="lg" $fullWidth>
                            Finalizar pedido pelo WhatsApp
                        </Button>
                        <small>
                            Você será direcionado ao WhatsApp com o pedido pronto. Pagamento via PIX (com desconto) ou
                            cartão em até 6x.
                        </small>
                    </Summary>
                </PageLayout>
            </Container>
        </Section>
    );
};
