---
type: Always
---

# Automation: Status Updates and Spec-Driven Testing

## Mandatory Status Tracking
- After completing any TODO item, immediately update:
  - `project-status/progress.md`: brief narrative of what changed and why
  - `project-status/changelog.md`: versioned entry under the current date

## Testing Requirement (Spec-Driven)
- For features covered by `docs/game-specification.md`, implement or update Playwright tests to verify behavior.
- Use Chromium browser only: `npm run test:e2e -- --project=chromium`
- Chromium is already installed and configured
- Do not mark a TODO as completed until relevant Playwright tests exist and pass locally.

### Temporary Deferral Protocol
- If the user explicitly defers Playwright installation/tests, you may complete implementation tasks but MUST:
  - Log the deferral in `project-status/progress.md`
  - Add or keep a dedicated testing task (e.g., `e2e-core-tests`) to validate later
  - Note "validation pending" in progress entries for affected tasks

## Scope
- Applies to tasks impacting gameplay, UI, accessibility, and persistence.
- Minor docs-only changes still require a short progress entry.

## References
- Game Specification: `docs/game-specification.md`
- UI Reference: `screenshots/game-ui.png`
- Basic Rules: `screenshots/rules-1.png`
- Detailed Rules: `screenshots/rules-2-detailed.png`

## Commit & Review Guidance
- Prefer small, focused PRs aligned to a single TODO item.
- Include links to updated status files in the PR description.


