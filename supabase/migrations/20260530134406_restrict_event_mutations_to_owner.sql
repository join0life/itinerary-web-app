drop policy if exists "Project participants can update events" on public.event;
drop policy if exists "Project participants can delete events" on public.event;

create policy "Event owners can update their events"
on public.event
for update
to authenticated
using (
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
)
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

create policy "Event owners can delete their events"
on public.event
for delete
to authenticated
using (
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
);;
