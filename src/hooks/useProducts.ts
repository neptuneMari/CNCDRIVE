import { useContext } from "react";
import { ProductsContext } from "../contexts/products/ProductsContext";

export const useProducts = () => {
    const context = useContext(ProductsContext);

    if (!context) {
        throw new Error("useProducts precisa estar dentro de <ProductsProvider>.");
    }

    return context;
};
