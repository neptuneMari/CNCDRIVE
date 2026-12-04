import { useMemo, useSyncExternalStore } from "react";

// Lembra os últimos produtos que a pessoa abriu (só no navegador dela).
const KEY = "cncdrive:vistos";
const EVENT = "cncdrive:vistos";
const MAX = 12;

const readRaw = () => {
    try {
        return localStorage.getItem(KEY) ?? "[]";
    } catch {
        return "[]";
    }
};

const parse = (raw: string): string[] => {
    try {
        const value: unknown = JSON.parse(raw);
        return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
    } catch {
        return [];
    }
};

export const recordView = (slug: string) => {
    try {
        const list = [slug, ...parse(readRaw()).filter((item) => item !== slug)].slice(0, MAX);
        localStorage.setItem(KEY, JSON.stringify(list));
        window.dispatchEvent(new Event(EVENT));
    } catch {
        // Navegador sem localStorage (modo privado antigo): só não lembra.
    }
};

const subscribe = (callback: () => void) => {
    window.addEventListener(EVENT, callback);
    window.addEventListener("storage", callback);
    return () => {
        window.removeEventListener(EVENT, callback);
        window.removeEventListener("storage", callback);
    };
};

export const useRecentlyViewed = (): string[] => {
    const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
    return useMemo(() => parse(raw), [raw]);
};
