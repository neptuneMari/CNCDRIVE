import { useContext } from "react";

import { PartFinderContext } from "../contexts/partFinder/PartFinderContext";


export const usePartFinder = () => {
    const context = useContext(PartFinderContext);
    if (!context) {
        throw new Error("usePartFinder precisa estar dentro do PartFinderProvider.");
    }
    return context;
};
