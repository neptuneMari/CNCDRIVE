import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { PartFinder } from "../../components/shared/PartFinder";
import { PartFinderContext } from "./PartFinderContext";

export const PartFinderProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const openFinder = useCallback(() => setIsOpen(true), []);
    const value = useMemo(() => ({ openFinder }), [openFinder]);

    return (
        <PartFinderContext.Provider value={value}>
            {children}
            {isOpen && <PartFinder onClose={() => setIsOpen(false)} />}
        </PartFinderContext.Provider>
    );
};
