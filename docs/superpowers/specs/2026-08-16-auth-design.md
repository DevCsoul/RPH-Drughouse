# RPh Drughouse — Phase 1 Auth Backend Design

Date: 2026-08-16 · Status: Implemented · Owner: Harold

## Context

RPh Drughouse (pharmacy chain, Tacloban/Leyte) needs a backend to power its website. Harold owns the pure PHP Laravel backend; a teammate owns the React frontend. The frontend starts as a login form; the team will build the rest of the UI after the repo is uploaded to GitHub. Backend must be clean, professional, secure, normalized, and never conflict with the frontend folder.

## Scope

Phase 1 (this spec): auth system only — login, logout, me, admin-created accounts. Content APIs (branches/articles/services), contact form, and SEO endpoints are deferred until the team's UI defines the contract.

## Decisions

| ID | Decision |
|---|---|
| DEC-001 | Pure JSON API; no Blade/views; frontend team owns UI |
| DEC-002 | Sanctum token auth, 7-day expiry, admin-created accounts only |
| DEC-003 | `users.role` MySQL enum (`admin`, `staff`), default `staff` |
| DEC-004 | Lean schema: no sessions table, no roles table, no speculative content tables |
| DEC-005 | `{ "data": ... }` responses via API Resources; no envelope wrapper |
| DEC-006 | Admin seeded from `ADMIN_*` env vars |
| DEC-007 | Local vhost `rph-drughouse-backend.test`, DB `rph_drughouse` |

## API contract

| Endpoint | Access | Notes |
|---|---|---|
| POST `/api/login` | public, 5/min | returns `{token, user}` |
| POST `/api/logout` | bearer | 204; token revoked |
| GET `/api/me` | bearer | current user |
| GET `/api/users` | admin | paginated |
| POST `/api/users` | admin | validated create |

## Security

bcrypt; strong passwords (min 8, letters+numbers); Form Requests; mass-assignment safe; token expiry; login rate limit; guest redirects disabled (401 JSON for all API routes regardless of Accept header); CORS allowlist via env; secrets only in `.env`.

## Testing & quality

17 PHPUnit feature tests: login success/failure/validation/rate-limit, logout + revocation, me, admin CRUD authz (403/401/422). Pint clean. Scramble docs at `/docs/api` for the frontend team.

## Verification

- `php artisan test` — 17 passed
- `php artisan pint` — clean
- Live smoke test on `rph-drughouse-backend.test`: login → me → create staff → staff login → staff 403 on `/users` → logout → revoked token 401
