import type { ReactNode } from "react";

import { COMPANY } from "../../../config/company";
import { List } from "./styles";

// Ícones de marca desenhados aqui (a biblioteca de ícones não traz logos de empresas).
const icons: Record<keyof typeof COMPANY.social, { label: string; path: ReactNode }> = {
    instagram: {
        label: "Instagram",
        path: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </>
        ),
    },
    facebook: {
        label: "Facebook",
        path: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3.5h2V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />,
    },
    linkedin: {
        label: "LinkedIn",
        path: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" />
            </>
        ),
    },
};

export const SocialLinks = () => {
    const links = (Object.keys(icons) as (keyof typeof icons)[]).filter((key) => COMPANY.social[key]);

    if (links.length === 0) {
        return null;
    }

    return (
        <List aria-label="Redes sociais">
            {links.map((key) => (
                <li key={key}>
                    <a href={COMPANY.social[key]} target="_blank" rel="noopener noreferrer" aria-label={icons[key].label}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            {icons[key].path}
                        </svg>
                    </a>
                </li>
            ))}
        </List>
    );
};
