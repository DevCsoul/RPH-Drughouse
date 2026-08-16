# AGENTS.md

Working agreement for AI assistants working in this repository.

## Teams & boundaries

- `backend/` — Laravel 13 JSON API, owned by Harold. Never touch `frontend/` without Harold's explicit go-ahead.
- `frontend/` — React 19 + Vite + Tailwind, owned by the frontend teammate. Never modify without permission; if a backend change requires a frontend change, tell Harold first so he can coordinate.
- Single git repo; Harold uploads to GitHub.

## Backend rules (backend/)

- PHP + Laravel only. No Node/Python tooling, no Blade views, no session/web auth (pure API, Sanctum tokens).
- Run before any commit: `php artisan test` (all green) and `php artisan pint`.
- Commands run with Laragon's PHP: `C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe` (php is not on PATH).
- DB: MySQL `rph_drughouse`; schema normalized; no speculative tables (YAGNI).
- Security: Form Request validation, API Resources, rate limiting on login, admin middleware for admin routes, secrets only in `.env` (gitignored), `ADMIN_*` env-driven seeder.
- Responses: `{ "data": ... }` via API Resources. No envelope wrapper, no service layers unless the code genuinely grows into them.
- Add endpoints with feature tests; keep the Scramble docs (`/docs/api`) accurate as the frontend contract.

## Verification

- Backend: `php artisan test` (17 tests), `php artisan pint`.
- Frontend: `npm run lint` in `frontend/`.
