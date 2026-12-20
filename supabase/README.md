# REMEDOVA — External Supabase Deployment Reference Kit

> **Important:** The live running backend in this workspace uses **Firebase Firestore + Firebase Authentication** along with Express private file storage (`/api/uploads` and `/api/files/:fileId`). The files in this `/supabase/` folder are **ready-to-apply external reference artifacts** for deploying REMEDOVA to your own Supabase project later — they are not connected to a live Supabase instance here.

## Included Files

1. `migrations/20261219000001_remedova_schema.sql`
   - PostgreSQL tables mirroring REMEDOVA's live data model: `profiles`, `user_roles`, `service_requests`, `request_attachments`, `content_items`, and `activity_logs`.
   - `handle_new_user()` Auth trigger, `updated_at` triggers, and `is_admin()` SECURITY DEFINER helper.
   - Strict Row Level Security (RLS) policies enforcing public intake rules, owner/admin PII isolation, published-only CMS reads, and append-only audit logs.
   - Private `remedova-attachments` Storage bucket (`10 MB` limit, strict MIME allowlist).
2. `functions/notify-service-request/index.ts`
   - Deno Edge Function template for sending email notifications on new service requests using `RESEND_API_KEY`, `COMPANY_EMAIL`, and `NOTIFY_FROM_EMAIL` secrets.

## How to Apply in an External Supabase Project

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/migrations/20261219000001_remedova_schema.sql`.
3. Insert your first admin user in `public.user_roles` (replacing `<ADMIN_USER_UUID>` with your Auth user ID):
   ```sql
   insert into public.user_roles (user_id, role)
   values ('<ADMIN_USER_UUID>', 'admin')
   on conflict (user_id) do update set role = 'admin';
   ```
4. Configure environment variables in your deployment (never commit keys):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Optionally deploy the Edge Function with the Supabase CLI:
   ```bash
   supabase functions deploy notify-service-request
   supabase secrets set RESEND_API_KEY=... COMPANY_EMAIL=... NOTIFY_FROM_EMAIL=...
   ```
