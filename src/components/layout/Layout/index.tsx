import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";

import { CartDrawer } from "../../cart/CartDrawer";
import { BenefitBar } from "../BenefitBar";
import { Footer } from "../Footer";
import { Header } from "../Header";
import { WhatsAppFloat } from "../WhatsAppFloat";



export const Layout = () => {
    const { pathname } = useLocation();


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
