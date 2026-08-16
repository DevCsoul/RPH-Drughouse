# RPh Drughouse API

Pure JSON API backend for RPh Drughouse. Laravel 13 + Sanctum (token auth) + MySQL.

The frontend team owns `../frontend/` (React). This backend is API-only — no Blade views, no web UI (except auto-generated API docs).

## Stack

- PHP 8.3 (Laragon), Laravel 13, MySQL 8.4
- Auth: Laravel Sanctum bearer tokens (7-day expiry, configurable via `SANCTUM_EXPIRATION`)
- API docs: Scramble at `/docs/api` (OpenAPI, generated from code)

## Local setup (Laragon)

```bash
# from the backend/ directory, using Laragon's PHP + Composer
C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe C:\laragon\bin\composer\composer.phar install
copy .env.example .env        # then fill in DB + ADMIN_* values
# local vhost: rph-drughouse-backend.test -> backend/public
# database:  rph_drughouse (MySQL)
C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan key:generate
C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan migrate
C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan db:seed
```

> `php` is not on the global PATH — always invoke it from `C:\laragon\bin\php\<version>\`.

## Commands

```bash
php artisan test          # feature tests (17) — run before any commit
php artisan pint          # code style
php artisan scramble:cache # warm the OpenAPI docs cache
```

## API

Base URL: `http://rph-drughouse-backend.test/api`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/login` | public (rate-limited 5/min) | `{email, password}` → `{token, user}` |
| POST | `/logout` | bearer | Revokes current token → `204` |
| GET | `/me` | bearer | Current user |
| GET | `/users` | bearer + admin | Paginated user list |
| POST | `/users` | bearer + admin | `{name, email, password, password_confirmation, role}` → `201` |

- All responses: `{ "data": ... }` — no envelope wrapper.
- Errors: Laravel-standard JSON (401 unauthenticated, 403 forbidden, 422 validation, 429 rate-limited).
- Send `Authorization: Bearer <token>`.
- Interactive docs: `/docs/api` — raw spec: `/docs/api.json`.

## Conventions

- Accounts are **admin-created only** — there is no public registration.
- Roles: `admin` | `staff` (MySQL enum, default `staff`).
- First admin is seeded from `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars — never hardcode credentials.
- CORS origins come from `CORS_ALLOWED_ORIGINS` (comma-separated). The Vite dev server (`localhost:5173`) is pre-configured.
- No `sessions` table, no stateful SPA auth — token-only. Session driver is `file` (docs UI needs it).
- Never modify `../frontend/` without coordinating with the frontend owner.
