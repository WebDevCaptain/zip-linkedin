# Changelog

All notable changes to this project will be documented in this file.

## [0.0.1] - 2025-09-26
### Added
- Project status tracking via `project-status/progress.md` and `project-status/changelog.md`.
- Initial MVP TODO list planning.
- Cursor rule enforcing status updates and spec-driven Playwright testing.
- Vite + React + TypeScript scaffold with routing.
- Puzzle types and sample puzzle data.
- Grid rendering with numbered cells and wall segments.
### Changed
- Rules: Added deferral protocol note for Playwright testing when user defers installation.
### Implemented
- Pointer/touch drawing interactions (begin at 1, orthogonal moves). Further validations pending.
 - Sequential-number enforcement, wall collision blocking
 - Undo/Clear controls and drag-back erase
 - Hint (erase to mistake; next step), completion banner, timer + best-time persistence
 - Responsive grid and keyboard controls; initial E2E tests (pending browser install)
 - README with dev/build/test instructions
 - Vercel configuration for SPA routing and static build


