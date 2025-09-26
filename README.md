# Zip (LinkedIn) – MVP

## Scripts
- dev: Start Vite dev server
- build: Production build
- preview: Preview production build
- test:e2e: Run Playwright tests (install browsers first)

## Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## E2E Tests
```bash
npx playwright install
npm run test:e2e
```

## Notes
- Playwright tests verify core rules per `docs/game-specification.md`.
- Progress and changelog are tracked in `project-status/`.
