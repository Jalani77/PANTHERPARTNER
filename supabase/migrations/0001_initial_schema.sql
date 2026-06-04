create extension if not exists "pgcrypto";

create type public.subscription_tier as enum ('free', 'pro', 'premium');
create type public.assignment_status as enum ('pending', 'submitted', 'graded');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  subscription_tier public.subscription_tier not null default 'free',
  stripe_customer_id text unique,
  current_cumulative_gpa numeric(3, 2) not null default 0.00,
  total_credits_earned numeric(6, 2) not null default 0.00,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.terms (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  term_name text not null,
  start_date date not null,
  end_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint terms_valid_date_range check (end_date >= start_date)
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  term_id uuid not null references public.terms(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  course_code text not null,
  course_name text not null,
  credit_hours numeric(4, 2) not null,
  grading_scale_json jsonb not null default jsonb_build_object(
    'A', 93,
    'A-', 90,
    'B+', 87,
    'B', 83,
    'B-', 80,
    'C+', 77,
    'C', 73,
    'C-', 70,
    'D+', 67,
    'D', 63,
    'D-', 60,
    'F', 0
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint courses_credit_hours_positive check (credit_hours > 0)
);

create table public.grading_categories (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  category_name text not null,
  weight_percentage numeric(5, 2) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint grading_categories_weight_range check (
    weight_percentage >= 0 and weight_percentage <= 100
  )
);

create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.grading_categories(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  due_date timestamptz,
  status public.assignment_status not null default 'pending',
  points_possible numeric(8, 2) not null default 0,
  points_earned numeric(8, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assignments_points_possible_nonnegative check (points_possible >= 0),
  constraint assignments_points_earned_nonnegative check (
    points_earned is null or points_earned >= 0
  ),
  constraint assignments_points_earned_lte_possible check (
    points_earned is null or points_possible = 0 or points_earned <= points_possible
  )
);

create index terms_user_id_idx on public.terms(user_id);
create index courses_user_id_idx on public.courses(user_id);
create index courses_term_id_idx on public.courses(term_id);
create index grading_categories_course_id_idx on public.grading_categories(course_id);
create index assignments_user_id_idx on public.assignments(user_id);
create index assignments_course_id_idx on public.assignments(course_id);
create index assignments_category_id_idx on public.assignments(category_id);
create index assignments_due_date_idx on public.assignments(due_date);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger users_set_updated_at
before update on public.users
for each row execute function public.set_updated_at();

create trigger terms_set_updated_at
before update on public.terms
for each row execute function public.set_updated_at();

create trigger courses_set_updated_at
before update on public.courses
for each row execute function public.set_updated_at();

create trigger grading_categories_set_updated_at
before update on public.grading_categories
for each row execute function public.set_updated_at();

create trigger assignments_set_updated_at
before update on public.assignments
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.users enable row level security;
alter table public.terms enable row level security;
alter table public.courses enable row level security;
alter table public.grading_categories enable row level security;
alter table public.assignments enable row level security;

create policy "Users can view own profile"
on public.users
for select
using (id = auth.uid());

create policy "Users can update own profile"
on public.users
for update
using (id = auth.uid())
with check (id = auth.uid());

create policy "Users can view own terms"
on public.terms
for select
using (user_id = auth.uid());

create policy "Users can create own terms"
on public.terms
for insert
with check (user_id = auth.uid());

create policy "Users can update own terms"
on public.terms
for update
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users can delete own terms"
on public.terms
for delete
using (user_id = auth.uid());

create policy "Users can view own courses"
on public.courses
for select
using (user_id = auth.uid());

create policy "Users can create own courses"
on public.courses
for insert
with check (
  user_id = auth.uid()
  and exists (
    select 1
    from public.terms
    where terms.id = courses.term_id
      and terms.user_id = auth.uid()
  )
);

create policy "Users can update own courses"
on public.courses
for update
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (
    select 1
    from public.terms
    where terms.id = courses.term_id
      and terms.user_id = auth.uid()
  )
);

create policy "Users can delete own courses"
on public.courses
for delete
using (user_id = auth.uid());

create policy "Users can view own grading categories"
on public.grading_categories
for select
using (
  exists (
    select 1
    from public.courses
    where courses.id = grading_categories.course_id
      and courses.user_id = auth.uid()
  )
);

create policy "Users can create own grading categories"
on public.grading_categories
for insert
with check (
  exists (
    select 1
    from public.courses
    where courses.id = grading_categories.course_id
      and courses.user_id = auth.uid()
  )
);

create policy "Users can update own grading categories"
on public.grading_categories
for update
using (
  exists (
    select 1
    from public.courses
    where courses.id = grading_categories.course_id
      and courses.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.courses
    where courses.id = grading_categories.course_id
      and courses.user_id = auth.uid()
  )
);

create policy "Users can delete own grading categories"
on public.grading_categories
for delete
using (
  exists (
    select 1
    from public.courses
    where courses.id = grading_categories.course_id
      and courses.user_id = auth.uid()
  )
);

create policy "Users can view own assignments"
on public.assignments
for select
using (user_id = auth.uid());

create policy "Users can create own assignments"
on public.assignments
for insert
with check (
  user_id = auth.uid()
  and exists (
    select 1
    from public.courses
    where courses.id = assignments.course_id
      and courses.user_id = auth.uid()
  )
  and exists (
    select 1
    from public.grading_categories
    where grading_categories.id = assignments.category_id
      and grading_categories.course_id = assignments.course_id
  )
);

create policy "Users can update own assignments"
on public.assignments
for update
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (
    select 1
    from public.courses
    where courses.id = assignments.course_id
      and courses.user_id = auth.uid()
  )
  and exists (
    select 1
    from public.grading_categories
    where grading_categories.id = assignments.category_id
      and grading_categories.course_id = assignments.course_id
  )
);

create policy "Users can delete own assignments"
on public.assignments
for delete
using (user_id = auth.uid());

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'syllabi',
  'syllabi',
  false,
  10485760,
  array['application/pdf']
)
on conflict (id) do nothing;

create policy "Users can upload own syllabi"
on storage.objects
for insert
with check (
  bucket_id = 'syllabi'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can view own syllabi"
on storage.objects
for select
using (
  bucket_id = 'syllabi'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can delete own syllabi"
on storage.objects
for delete
using (
  bucket_id = 'syllabi'
  and auth.uid()::text = (storage.foldername(name))[1]
);
