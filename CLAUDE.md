# Claude Code Configuration - Zip LinkedIn Game

## Project Overview
This is a React/TypeScript implementation of LinkedIn's "Zip" puzzle game - a logic puzzle where players draw a single continuous path through a grid that fills every cell exactly once and connects numbered cells in sequential order while navigating around walls.

## Tech Stack
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **Testing**: Playwright (E2E tests)
- **Linting**: ESLint with TypeScript, React, and accessibility rules
- **Build**: Vite with production optimization

## Project Structure
```
src/
├── components/
│   ├── Controls/           # Game controls (hint, undo, clear buttons)
│   └── GameBoard/          # Main game board and grid components
├── hooks/                  # Custom React hooks for game logic
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions (validation, storage, completion)
├── App.tsx                 # Main app component
└── main.tsx               # Entry point
```

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - TypeScript type checking
- `npm run test:e2e` - Run Playwright tests

## Claude Code Commands
- `/commit` - Smart git commit with conventional commit format

## Code Standards

### TypeScript Configuration
- Strict mode enabled
- Target: ES2020
- JSX: react-jsx (new transform)
- Module resolution: Bundler

### ESLint Rules
- TypeScript strict rules
- React hooks rules enforced
- Accessibility rules required
- No console.log in production (warnings)
- Prefer const, no var
- Unused variables with underscore prefix allowed

### File Naming Conventions
- Components: PascalCase directories with index.tsx
- Hooks: camelCase starting with 'use'
- Types: camelCase with .ts extension
- Utils: camelCase with .ts extension

### Component Guidelines
- Use functional components with TypeScript
- Export components as default from index.tsx files
- Use proper TypeScript interfaces for props
- Follow React hooks rules (exhaustive deps)
- Ensure accessibility compliance

## Game Logic Architecture

### Core Game Mechanics
- **Grid System**: Square grids with numbered cells, walls, and empty spaces
- **Path Drawing**: Click and drag to create continuous paths
- **Wall Navigation**: Strategic planning around grid obstacles
- **Sequential Numbers**: Must visit numbered cells in order (1, 2, 3, etc.)
- **Complete Coverage**: All cells must be filled exactly once

### Key Files
- `src/types/puzzle.ts` - Game state and puzzle type definitions
- `src/utils/validation.ts` - Path validation logic
- `src/utils/completion.ts` - Game completion detection
- `src/utils/storage.ts` - Local storage for game state
- `src/hooks/useGameState.ts` - Main game state management
- `src/hooks/useTimer.ts` - Game timing functionality

## Testing Strategy
- E2E tests with Playwright verify core game rules
- Tests located in project root (not in src/)
- Test game mechanics per `docs/game-specification.md`
- Use Chromium browser only: `npm run test:e2e -- --project=chromium`
- Chromium is already installed and configured

## Deployment
- Target: Vercel
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing configured via `vercel.json`

## Development Guidelines

### When Working on Components
1. Follow existing component structure and patterns
2. Use TypeScript interfaces for all props
3. Ensure mobile-responsive design
4. Maintain accessibility standards
5. Test with both mouse and keyboard interactions

### When Working on Game Logic
1. Refer to `docs/game-specification.md` for requirements
2. Ensure path validation follows all rules
3. Test wall collision detection
4. Verify sequential number validation
5. Maintain complete grid coverage requirements

### When Adding Features
1. Update type definitions in `src/types/`
2. Add validation logic in `src/utils/validation.ts`
3. Update game state management in hooks
4. Add corresponding E2E tests
5. Ensure mobile compatibility

### Before Committing
1. Run `npm run lint` and fix all issues
2. Run `npm run type-check` to verify TypeScript
3. Run `npm run test:e2e -- --project=chromium` to verify game mechanics
4. Test manually on desktop and mobile viewports

## Common Tasks

### Adding New Game Features
1. Update puzzle types in `src/types/puzzle.ts`
2. Modify validation logic in `src/utils/validation.ts`
3. Update game state hooks as needed
4. Add UI components following existing patterns
5. Write E2E tests for new functionality

### Fixing Bugs
1. Check existing E2E tests for expected behavior
2. Use browser dev tools for debugging game state
3. Test both desktop and mobile interactions
4. Verify accessibility with keyboard navigation

### Performance Optimization
1. Use React.memo for expensive components
2. Optimize grid rendering for large puzzles
3. Debounce rapid user interactions
4. Consider virtualization for very large grids

## Important Notes
- Game must work on both desktop and mobile
- Keyboard navigation support is required
- Follow LinkedIn's visual design principles
- Path drawing should feel smooth and responsive
- Wall detection must be precise and reliable
- Game state should persist across page reloads

## Resources
- Game specification: `docs/game-specification.md`
- Progress tracking: `project-status/progress.md`
- Change log: `project-status/changelog.md`
- UI References: `screenshots/*.png`
- LinkedIn Zip documentation: https://www.linkedin.com/help/linkedin/answer/a7445030/