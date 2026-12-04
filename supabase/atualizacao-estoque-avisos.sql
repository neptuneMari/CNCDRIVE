-- =====================================================================
-- CNCDRIVE: estoque + "Me avise quando chegar"
-- Rode UMA vez no Supabase: SQL Editor → New query → cole tudo → Run.
-- Pode rodar de novo sem problema (não apaga nada).
-- =====================================================================

-- 1) Quantidade em estoque de cada produto.
--    Vazio (null) = não controlado. 0 = esgotado. 1 = última unidade.
alter table public.products
    add column if not exists stock integer check (stock is null or stock >= 0);

-- 2) Pedidos de aviso: o cliente deixa nome e WhatsApp numa peça esgotada.
create table if not exists public.stock_alerts (
    id             bigint generated always as identity primary key,
    product_id     bigint references public.products (id) on delete cascade,
    product_name   text not null,
    product_code   text not null default '',
    customer_name  text not null check (char_length(customer_name) between 2 and 80),
    phone          text not null check (phone ~ '^[0-9]{10,13}$'),
    contacted      boolean not null default false,
    created_at     timestamptz not null default now()
);

alter table public.stock_alerts enable row level security;

-- Qualquer visitante pode CRIAR um aviso (mas não pode ler os dos outros).
drop policy if exists "Visitantes pedem aviso" on public.stock_alerts;
create policy "Visitantes pedem aviso"
    on public.stock_alerts for insert
    to anon, authenticated
    with check (contacted = false);

-- Só administradores veem, marcam como avisado e apagam.
drop policy if exists "Admins veem avisos" on public.stock_alerts;
create policy "Admins veem avisos"
    on public.stock_alerts for select
    to authenticated
    using (public.is_admin());

drop policy if exists "Admins atualizam avisos" on public.stock_alerts;
create policy "Admins atualizam avisos"
    on public.stock_alerts for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

drop policy if exists "Admins apagam avisos" on public.stock_alerts;
create policy "Admins apagam avisos"
    on public.stock_alerts for delete
    to authenticated
    using (public.is_admin());

-- Avisa o site que o banco mudou (evita erro de "schema cache").
notify pgrst, 'reload schema';
