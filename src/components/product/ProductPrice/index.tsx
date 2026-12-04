import type { Product } from "../../../types";
import { formatPrice } from "../../../utils/format";
import { getInstallmentValue, getPixPrice } from "../../../utils/pricing";
import { Consult, Detail, Label, Price, Wrapper } from "./styles";

interface ProductPriceProps {
    product: Product;
    size?: "md" | "lg";
}



export const ProductPrice = ({ product, size = "md" }: ProductPriceProps) => {
    const { price, pixDiscount, installmentCount } = product;


    if (price === undefined) {
        return (
            <Wrapper>
                <Consult $size={size}>Produto sob consulta</Consult>
                <Detail>Fale com a equipe para valores e prazos</Detail>
            </Wrapper>
        );
    }

    const pixPrice = getPixPrice(product) ?? price;
    const installmentValue = getInstallmentValue(product);

    return (
        <Wrapper>
            <Price $size={size}>{formatPrice(pixPrice)}</Price>
            <Label>{pixDiscount ? `à vista no PIX (${pixDiscount}% de desconto)` : "à vista"}</Label>

            {pixDiscount ? (
                <Detail>
                    ou <strong>{formatPrice(price)}</strong>
                    {installmentValue !== undefined && ` em até ${installmentCount}x de ${formatPrice(installmentValue)}`}
                </Detail>
            ) : (
                installmentValue !== undefined && (
                    <Detail>
                        ou em até {installmentCount}x de {formatPrice(installmentValue)}
                    </Detail>
                )
            )}
        </Wrapper>
    );
};
