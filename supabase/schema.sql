-- =====================================================================
-- CNCDRIVE — banco de dados do catálogo de produtos (Supabase)
--
-- Como usar: no painel do Supabase, abra "SQL Editor", cole este arquivo
-- inteiro e clique em "Run". Pode rodar de novo sem problema: ele não
-- duplica nada que já exista.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Tabela de produtos
-- ---------------------------------------------------------------------
create table if not exists public.products (
    id                bigint generated always as identity primary key,
    slug              text not null unique,           -- vira a URL: /produtos/<slug>
    code              text not null,                  -- código da peça (plaqueta)
    name              text not null,
    brand             text not null,
    category          text not null,
    description       text not null default '',
    condition         text check (condition in ('novo', 'seminovo', 'reparado')),
    price             numeric(12, 2) check (price is null or price >= 0), -- vazio = "sob consulta"
    pix_discount      integer not null default 0 check (pix_discount between 0 and 50),
    installment_count integer not null default 1 check (installment_count between 1 and 24),
    image_url         text,
    section           text check (section in ('destaques', 'novidades')), -- vitrine da página inicial
    is_active         boolean not null default true,  -- false = escondido do site, sem apagar
    created_at        timestamptz not null default now(),
    updated_at        timestamptz not null default now()
);

create index if not exists products_brand_idx on public.products (brand);
create index if not exists products_category_idx on public.products (category);

-- Atualiza "updated_at" sozinho a cada edição.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
    before update on public.products
    for each row execute function public.set_updated_at();


-- ---------------------------------------------------------------------
-- 2. Quem pode administrar o catálogo
--    Só usuários listados aqui conseguem criar, editar ou apagar produtos.
-- ---------------------------------------------------------------------
create table if not exists public.admins (
    user_id    uuid primary key references auth.users (id) on delete cascade,
    created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
    select exists (select 1 from public.admins where user_id = auth.uid());
$$;


-- ---------------------------------------------------------------------
-- 3. Regras de segurança (Row Level Security)
--    Visitantes: só LEEM produtos ativos.
--    Administradores: leem tudo e podem criar, editar e apagar.
-- ---------------------------------------------------------------------
alter table public.products enable row level security;
alter table public.admins enable row level security;

drop policy if exists "Produtos ativos são públicos" on public.products;
create policy "Produtos ativos são públicos"
    on public.products for select
    using (is_active or public.is_admin());

drop policy if exists "Admins criam produtos" on public.products;
create policy "Admins criam produtos"
    on public.products for insert
    with check (public.is_admin());

drop policy if exists "Admins editam produtos" on public.products;
create policy "Admins editam produtos"
    on public.products for update
    using (public.is_admin())
    with check (public.is_admin());

drop policy if exists "Admins apagam produtos" on public.products;
create policy "Admins apagam produtos"
    on public.products for delete
    using (public.is_admin());

-- Cada usuário só consegue ver se ELE MESMO é admin (o painel usa isso).
drop policy if exists "Usuário vê o próprio cadastro de admin" on public.admins;
create policy "Usuário vê o próprio cadastro de admin"
    on public.admins for select
    using (user_id = auth.uid());


-- ---------------------------------------------------------------------
-- 4. Fotos dos produtos (Storage)
--    Pasta pública para exibir no site; só admins enviam ou apagam.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "Admins enviam fotos" on storage.objects;
create policy "Admins enviam fotos"
    on storage.objects for insert
    with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admins trocam fotos" on storage.objects;
create policy "Admins trocam fotos"
    on storage.objects for update
    using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admins apagam fotos" on storage.objects;
create policy "Admins apagam fotos"
    on storage.objects for delete
    using (bucket_id = 'product-images' and public.is_admin());


-- ---------------------------------------------------------------------
-- 5. Produtos que já estavam no site (só entram se ainda não existirem)
-- ---------------------------------------------------------------------
insert into public.products
    (slug, code, name, brand, category, description, condition, price, pix_discount, installment_count, section)
values
    ('servo-motor-fanuc-bis-8-3000', 'A06B-0075-B403', 'Servo Motor BIS 8/3000', 'Fanuc', 'Servomotores', 'Servomotor industrial para aplicações CNC.', null, null, 0, 1, 'novidades'),
    ('modulo-de-potencia-24v-siemens', '3RK1903-3BA02', 'Módulo de potência 24V', 'Siemens', 'Módulos eletrônicos', 'Módulo de potência para aplicações industriais.', null, 3490, 5, 2, 'novidades'),
    ('cnc-fanuc-0i-md', 'A02B-0319-B502', 'CNC 0i-MD', 'Fanuc', 'Painéis CNC', 'Comando CNC para máquinas-ferramenta.', null, null, 0, 1, 'novidades'),
    ('drive-sinamics-60a-siemens', '6SL3120-1TE26-0AC0', 'Drive Sinamics 60A', 'Siemens', 'Drives', 'Drive industrial da linha Sinamics.', null, 58900, 5, 2, 'novidades'),
    ('cnc-fanuc-0i-td', 'A02B-0319-B502', 'CNC 0i TD', 'Fanuc', 'Painéis CNC', 'Painel de comando para máquinas CNC.', null, null, 0, 1, 'destaques'),
    ('painel-operador-fanuc', 'A02B-0236-C243', 'Painel operador', 'Fanuc', 'Painéis de operador', 'Painel de operação para equipamentos industriais.', null, null, 0, 1, 'destaques'),
    ('regulador-de-filtro-festo', 'LF/LFR-D-M', 'Regulador de filtro', 'Festo', 'Pneumática', 'Componente para filtragem e regulagem pneumática.', null, 2270.5, 0, 1, 'destaques'),
    ('teclado-painel-operador-robodrill-fanuc', 'A04B-0102-C211#ENG', 'Teclado painel operador ROBODRILL', 'Fanuc', 'Painéis de operador', 'Teclado de operação para equipamentos ROBODRILL.', null, 10355, 0, 1, 'destaques')
on conflict (slug) do nothing;


-- ---------------------------------------------------------------------
-- 6. Dar acesso de administrador a uma pessoa
--    Primeiro crie o usuário em Authentication > Users > "Add user"
--    (com e-mail e senha). Depois troque o e-mail abaixo e rode só
--    este comando:
--
--    insert into public.admins (user_id)
--    select id from auth.users where email = 'email-da-pessoa@exemplo.com'
--    on conflict do nothing;
-- ---------------------------------------------------------------------

-- Estoque e "Me avise quando chegar": veja supabase/atualizacao-estoque-avisos.sql
