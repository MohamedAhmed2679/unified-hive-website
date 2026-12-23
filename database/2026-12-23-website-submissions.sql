-- Applied 2026-12-23 with Mohamed's approval (Supabase project "UnifiedHive", njwkyizelosrvggskawl).
-- Part A closes a permission hole. Part B gives website enquiries their own table.

-- Part A: nobody can give themselves a higher role. Admins and server-side code still can.
create function public.profiles_role_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null
     and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin') then
    if tg_op = 'INSERT' then
      new.role := 'student';
    elsif new.role is distinct from old.role then
      raise exception 'Only an admin can change a role' using errcode = '42501';
    end if;
  end if;
  return new;
end $$;
revoke execute on function public.profiles_role_guard() from public, anon, authenticated;
create trigger profiles_role_guard before insert or update on public.profiles
  for each row execute function public.profiles_role_guard();
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Part B: one inbox for everything visitors send. The website can add rows but never read them.
create table public.website_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('contact','pricing','chat','newsletter')),
  ref text check (char_length(ref) <= 40),
  name text check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 254 and position('@' in email) > 1),
  phone text check (char_length(phone) <= 40),
  company text check (char_length(company) <= 160),
  message text check (char_length(message) <= 6000),
  details jsonb not null default '{}'::jsonb check (pg_column_size(details) <= 8192),
  page text check (char_length(page) <= 200),
  status text not null default 'new' check (status in ('new','in_progress','done','spam')),
  notes text
);
create index website_submissions_status_idx on public.website_submissions (status, created_at desc);
alter table public.website_submissions enable row level security;
revoke all on public.website_submissions from anon, authenticated;
grant insert (kind, ref, name, email, phone, company, message, details, page) on public.website_submissions to anon;
create policy website_insert_only on public.website_submissions for insert to anon with check (status = 'new' and notes is null);
