import { useContext } from "react";

import { PartFinderContext } from "../contexts/partFinder/PartFinderContext";

// Abre o "Ache sua peça em 3 passos" de qualquer lugar do site.
export const usePartFinder = () => {
    const context = useContext(PartFinderContext);
    if (!context) {
        throw new Error("usePartFinder precisa estar dentro do PartFinderProvider.");
    }
    return context;
};
