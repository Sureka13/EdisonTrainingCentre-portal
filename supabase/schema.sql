create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid references auth.users(id) on delete cascade,
  full_name text not null,
  username text unique,
  role text not null check (role in ('student', 'teacher', 'admin')),
  level text,
  avatar text,
  status text not null default 'active',
  created_at timestamptz default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  level text not null,
  teacher_id uuid references public.profiles(id),
  schedule text,
  courses jsonb not null default '[]'::jsonb,
  status text not null default 'active',
  created_at timestamptz default now()
);

create table if not exists public.class_students (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique(class_id, student_id)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  teacher_id uuid references public.profiles(id),
  created_at timestamptz default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes(id) on delete cascade,
  title text not null,
  description text,
  instructions text,
  lesson_date date,
  created_at timestamptz default now()
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes(id) on delete cascade,
  title text not null,
  category text,
  file_url text,
  created_at timestamptz default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes(id) on delete cascade,
  title text not null,
  video_url text,
  duration text,
  created_at timestamptz default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes(id) on delete cascade,
  title text not null,
  message text not null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_students enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.notes enable row level security;
alter table public.videos enable row level security;
alter table public.announcements enable row level security;

create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where auth_user_id = auth.uid()
      and role in ('teacher', 'admin')
      and status = 'active'
  );
$$;

drop policy if exists "profiles_select_own_or_teacher" on public.profiles;
create policy "profiles_select_own_or_teacher"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = auth_user_id or public.is_teacher());

drop policy if exists "profiles_teacher_update" on public.profiles;
create policy "profiles_teacher_update"
on public.profiles
for update
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "profiles_teacher_delete" on public.profiles;
create policy "profiles_teacher_delete"
on public.profiles
for delete
to authenticated
using (public.is_teacher());

drop policy if exists "classes_authenticated_select" on public.classes;
create policy "classes_authenticated_select"
on public.classes
for select
to authenticated
using (true);

drop policy if exists "classes_teacher_write" on public.classes;
create policy "classes_teacher_write"
on public.classes
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "class_students_authenticated_select" on public.class_students;
create policy "class_students_authenticated_select"
on public.class_students
for select
to authenticated
using (true);

drop policy if exists "class_students_teacher_write" on public.class_students;
create policy "class_students_teacher_write"
on public.class_students
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "courses_authenticated_select" on public.courses;
create policy "courses_authenticated_select"
on public.courses
for select
to authenticated
using (true);

drop policy if exists "lessons_authenticated_select" on public.lessons;
create policy "lessons_authenticated_select"
on public.lessons
for select
to authenticated
using (true);

drop policy if exists "notes_authenticated_select" on public.notes;
create policy "notes_authenticated_select"
on public.notes
for select
to authenticated
using (true);

drop policy if exists "videos_authenticated_select" on public.videos;
create policy "videos_authenticated_select"
on public.videos
for select
to authenticated
using (true);

drop policy if exists "announcements_authenticated_select" on public.announcements;
create policy "announcements_authenticated_select"
on public.announcements
for select
to authenticated
using (true);

drop policy if exists "teacher_write_courses" on public.courses;
create policy "teacher_write_courses"
on public.courses
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "teacher_write_lessons" on public.lessons;
create policy "teacher_write_lessons"
on public.lessons
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "teacher_write_notes" on public.notes;
create policy "teacher_write_notes"
on public.notes
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "teacher_write_videos" on public.videos;
create policy "teacher_write_videos"
on public.videos
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "teacher_write_announcements" on public.announcements;
create policy "teacher_write_announcements"
on public.announcements
for all
to authenticated
using (public.is_teacher())
with check (public.is_teacher());
