import { useState } from "react";
import { Camera, Package } from "lucide-react";

import { manufacturers } from "../../../data/manufacturers";
import { Badge, BrandPlaceholder, Frame, Placeholder } from "./styles";

interface ProductImageProps {
    src: string;
    alt: string;
    size?: "card" | "large" | "thumb";

    brand?: string;
    code?: string;
}



export const ProductImage = ({ src, alt, size = "card", brand, code }: ProductImageProps) => {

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


            {!hasError && size !== "thumb" && <Badge>Imagem ilustrativa</Badge>}
        </Frame>
    );
};
