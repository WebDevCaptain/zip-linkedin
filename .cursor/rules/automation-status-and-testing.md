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
- Do not mark a TODO as completed until relevant Playwright tests exist and pass locally.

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


