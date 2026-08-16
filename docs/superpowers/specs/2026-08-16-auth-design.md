# RPh Drughouse — Auth Backend Design (final: Inertia monolith)

Date: 2026-08-16 · Status: Implemented · Owner: Harold

## Context

RPh Drughouse (pharmacy chain, Tacloban/Leyte) needs a website with login. Harold owns the backend; a teammate owns the UI design. Harold's requirement: a combined, classic-website structure — professional, organized, easy to debug — not a separate API + SPA.

## Architecture (final)

**Laravel 13 + Inertia + React + Tailwind 4 monolith** in a single repo (`C:\laragon\www\RPH-Drughouse`):

- Laravel routes/controllers serve React pages via Inertia. Session auth (web), CSRF, no JSON API, no tokens, no CORS.
- First iteration (Sanctum JSON API + separate React app in `frontend/`) was built, then replaced on 2026-08-16 per Harold's direction for a combined structure.
- The frontend teammate's marketing components were ported **verbatim** (no design changes) into `resources/js/components/`; their public assets (`nav-logo.png`, hero video) moved to `public/`.
- New UI work lives in `resources/js/Pages/` (Home, Login, Dashboard, Admin/Users).

## Auth

- Email + password login, Laravel session auth, rate-limited (5/min per email).
- Accounts admin-created only — no public registration.
- `users.role` MySQL enum (`admin` | `staff`, default `staff`), `app/Enums/UserRole.php`.
- First admin seeded from `ADMIN_*` env vars (never hardcoded).
- Guests redirected to `/login`; staff blocked from `/admin/*` (403) via `EnsureUserIsAdmin`.

## Pages / routes

| Route | Access | Page |
|---|---|---|
| `/` | public | Home (marketing one-pager, design ported as-is) |
| `/login` (GET/POST) | guest | Login (plain functional form) |
| `/logout` | auth | — |
| `/dashboard` | auth | Dashboard (user + role, admin link) |
| `/admin/users` (GET/POST) | admin | Admin/Users (create + list accounts) |

## Security

bcrypt; strong passwords (min 8, letters+numbers); Form Request validation; mass-assignment safe; session + CSRF; rate-limited login; least-privilege roles; secrets only in `.env`.

## Testing & quality

17 PHPUnit feature tests (login ok/fail/validation/throttle, logout, guest redirect, admin-only user management incl. 403). Pint clean. TypeScript strict (`tsc --noEmit`), Tailwind 4.

## Verification

- `php artisan test` — 17 passed; `php artisan pint` — clean; `npm run typecheck` — clean; `npm run build` — ok.
- Live browser check on `http://rph-drughouse.test`: home renders the design; login → dashboard (RPh Admin, role admin); admin users page creates and lists accounts; logout returns to home.
