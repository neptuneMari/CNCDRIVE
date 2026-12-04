import { useState } from "react";
import { Camera, Package } from "lucide-react";

import { manufacturers } from "../../../data/manufacturers";
import { Badge, BrandPlaceholder, Frame, Placeholder } from "./styles";

interface ProductImageProps {
    src: string;
    alt: string;
    size?: "card" | "large" | "thumb";
    // Com marca e código, a falta de foto vira uma "plaqueta" com a logo do fabricante.
    brand?: string;
    code?: string;
}

// Se a foto não existir (ou falhar), mostra um substituto no lugar
// em vez de deixar um espaço vazio ou uma imagem quebrada.
export const ProductImage = ({ src, alt, size = "card", brand, code }: ProductImageProps) => {
    // Guarda QUAL endereço falhou: se a foto for trocada (ex.: no painel), tenta de novo.
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const hasError = !src || failedSrc === src;
    const brandLogo = manufacturers.find(({ name }) => name === brand)?.logo;
    const showBrandPlaceholder = hasError && size !== "thumb" && Boolean(brand);

    return (
        <Frame $size={size}>
            {!hasError && (
                <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSrc(src)} />
            )}

            {showBrandPlaceholder && (
                <BrandPlaceholder role="img" aria-label={alt} $size={size}>
                    {/* Marca sem logo cadastrada aparece escrita. */}
                    {brandLogo ? <img src={brandLogo} alt="" /> : <strong>{brand}</strong>}
                    {code && <code>{code}</code>}
                    <span>
                        <Camera aria-hidden="true" />
                        Foto em breve
                    </span>
                </BrandPlaceholder>
            )}

            {hasError && !showBrandPlaceholder && (
                <Placeholder role="img" aria-label={alt}>
                    <Package aria-hidden="true" />
                </Placeholder>
            )}

            {/* O aviso só faz sentido quando existe uma foto de verdade. */}
            {!hasError && size !== "thumb" && <Badge>Imagem ilustrativa</Badge>}
        </Frame>
    );
};
