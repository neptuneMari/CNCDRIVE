// Tokens de design: cores, medidas e sombras usadas no site inteiro.
// Importar daqui evita "números mágicos" espalhados pelos componentes.

export const theme = {
    // Paleta tirada da logo: círculo vermelho, letras amarelo-dourado
    // com contorno branco e anel prateado.
    colors: {
        primary: "#d71920",
        primaryDark: "#b0141a",
        primarySoft: "#fff1f1",
        accent: "#ffc20e",
        accentDark: "#e5a800",
        accentSoft: "#fff6d6",
        silver: "#c9ccd1",
        dark: "#121317",
        darkSoft: "#1d1f25",
        text: "#1d1f25",
        textMuted: "#5f6670",
        border: "#e6e8ec",
        surface: "#f5f6f8",
        white: "#ffffff",
        success: "#1f9d55",
        whatsapp: "#25d366",
    },
    fonts: {
        body: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
        // Fonte condensada e forte nos títulos: visual industrial, como placas de máquina.
        display: `"Barlow Semi Condensed", Inter, "Segoe UI", sans-serif`,
    },
    radius: {
        sm: "4px",
        md: "8px",
        lg: "14px",
        pill: "999px",
    },
    shadow: {
        sm: "0 4px 14px rgb(16 24 40 / 6%)",
        md: "0 14px 34px rgb(16 24 40 / 10%)",
        glow: "none",
    },
    // Cores chapadas (sem degradê): o visual fica mais sóbrio e menos "gerado".
    gradients: {
        gold: "#ffc20e",
        red: "#d71920",
        steel: "#d5d8dd",
    },
    // Faixa diagonal amarelo/grafite, estilo "zona de segurança" industrial.
    hazardStripe:
        "repeating-linear-gradient(-45deg, #ffc20e 0 14px, #121317 14px 28px)",
    breakpoints: {
        mobile: "480px",
        tablet: "768px",
        desktop: "1024px",
    },
    container: "1240px",
    headerHeight: "76px",
} as const;

export const media = {
    mobile: `@media (max-width: ${theme.breakpoints.mobile})`,
    tablet: `@media (max-width: ${theme.breakpoints.tablet})`,
    desktop: `@media (max-width: ${theme.breakpoints.desktop})`,
} as const;
