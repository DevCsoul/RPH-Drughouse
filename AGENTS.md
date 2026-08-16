# AGENTS.md

Working agreement for AI assistants working in this repository.

## Architecture

Laravel 13 monolith with **Inertia + React + Tailwind 4**. Laravel serves the React pages; no JSON API, no Sanctum, no CORS. Do NOT introduce an API/token layer without Harold explicitly asking.

- `routes/web.php` — all routes (web session auth).
- `resources/js/Pages/` — one React page per route (Home, Login, Dashboard, Admin/Users).
- `resources/js/components/` — the marketing site design, ported unchanged from the frontend teammate. **Never redesign these**; wiring data into them is fine. All new UI goes in `Pages/`.
- `app/Http/Middleware/EnsureUserIsAdmin.php` — `admin` middleware alias for admin routes.

## Rules

- Accounts are admin-created only (no public registration). First admin seeded from `ADMIN_*` env vars.
- Roles: `admin` | `staff` (MySQL enum, default `staff`), `app/Enums/UserRole.php`.
- Login rate-limited (`throttle:login`, 5/min per email) — defined in `AppServiceProvider`.
- Form Requests for validation, plain controllers, no service layers unless code genuinely grows into them.
- Security: bcrypt, CSRF (web), session auth, least-privilege roles, secrets only in `.env`.
- Never commit `.env` or credentials.

## Verification (run before any commit)

```bash
php artisan test      # feature tests — all green
php artisan pint      # PHP style
npm run typecheck     # TypeScript
npm run build         # production assets
```

## Environment

- PHP is not on the global PATH — use `C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe`.
- npm must be invoked as `npm.cmd` in PowerShell (execution policy blocks `npm.ps1`).
- Local site: `http://rphdrughouse.com` (Laragon vhost → `public/`; hosts entry on dev machines).
