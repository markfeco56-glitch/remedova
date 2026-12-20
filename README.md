# REMEDOVA — Full-Stack Corporate Medical Services Platform

Full-stack web application for **REMEDOVA Medical Services**, preserving the existing multilingual corporate UI (9 languages with RTL/LTR support, dark mode, hero video, 3D logo, and AI chat assistant) while adding persistent database storage, authentication, private attachment handling, a client portal, and a role-protected operations dashboard.

## Architecture Overview

- **Frontend**: Existing vanilla HTML/CSS/JS pages (`index.html`, `request.html`) plus new design-matched **Client Portal** (`account.html`) and **Admin Operations Dashboard** (`admin.html`).
- **Live Database & Auth**: **Firebase Firestore** + **Firebase Authentication** (configured via `/firebase-applet-config.json` and enforced by deployed `firestore.rules`).
- **Server (Express 5 — `server.js`)**:
  - Serves static site assets and routes (`/`, `/request.html`, `/account.html`, `/admin.html`).
  - `POST /api/uploads`: Validates uploaded attachments (extension allowlist, MIME type, magic-byte inspection, 10 MB limit, IP rate limit) and saves them privately inside `private_uploads/` with generated UUID filenames.
  - `GET /api/files/:fileId`: Verifies access using the caller's Firebase ID token against Firestore rules before streaming the file as a safe attachment (`X-Content-Type-Options: nosniff`).
  - `DELETE /api/files/:fileId`: Admin-only file removal verified against Identity Toolkit and Firestore `admins/{uid}`.
  - `POST /api/service-requests`: Optional SMTP email notification endpoint (best-effort when `SMTP_*` variables are set).
  - `POST /api/chat` & `GET /api/chat/health`: REMEDOVA AI chat assistant backed by server-side `GEMINI_API_KEY` and `services/knowledge-retriever.js`.
- **External Supabase Reference Kit (`/supabase/`)**: Ready-to-apply PostgreSQL schema, Row Level Security (RLS) policies, private Storage bucket configuration, and Deno Edge Function template for external Supabase deployments.

## Live Firestore Collections

| Collection | Purpose | Access |
| --- | --- | --- |
| `admins/{userId}` | Admin role registry | Verified admins only (self-read for own badge) |
| `users/{userId}` | Client profile details (no role field) | Owner read/update or admin |
| `service_requests/{requestId}` | Corporate & consultation requests | Public create (`status: 'new'`, empty notes); owner or admin read; admin update/delete |
| `files/{fileId}` | Private attachment metadata | Public/owner create; owner or admin read; admin delete |
| `content_items/{itemId}` | Bilingual CMS articles, tips & announcements | Public read when `status: 'published'`; admin full CRUD |
| `activity_logs/{logId}` | Immutable append-only admin audit trail | Admin read/create only (no updates or deletes) |

## Key Pages

- **`/index.html`**: Main multilingual corporate website with quick contact & consultation modal forms connected to Firestore.
- **`/request.html`**: Full corporate service request desk with private attachment uploads and Firestore persistence.
- **`/account.html`**: Client Portal featuring Google Sign-In, Email/Password sign-in & registration, email verification banner, password reset, profile editor, and real-time request tracking with protected attachment downloads.
  - *Note*: Enable the **Email/Password** provider in **Firebase Console → Authentication → Sign-in method** if you want email/password logins alongside Google Sign-In.
- **`/admin.html`**: Role-protected operations dashboard with live KPI counts, Service Requests management (search, filter, pagination, status workflow, notes, protected downloads, inline delete confirmation), Users & Roles management, bilingual Content Manager (with one-time default guide import), Private Files manager, and immutable Activity Logs.

## Environment Variables

Copy `.env.example` to `.env` and fill in values for optional server features (never commit `.env`):

- `COMPANY_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — outbound email notifications.
- `GEMINI_API_KEY`, `GEMINI_MODEL` — server-side AI chat assistant.
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` — optional placeholders for external Supabase deployment (not used by the live Firebase workspace).

## Local Commands

```bash
npm start            # Start Express server on port 3000
npm run lint         # Syntax-check server & client JavaScript files
npx eslint firestore.rules
node --experimental-strip-types firestore.rules.test.ts
node scripts/test-chatbot.mjs
```

## Security Notes

- Always review and test `firestore.rules` before broad production rollout, especially around public intake rate limiting / App Check and admin role governance.
- Never commit `.env`, `private_uploads/`, or service-account keys to Git.

## Uploading Changes to GitHub

Changes live in this workspace and have not been pushed automatically. To upload them to your repository (`https://github.com/markfeco56-glitch/remedova.git`):

```bash
git status
git add .
git commit -m "Add REMEDOVA full-stack backend, portals, security rules, and Supabase migration kit"
git push origin main
```