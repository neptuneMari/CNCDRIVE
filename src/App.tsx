import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import { Layout } from "./components/layout/Layout";
import { CartProvider } from "./contexts/cart/CartProvider";
import { PartFinderProvider } from "./contexts/partFinder/PartFinderProvider";
import { ProductsProvider } from "./contexts/products/ProductsProvider";
import { About } from "./pages/About";
import { Cart } from "./pages/Cart";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Policies } from "./pages/Policies";
import { ProductDetails } from "./pages/ProductDetails";
import { Products } from "./pages/Products";
import { Services } from "./pages/Services";
import { GlobalStyles } from "./styles/GlobalStyles";

// O painel /admin só é baixado por quem abre o painel: o site da loja fica mais leve.
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout").then((m) => ({ default: m.AdminLayout })));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts").then((m) => ({ default: m.AdminProducts })));
const AdminProductForm = lazy(() =>
    import("./pages/admin/AdminProductForm").then((m) => ({ default: m.AdminProductForm }))
);

const AdminAlerts = lazy(() => import("./pages/admin/AdminAlerts").then((m) => ({ default: m.AdminAlerts })));

const AdminLoading = () => (
    <p style={{ padding: 48, textAlign: "center", fontFamily: "Inter, sans-serif" }}>Carregando painel…</p>
);

// App só monta os "provedores" e as rotas.
// Todas as rotas filhas de <Layout> ganham Header, Footer e carrinho.
// As rotas /admin têm layout próprio (painel), sem o visual da loja.
export const App = () => (
    <ProductsProvider>
        <CartProvider>
            <BrowserRouter>
                <GlobalStyles />
                <Routes>
                    <Route
                        element={
                            <PartFinderProvider>
                                <Layout />
                            </PartFinderProvider>
                        }
                    >
                        <Route index element={<Home />} />
                        <Route path="inicio" element={<Navigate to="/" replace />} />
                        <Route path="produtos" element={<Products />} />
                        <Route path="produtos/:slug" element={<ProductDetails />} />
                        <Route path="carrinho" element={<Cart />} />
                        <Route path="servicos" element={<Services />} />
                        <Route path="sobre" element={<About />} />
                        <Route path="contato" element={<Contact />} />
                        <Route path="politicas" element={<Policies />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>

                    <Route
                        path="admin"
                        element={
                            <Suspense fallback={<AdminLoading />}>
                                <AdminLayout />
                            </Suspense>
                        }
                    >
                        <Route index element={<AdminProducts />} />
                        <Route path="produtos/novo" element={<AdminProductForm />} />
                        <Route path="produtos/:id" element={<AdminProductForm />} />
                        <Route path="avisos" element={<AdminAlerts />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </CartProvider>
    </ProductsProvider>
);
