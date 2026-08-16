# RPh Drughouse

Business website for RPh Drughouse — pharmacy chain (Tacloban, Leyte).

One Laravel application: **Laravel 13 + Inertia + React + Tailwind** (a monolith, not an API + SPA split). Laravel handles routing, auth, and data; React renders the pages. No JSON API, no tokens, no CORS.

## Local setup (Laragon)

Requirements: Laragon with PHP 8.3 + MySQL, Node.js.

1. **Vhost** (Laragon → *Add Virtual Host*): name `rphdrughouse.com` → path `C:\laragon\www\RPH-Drughouse\public` (or wherever you cloned it).
   Also add `127.0.0.1 rphdrughouse.com` to `C:\Windows\System32\drivers\etc\hosts` (admin rights).
2. **Database**: create `rph_drughouse` (MySQL, utf8mb4).
3. **Backend**:
   ```bash
   C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe C:\laragon\bin\composer\composer.phar install
   copy .env.example .env        # set DB_*, ADMIN_* credentials
   C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan key:generate
   C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan migrate --seed
   ```
   > `php` is not on the global PATH — always invoke Laragon's PHP by full path.
4. **Frontend**:
   ```bash
   npm install
   npm run build      # production assets
   # or during development:
   npm run dev        # Vite dev server + HMR, page loads via rphdrughouse.com
   ```

Then open **http://rphdrughouse.com**.

## Pages

| URL | Access | Purpose |
|---|---|---|
| `/` | public | Marketing one-pager (Hero, About, Branches, Services, News & Tips) |
| `/login` | guest | Login (email + password) |
| `/dashboard` | any user | Logged-in landing; shows role; admin link to users |
| `/admin/users` | admin | Create accounts, list accounts |

- Accounts are **admin-created only** — no public registration.
- First admin is seeded from `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` (`.env`). Never hardcode credentials.
- Roles: `admin` | `staff` (MySQL enum, default `staff`).
- Login is rate-limited (5 attempts/min per email).

## Structure

```
app/Http/Controllers/   HomeController, Auth\LoginController, AdminUserController
app/Http/Requests/      Auth\LoginRequest, User\StoreUserRequest
app/Enums/UserRole.php
app/Http/Middleware/    EnsureUserIsAdmin (alias: admin)
routes/web.php          all routes (web session auth)
resources/js/           React: app.tsx bootstrap, Pages/*, components/* (site design)
resources/css/app.css   Tailwind 4 entry
database/migrations, seeders (AdminSeeder from env)
```

The `components/` folder holds the marketing site design (ported unchanged from the frontend team's work — do not redesign without their sign-off). All new UI work goes into `resources/js/Pages/`.

## Commands

```bash
php artisan test         # 17 feature tests — run before any commit
php artisan pint         # PHP code style
npm run typecheck        # TypeScript check
npm run build            # production assets
```

## Team rules

- Laravel only on the backend — no Node tooling for server-side work.
- "Don't touch the frontend" means: don't redesign the marketing components. Wiring backend data into UI is expected.
- Add feature tests with every new route/feature.
