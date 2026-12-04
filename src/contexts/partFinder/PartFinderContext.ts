import { createContext } from "react";

export interface PartFinderContextValue {
    openFinder: () => void;
}

export const PartFinderContext = createContext<PartFinderContextValue | null>(null);
