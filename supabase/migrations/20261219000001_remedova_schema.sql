-- =============================================================================
-- REMEDOVA Medical Services — External Supabase PostgreSQL Schema & RLS Kit
-- =============================================================================
-- NOTE: The live running workspace backend uses Firebase Firestore + Auth.
-- Apply this SQL migration in a Supabase project SQL Editor when deploying
-- REMEDOVA against an external Supabase backend.
-- =============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. Helper: Updated Timestamp Trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- 2. User Profiles & Role Registry (Zero privilege field inside profiles)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 120),
  email text not null unique check (char_length(email) between 5 and 160),
  organization text not null default '' check (char_length(organization) <= 160),
  job_title text not null default '' check (char_length(job_title) <= 120),
  phone text not null default '' check (char_length(phone) <= 40),
  country text not null default '' check (char_length(country) <= 80),
  city text not null default '' check (char_length(city) <= 80),
  photo_url text not null default '' check (char_length(photo_url) <= 500),
  preferred_lang text not null default 'en'
    check (preferred_lang in ('ar', 'en', 'de', 'fr', 'es', 'ru', 'pl', 'it', 'cs')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create or replace function public.prevent_immutable_profile_changes()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    if new.id is distinct from old.id
       or new.email is distinct from old.email
       or new.created_at is distinct from old.created_at then
      raise exception 'Immutable profile fields (id, email, created_at) cannot be modified';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_profiles_immutable on public.profiles;
create trigger trg_profiles_immutable
  before update on public.profiles
  for each row execute function public.prevent_immutable_profile_changes();

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'user')),
  granted_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

-- SECURITY DEFINER helper to avoid recursive RLS lookups
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = 'admin'
  );
$$;

-- Auto-create profile and default 'user' role on Supabase Auth sign-up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, email)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(new.email, '@', 1)),
    new.email
  )
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, 'user')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- 3. Service Requests
-- ---------------------------------------------------------------------------
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique
    check (reference_id ~ '^REM-[0-9]{8}-[A-F0-9]{6}$'),
  source text not null default 'request-page'
    check (source in ('request-page', 'quick-contact', 'consult-modal')),
  owner_id uuid references auth.users (id) on delete set null,
  full_name text not null check (char_length(full_name) between 2 and 120),
  organization text not null default '' check (char_length(organization) <= 160),
  job_title text not null default '' check (char_length(job_title) <= 120),
  email text not null default ''
    check (char_length(email) <= 160 and (email = '' or email ~ '^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$')),
  phone text not null check (char_length(phone) between 6 and 40),
  country text not null default '' check (char_length(country) <= 80),
  city text not null default '' check (char_length(city) <= 80),
  service text not null check (
    service in (
      'sports-events',
      'hotel-tourism',
      'clinic-management',
      'construction',
      'oil-gas',
      'consultation'
    )
  ),
  organization_type text not null default '' check (char_length(organization_type) <= 80),
  project_name text not null default '' check (char_length(project_name) <= 160),
  start_date text not null default '' check (char_length(start_date) <= 40),
  duration text not null default '' check (char_length(duration) <= 80),
  headcount text not null default '' check (char_length(headcount) <= 40),
  requirements text not null check (char_length(requirements) between 5 and 5000),
  preferred_contact text not null default 'Email'
    check (preferred_contact in ('Email', 'Phone', 'WhatsApp')),
  attachment_file_id text not null default '' check (char_length(attachment_file_id) <= 128),
  attachment_name text not null default '' check (char_length(attachment_name) <= 160),
  attachment_bytes integer not null default 0 check (attachment_bytes between 0 and 10485760),
  status text not null default 'new'
    check (status in ('new', 'in_review', 'contacted', 'approved', 'completed', 'archived')),
  admin_notes text not null default '' check (char_length(admin_notes) <= 2000),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_service_requests_owner on public.service_requests (owner_id, created_at desc);
create index if not exists idx_service_requests_status on public.service_requests (status, created_at desc);
create index if not exists idx_service_requests_service on public.service_requests (service, created_at desc);

drop trigger if exists trg_service_requests_updated_at on public.service_requests;
create trigger trg_service_requests_updated_at
  before update on public.service_requests
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 4. Request Attachment Metadata
-- ---------------------------------------------------------------------------
create table if not exists public.request_attachments (
  file_id text primary key check (file_id ~ '^[a-zA-Z0-9_-]{8,128}$'),
  owner_id uuid references auth.users (id) on delete set null,
  request_ref text not null default '' check (char_length(request_ref) <= 40),
  storage_path text not null unique,
  original_name text not null check (char_length(original_name) between 1 and 160),
  mime_type text not null check (
    mime_type in (
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'image/png',
      'image/jpeg'
    )
  ),
  size_bytes integer not null check (size_bytes between 1 and 10485760),
  created_at timestamptz not null default timezone('utc', now())
);

-- ---------------------------------------------------------------------------
-- 5. Bilingual CMS Content Items
-- ---------------------------------------------------------------------------
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$' and char_length(slug) between 2 and 100),
  kind text not null check (kind in ('article', 'tip', 'awareness', 'announcement')),
  category_en text not null check (char_length(category_en) between 1 and 80),
  category_ar text not null check (char_length(category_ar) between 1 and 80),
  title_en text not null check (char_length(title_en) between 2 and 200),
  title_ar text not null check (char_length(title_ar) between 2 and 200),
  excerpt_en text not null default '' check (char_length(excerpt_en) <= 600),
  excerpt_ar text not null default '' check (char_length(excerpt_ar) <= 600),
  body_en text not null default '' check (char_length(body_en) <= 8000),
  body_ar text not null default '' check (char_length(body_ar) <= 8000),
  read_time text not null default '3 min read' check (char_length(read_time) <= 40),
  status text not null default 'draft' check (status in ('draft', 'published')),
  author_id uuid not null references auth.users (id) on delete restrict,
  sort_order integer not null default 10 check (sort_order between 0 and 10000),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_content_items_updated_at on public.content_items;
create trigger trg_content_items_updated_at
  before update on public.content_items
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 6. Immutable Append-Only Activity Logs
-- ---------------------------------------------------------------------------
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_uid uuid not null references auth.users (id) on delete restrict,
  actor_email text not null check (char_length(actor_email) between 5 and 160),
  action text not null check (
    action in (
      'request_status_updated',
      'request_deleted',
      'content_created',
      'content_updated',
      'content_deleted',
      'admin_granted',
      'admin_revoked',
      'file_deleted',
      'content_seeded'
    )
  ),
  entity_type text not null check (entity_type in ('service_request', 'content_item', 'admin', 'file', 'system')),
  entity_id text not null check (char_length(entity_id) between 1 and 128),
  summary text not null check (char_length(summary) between 2 and 400),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_activity_logs_created on public.activity_logs (created_at desc);

-- ---------------------------------------------------------------------------
-- 7. Row Level Security (RLS) Policies
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.service_requests enable row level security;
alter table public.request_attachments enable row level security;
alter table public.content_items enable row level security;
alter table public.activity_logs enable row level security;

-- profiles
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own_or_admin"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

create policy "profiles_delete_admin"
  on public.profiles for delete
  using (public.is_admin());

-- user_roles
create policy "user_roles_select_own_or_admin"
  on public.user_roles for select
  using (auth.uid() = user_id or public.is_admin());

create policy "user_roles_write_admin"
  on public.user_roles for all
  using (public.is_admin())
  with check (public.is_admin());

-- service_requests (public intake forced to status='new' and empty admin_notes)
create policy "service_requests_insert_public"
  on public.service_requests for insert
  with check (
    status = 'new'
    and admin_notes = ''
    and (
      (auth.uid() is null and owner_id is null)
      or (auth.uid() is not null and owner_id = auth.uid())
    )
  );

create policy "service_requests_select_owner_or_admin"
  on public.service_requests for select
  using (public.is_admin() or (auth.uid() is not null and owner_id = auth.uid()));

create policy "service_requests_update_admin"
  on public.service_requests for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "service_requests_delete_admin"
  on public.service_requests for delete
  using (public.is_admin());

-- request_attachments
create policy "request_attachments_insert_public"
  on public.request_attachments for insert
  with check (
    (auth.uid() is null and owner_id is null)
    or (auth.uid() is not null and owner_id = auth.uid())
  );

create policy "request_attachments_select_owner_or_admin"
  on public.request_attachments for select
  using (public.is_admin() or (auth.uid() is not null and owner_id = auth.uid()));

create policy "request_attachments_delete_admin"
  on public.request_attachments for delete
  using (public.is_admin());

-- content_items (published visible publicly; drafts & mutations admin-only)
create policy "content_items_select_published_or_admin"
  on public.content_items for select
  using (status = 'published' or public.is_admin());

create policy "content_items_write_admin"
  on public.content_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- activity_logs (immutable append-only for admins)
create policy "activity_logs_select_admin"
  on public.activity_logs for select
  using (public.is_admin());

create policy "activity_logs_insert_admin"
  on public.activity_logs for insert
  with check (public.is_admin() and actor_uid = auth.uid());

create policy "activity_logs_deny_update"
  on public.activity_logs for update
  using (false);

create policy "activity_logs_deny_delete"
  on public.activity_logs for delete
  using (false);

-- ---------------------------------------------------------------------------
-- 8. Private Storage Bucket: remedova-attachments (10 MB, strict MIME list)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'remedova-attachments',
  'remedova-attachments',
  false,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'image/png',
    'image/jpeg'
  ]
)
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "remedova_attachments_upload"
  on storage.objects for insert
  with check (
    bucket_id = 'remedova-attachments'
    and name ~ '^rmfile_[a-z0-9]{16,48}/[a-zA-Z0-9._-]{1,120}$'
  );

create policy "remedova_attachments_read_owner_or_admin"
  on storage.objects for select
  using (
    bucket_id = 'remedova-attachments'
    and (
      public.is_admin()
      or (auth.uid() is not null and owner = auth.uid())
    )
  );

create policy "remedova_attachments_delete_admin"
  on storage.objects for delete
  using (bucket_id = 'remedova-attachments' and public.is_admin());
