






alter table public.products drop constraint if exists products_condition_check;
alter table public.products
    add constraint products_condition_check
    check (condition is null or condition in ('novo', 'seminovo', 'usado', 'reparado', 'teste'));


alter table public.products
    add column if not exists discontinued boolean not null default false;


notify pgrst, 'reload schema';
