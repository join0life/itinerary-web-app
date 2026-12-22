-- 프로젝트 참여자(owner 또는 멤버)라면 팀원이 만든 일정도 수정·삭제할 수 있도록 한다.
-- (20260530134406_restrict_event_mutations_to_owner 에서 작성자 본인으로 제한했던 정책을 되돌림)
--
-- 대신 일정의 작성자(user_id)와 소속 프로젝트(project_id)는 수정으로 바꿀 수 없게
-- 트리거로 고정한다. RLS의 WITH CHECK 로는 OLD/NEW 값을 비교할 수 없기 때문.

-- 1. 참여 여부 판별 함수 ---------------------------------------------------------
-- security definer 로 project_members 의 RLS를 우회해 판단하므로,
-- 결과는 "호출한 사용자 본인"의 참여 여부로만 한정한다.
create or replace function public.is_project_participant(p_project_id bigint)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.project p
    where p.id = p_project_id
      and (
        p.owner_id = (select auth.uid())
        or exists (
          select 1
          from public.project_members pm
          where pm.project_id = p_project_id
            and pm.user_id = (select auth.uid())
        )
      )
  );
$$;

revoke execute on function public.is_project_participant(bigint) from public, anon;
grant execute on function public.is_project_participant(bigint) to authenticated;

-- 2. event 정책 재정의 -----------------------------------------------------------
drop policy if exists "Project participants can read events" on public.event;
drop policy if exists "Project participants can create events" on public.event;
drop policy if exists "Event owners can update their events" on public.event;
drop policy if exists "Event owners can delete their events" on public.event;

create policy "Project participants can read events"
on public.event
for select
to authenticated
using ((select public.is_project_participant(project_id)));

-- 생성은 여전히 본인 명의로만 가능
create policy "Project participants can create events"
on public.event
for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and (select public.is_project_participant(project_id))
);

create policy "Project participants can update events"
on public.event
for update
to authenticated
using ((select public.is_project_participant(project_id)))
with check ((select public.is_project_participant(project_id)));

create policy "Project participants can delete events"
on public.event
for delete
to authenticated
using ((select public.is_project_participant(project_id)));

-- 3. 작성자·프로젝트 변경 방지 트리거 ----------------------------------------------
create or replace function public.prevent_event_owner_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.user_id is distinct from old.user_id then
    raise exception 'event.user_id cannot be changed'
      using errcode = '42501';
  end if;

  if new.project_id is distinct from old.project_id then
    raise exception 'event.project_id cannot be changed'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

drop trigger if exists prevent_event_owner_change on public.event;
create trigger prevent_event_owner_change
before update on public.event
for each row
execute function public.prevent_event_owner_change();

-- 4. 인덱스 ----------------------------------------------------------------------
-- 일정 목록 조회(project_id 필터)와 RLS 판별에 사용
create index if not exists event_project_id_idx on public.event (project_id);
