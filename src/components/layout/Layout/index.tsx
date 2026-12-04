import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";

import { CartDrawer } from "../../cart/CartDrawer";
import { BenefitBar } from "../BenefitBar";
import { Footer } from "../Footer";
import { Header } from "../Header";
import { WhatsAppFloat } from "../WhatsAppFloat";

// Estrutura comum a todas as páginas. O <Outlet /> é onde
// o React Router encaixa a página da rota atual.
export const Layout = () => {
    const { pathname } = useLocation();

    // Ao trocar de página, volta para o topo (o navegador não faz isso sozinho em SPAs).
    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, [pathname]);

    return (
        <>
            <Header />
            <main id="conteudo">
                <Outlet />
            </main>
            <BenefitBar />
            <Footer />
            <CartDrawer />
            <WhatsAppFloat />
        </>
    );
};
