import { Suspense, useState } from "react";
import type { FormEvent } from "react";
import { Link, Outlet } from "react-router";
import { AlertCircle, BellRing, ExternalLink, LogIn, LogOut } from "lucide-react";

import { Button } from "../../../components/ui/Button";
import { COMPANY } from "../../../config/company";
import { AuthProvider } from "../../../contexts/auth/AuthProvider";
import { useAuth } from "../../../hooks/useAuth";
import { isSupabaseConfigured } from "../../../lib/supabase";
import { publicAsset } from "../../../utils/publicAsset";
import { Alert, AuthCard, CenterScreen, Field, Input, Main, Shell, TopBar, TopBarActions, TopBarInner } from "../styles";


const NoIndex = () => (
    <>
        <title>{`Painel | ${COMPANY.name}`}</title>
        <meta name="robots" content="noindex, nofollow" />
    </>
);

const Logo = () => <img src={publicAsset("logo-cncdrive.webp")} alt="" width={72} height={72} />;

const NotConfigured = () => (
    <CenterScreen>
        <AuthCard>
            <Logo />
            <h1>Painel ainda não ativado</h1>
            <p>
                Falta conectar o banco de dados. Preencha o arquivo <code>.env.local</code> com os dados do
                Supabase (veja <code>.env.example</code>) e reinicie o site.
            </p>
            <Button as={Link} to="/" $variant="outline" $fullWidth>
                Voltar ao site
            </Button>
        </AuthCard>
    </CenterScreen>
);

const LoginForm = () => {
    const { signIn } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await signIn(email.trim(), password);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Não foi possível entrar.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <CenterScreen>
            <AuthCard>
                <Logo />
                <h1>Painel CNCDRIVE</h1>
                <p>Entre para cadastrar e editar os produtos da loja.</p>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <Alert $tone="error" role="alert">
                            <AlertCircle size={18} aria-hidden="true" />
                            {error}
                        </Alert>
                    )}
                    <Field>
                        <span>E-mail</span>
                        <Input
                            type="email"
                            autoComplete="username"
                            required
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </Field>
                    <Field>
                        <span>Senha</span>
                        <Input
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </Field>
                    <Button type="submit" $size="lg" $fullWidth disabled={submitting}>
                        <LogIn size={18} aria-hidden="true" />
                        {submitting ? "Entrando…" : "Entrar"}
                    </Button>
                </form>
            </AuthCard>
        </CenterScreen>
    );
};

const AdminGate = () => {
    const { user, isAdmin, loading, signOut } = useAuth();

    if (loading) {
        return (
            <CenterScreen>
                <p role="status" style={{ color: "#fff" }}>
                    Carregando…
                </p>
            </CenterScreen>
        );
    }

    if (!user) {
        return <LoginForm />;
    }

    if (!isAdmin) {
        return (
            <CenterScreen>
                <AuthCard>
                    <Logo />
                    <h1>Sem permissão</h1>
                    <p>
                        O usuário <strong>{user.email}</strong> entrou, mas ainda não foi liberado como
                        administrador. Peça para liberar o acesso no Supabase.
                    </p>
                    <Button type="button" $variant="outline" $fullWidth onClick={signOut}>
                        <LogOut size={18} aria-hidden="true" />
                        Sair
                    </Button>
                </AuthCard>
            </CenterScreen>
        );
    }

    return (
        <Shell>
            <TopBar>
                <TopBarInner>
                    <Link to="/admin">
                        <img src={publicAsset("logo-cncdrive.webp")} alt="" width={38} height={38} />
                        <span>
                            <strong>
                                {COMPANY.name.slice(0, 3)}
                                <em>{COMPANY.name.slice(3)}</em>
                            </strong>
                            <small>Painel</small>
                        </span>
                    </Link>
                    <TopBarActions>
                        <span>{user.email}</span>
                        <Link to="/admin/avisos">
                            <BellRing size={16} aria-hidden="true" />
                            Avisos
                        </Link>
                        <a href="/" target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} aria-hidden="true" />
                            Ver site
                        </a>
                        <button type="button" onClick={signOut}>
                            <LogOut size={16} aria-hidden="true" />
                            Sair
                        </button>
                    </TopBarActions>
                </TopBarInner>
            </TopBar>
            <Main>
                <Suspense fallback={<p>Carregando…</p>}>
                    <Outlet />
                </Suspense>
            </Main>
        </Shell>
    );
};

export const AdminLayout = () => (
    <>
        <NoIndex />
        {isSupabaseConfigured ? (
            <AuthProvider>
                <AdminGate />
            </AuthProvider>
        ) : (
            <NotConfigured />
        )}
    </>
);
