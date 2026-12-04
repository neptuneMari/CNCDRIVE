-- =====================================================================
-- CNCDRIVE - atualização: mais opções de "Estado da peça" e "Fora de linha"
-- Rode UMA vez no Supabase: SQL Editor > New query > cole tudo > Run.
-- Pode rodar de novo sem problema (não apaga nenhum produto).
-- =====================================================================

-- 1) Estado da peça: além de novo, seminovo e reparado, agora "usado" e "teste".
alter table public.products drop constraint if exists products_condition_check;
alter table public.products
    add constraint products_condition_check
    check (condition is null or condition in ('novo', 'seminovo', 'usado', 'reparado', 'teste'));

-- 2) Peça de linha descontinuada pelo fabricante (mostra o selo "Fora de linha").
alter table public.products
    add column if not exists discontinued boolean not null default false;

-- Avisa a API do Supabase que a tabela mudou.
notify pgrst, 'reload schema';
