-- One Thing Now: steps and display preferences, private to each signed-in person.
-- Applied by Amplify on every deploy (and by the local stack on start).

create table public.otn_steps (
  id           uuid primary key default gen_random_uuid(),
  owner_id     text not null default auth.uid(),
  title        text not null check (char_length(title) between 1 and 500),
  status       text not null default 'later' check (status in ('later', 'done', 'skipped')),
  position     integer not null default 0,
  minutes      integer check (minutes is null or (minutes between 1 and 600)),
  created_at   timestamptz not null default now(),
  completed_at timestamptz
);

create index otn_steps_owner_idx on public.otn_steps (owner_id, position);

alter table public.otn_steps enable row level security;

create policy "otn_steps_select_own" on public.otn_steps for select
  to authenticated using ((select auth.uid()) = owner_id);
create policy "otn_steps_insert_own" on public.otn_steps for insert
  to authenticated with check ((select auth.uid()) = owner_id);
create policy "otn_steps_update_own" on public.otn_steps for update
  to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy "otn_steps_delete_own" on public.otn_steps for delete
  to authenticated using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on public.otn_steps to authenticated;

create table public.otn_prefs (
  owner_id   text primary key default auth.uid(),
  prefs      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.otn_prefs enable row level security;

create policy "otn_prefs_select_own" on public.otn_prefs for select
  to authenticated using ((select auth.uid()) = owner_id);
create policy "otn_prefs_insert_own" on public.otn_prefs for insert
  to authenticated with check ((select auth.uid()) = owner_id);
create policy "otn_prefs_update_own" on public.otn_prefs for update
  to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy "otn_prefs_delete_own" on public.otn_prefs for delete
  to authenticated using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on public.otn_prefs to authenticated;
