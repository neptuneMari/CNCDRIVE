import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "@supabase/supabase-js";

import { supabase } from "../../lib/supabase";
import { AuthContext } from "./AuthContext";
import type { AuthContextValue } from "./AuthContext";

// Confere na tabela "admins" se este usuário pode mexer no catálogo.
const checkIsAdmin = async (userId: string): Promise<boolean> => {
    if (!supabase) return false;
    const { data } = await supabase.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
    return Boolean(data);
};

// Login do painel. Fica só em volta das rotas /admin, então o site público
// não carrega nada de autenticação.
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(Boolean(supabase));

    useEffect(() => {
        if (!supabase) return;

        const applyUser = async (nextUser: User | null) => {
            setUser(nextUser);
            setIsAdmin(nextUser ? await checkIsAdmin(nextUser.id) : false);
            setLoading(false);
        };

        supabase.auth.getSession().then(({ data }) => applyUser(data.session?.user ?? null));

        // Mantém o estado certo ao entrar, sair ou quando a sessão é renovada.
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
            // setTimeout evita chamar o Supabase de dentro do próprio callback dele.
            setTimeout(() => applyUser(session?.user ?? null), 0);
        });

        return () => data.subscription.unsubscribe();
    }, []);

    const signIn = useCallback(async (email: string, password: string) => {
        if (!supabase) throw new Error("Supabase não configurado.");
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            throw new Error(
                error.message === "Invalid login credentials" ? "E-mail ou senha incorretos." : error.message
            );
        }
    }, []);

    const signOut = useCallback(async () => {
        await supabase?.auth.signOut();
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({ user, isAdmin, loading, signIn, signOut }),
        [user, isAdmin, loading, signIn, signOut]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
