-- Prime Selec Auto - dados das contas dos clientes
-- Execute UMA vez no SQL Editor, DEPOIS do banco_de_dados.sql.
-- A senha NÃO é copiada: ela continua protegida no Supabase Auth.
begin;

create table public.clientes (
  id            uuid primary key references auth.users (id) on delete cascade,
  nome          text,
  email         text,
  telefone      text,
  cadastrado_em timestamptz not null default now()
);

-- SEGURANÇA: cada cliente logado só pode ler o próprio registro
alter table public.clientes enable row level security;
revoke all on public.clientes from anon, authenticated;
grant select on public.clientes to authenticated;
grant select, insert, update, delete on public.clientes to service_role;
create policy "ver o proprio cadastro" on public.clientes
  for select to authenticated using ((select auth.uid()) = id);

-- Copia os dados sempre que uma conta é criada ou alterada
create function public.salvar_cliente() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.clientes (id, nome, email, telefone, cadastrado_em)
  values (new.id, new.raw_user_meta_data ->> 'nome', new.email,
          new.raw_user_meta_data ->> 'telefone', coalesce(new.created_at, now()))
  on conflict (id) do update
    set nome = excluded.nome, email = excluded.email, telefone = excluded.telefone;
  return new;
end;
$$;
revoke execute on function public.salvar_cliente() from public, anon, authenticated;

create trigger ao_salvar_conta
after insert or update of email, raw_user_meta_data on auth.users
for each row execute function public.salvar_cliente();

-- Inclui quem já tinha se cadastrado no Supabase
insert into public.clientes (id, nome, email, telefone, cadastrado_em)
select id, raw_user_meta_data ->> 'nome', email,
       raw_user_meta_data ->> 'telefone', coalesce(created_at, now())
from auth.users
on conflict (id) do nothing;

commit;
