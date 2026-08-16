# RPh Drughouse

Business website for RPh Drughouse (pharmacy chain, Tacloban/Leyte).

## Repository layout

```
RPH-Drughouse/
├── frontend/   # React 19 + Vite + Tailwind 4  (frontend team)
└── backend/    # Laravel 13 JSON API            (backend team)
```

## Ownership boundary

- The two folders are independent. Backend lives entirely in `backend/`; frontend entirely in `frontend/`.
- The frontend consumes the backend API — contract is documented at `http://rph-drughouse-backend.test/docs/api` (see `backend/README.md`).
- Never modify the other team's folder without explicit coordination.

## Local dev (Laragon)

- Backend: `http://rph-drughouse-backend.test` (vhost → `backend/public`)
- Frontend: `npm run dev` in `frontend/` (Vite on port 5173)

## Getting started

1. Backend: follow `backend/README.md` (composer install, `.env`, migrate, seed).
2. Frontend: `cd frontend && npm install && npm run dev`.
