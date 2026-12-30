# Odisha Jan Nirikshan – Frontend scaffold

React + Vite proposed structure for the Public Infrastructure Monitoring & Verification System. Based on the proposed BRD v1.0; subject to departmental validation. This is a new scaffold, not an export of an existing repository or Jira board.

## Scope
- 16 feature modules, 75 page components/routes, 23 shared component placeholders.
- Java Spring Boot API integration is planned separately. No backend, database, authentication, permissions, live data or business workflow is implemented.
- All screens are placeholders; no production security is provided. Do not deploy with real data.
- Admin, officer, contractor and citizen screens are proposed; role permissions and workflow need approval. Offline sync and image comparison are later-phase ideas, not implemented.

## Start locally
Install Node.js 20.19+ or 22.12+ (compatible with Vite 6), then extract the ZIP and open the project folder in VS Code.

```bash
npm install
npm run dev
```
Open the local URL printed in the terminal. Use **All screens** to navigate. Build with `npm run build`; preview with `npm run preview`.

Copy `.env.example` to `.env` when API integration begins. Never store secrets in VITE_ variables. Configure a dev proxy or CORS with the backend team later. No lockfile is included; generate and commit one after install.

## Structure
- `src/features/<module>/pages/`: page components
- `src/shared/components/`: reusable UI placeholders
- `src/services/`: empty API service modules
- `src/hooks/`, `src/context/`: planned hooks and auth context
- `src/config/`: route metadata and API base URL
- `src/routes/`: route registration
- `src/styles/`: shared design tokens and layout CSS
- `docs/SCREEN_CLASS_REGISTER.md`: all screen names, routes and CSS class hooks

## Next implementation order
1. Confirm BRD, role/permission matrix, public fields and approval workflow with business owners.
2. Build design system, responsive layout, authentication and protected routes with backend enforcement.
3. Masters and user management; project registration, assignments and approvals.
4. Progress, evidence, inspections, review and completion.
5. Citizen portal, dashboards, reports, audit and notifications.
6. Add tests, accessibility, security review, API integration and UAT.

The prototype navigation intentionally exposes all screens for development only. Replace it with role-aware navigation and backend authorization before production. Public views must use approved public fields only. Do not treat GPS or uploaded metadata as conclusive evidence. Keep original submissions and audit history; contractors must not approve their own submissions.
