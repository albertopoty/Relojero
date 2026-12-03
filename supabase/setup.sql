-- El Relojero: tabla de partidas en la nube y borrado de cuenta.
-- Pégalo en Supabase > SQL Editor > New query y pulsa Run (solo una vez).

create table if not exists public.partidas (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.partidas enable row level security;

-- cada jugador solo puede ver y cambiar su propia partida
drop policy if exists "partida propia" on public.partidas;
create policy "partida propia" on public.partidas
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- borrar la cuenta desde el juego (lo exige Google Play). Borra el usuario y, en cascada, su partida.
create or replace function public.borrar_cuenta()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'sin sesión';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.borrar_cuenta() from public, anon;
grant execute on function public.borrar_cuenta() to authenticated;
