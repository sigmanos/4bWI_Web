# NOVA Ops — Incident & Delivery Command Center

A responsive operations dashboard portfolio project. It brings service health, incident triage, deployment activity, and performance signals into one interface.

> Demo environment only: all displayed services, metrics, and incidents are fictional. No production systems are monitored.

## Features
- Operational KPI dashboard and service health overview
- Searchable and filterable incident queue
- Incident detail panel with workflow status changes
- Create and resolve demo incidents
- Local browser persistence with localStorage
- Responsive desktop and mobile layouts
- Zero-backend demo: runs locally without API keys or secrets

## Run locally
Requires Node.js 18+.

1. Clone this repository.
2. Run npm install.
3. Run npm run dev.
4. Open the local URL printed by Vite.

## Tech stack
React 18, TypeScript, Vite, Lucide icons, custom responsive CSS, GitHub Actions.

## Build
Run npm run build to create the production bundle in dist.

## Roadmap
- Add authenticated API and PostgreSQL persistence
- Add role-based access control and audit history
- Add integration and end-to-end tests
- Connect observability providers
- Add incident analytics and export

## Deployment
The included GitHub Actions workflow builds the app and deploys dist to GitHub Pages. Enable GitHub Pages with the GitHub Actions deployment source in repository Settings → Pages.

## License
MIT.
