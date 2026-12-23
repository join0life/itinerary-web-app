-- Make the project RPCs match the bigint project id and keep the password-gated
-- membership as the database-side authorization signal.
create or replace function public.create_project(
  p_name text,
  p_description text,
  p_password text
)
returns public.project
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  new_project public.project;
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  insert into public.project (
    name,
    description,
    password_hash,
    owner_id
  )
  values (
    p_name,
    p_description,
    crypt(p_password, gen_salt('bf')),
    current_user_id
  )
  returning * into new_project;

  insert into public.project_members (project_id, user_id)
  values (new_project.id, current_user_id)
  on conflict do nothing;

  return new_project;
end;
$$;

drop function if exists public.join_project(uuid, text);

create or replace function public.join_project(
  p_project_id bigint,
  p_password text
)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  stored_hash text;
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  select password_hash
  into stored_hash
  from public.project
  where id = p_project_id;

  if stored_hash is null or crypt(p_password, stored_hash) <> stored_hash then
    raise exception 'Invalid password';
  end if;

  insert into public.project_members (project_id, user_id)
  values (p_project_id, current_user_id)
  on conflict do nothing;
end;
$$;

revoke execute on function public.create_project(text, text, text) from public, anon;
revoke execute on function public.join_project(bigint, text) from public, anon;
grant execute on function public.create_project(text, text, text) to authenticated;
grant execute on function public.join_project(bigint, text) to authenticated;

-- The project list remains visible so users can choose a project and open the
-- password modal, but password_hash should not be readable through the Data API.
revoke select (password_hash) on table public.project from anon, authenticated;

-- Owners should be able to inspect memberships for their projects; members can
-- still only see their own membership row for projects they joined by password.
drop policy if exists "Users can read their memberships" on public.project_members;
create policy "Users can read project memberships they can access"
on public.project_members
for select
to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1
    from public.project p
    where p.id = project_members.project_id
      and p.owner_id = (select auth.uid())
  )
);

-- Event/todo access is granted only after password-gated membership exists,
-- with project owners also allowed for projects they created.
drop policy if exists "Project members can create events" on public.event;
drop policy if exists "Project members can read events" on public.event;
drop policy if exists "Project members can update events" on public.event;
drop policy if exists "Project members can delete events" on public.event;

create policy "Project participants can read events"
on public.event
for select
to authenticated
using (
  exists (
    select 1
    from public.project p
    where p.id = event.project_id
      and (
        p.owner_id = (select auth.uid())
        or exists (
          select 1
          from public.project_members pm
          where pm.project_id = event.project_id
            and pm.user_id = (select auth.uid())
        )
      )
  )
);

create policy "Project participants can create events"
on public.event
for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and exists (
    select 1
    from public.project p
    where p.id = event.project_id
      and (
        p.owner_id = (select auth.uid())
        or exists (
          select 1
          from public.project_members pm
          where pm.project_id = event.project_id
            and pm.user_id = (select auth.uid())
        )
      )
  )
);

create policy "Project participants can update events"
on public.event
for update
to authenticated
using (
  exists (
    select 1
    from public.project p
    where p.id = event.project_id
      and (
        p.owner_id = (select auth.uid())
        or exists (
          select 1
          from public.project_members pm
          where pm.project_id = event.project_id
            and pm.user_id = (select auth.uid())
        )
      )
  )
)
with check (
  exists (
    select 1
    from public.project p
    where p.id = event.project_id
      and (
        p.owner_id = (select auth.uid())
        or exists (
          select 1
          from public.project_members pm
          where pm.project_id = event.project_id
            and pm.user_id = (select auth.uid())
        )
      )
  )
);

create policy "Project participants can delete events"
on public.event
for delete
to authenticated
using (
  exists (
    select 1
    from public.project p
    where p.id = event.project_id
      and (
        p.owner_id = (select auth.uid())
        or exists (
          select 1
          from public.project_members pm
          where pm.project_id = event.project_id
            and pm.user_id = (select auth.uid())
        )
      )
  )
);;
