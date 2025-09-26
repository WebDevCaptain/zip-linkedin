---
type: Always
---

# Implementation Guidelines

## Game State Structure
Use this exact structure for consistency across all components:

```javascript
const gameState = {
  gridSize: { rows: number, cols: number },
  numberedCells: [{ row: number, col: number, number: number }],
  walls: [{ row: number, col: number, direction: 'top'|'right'|'bottom'|'left' }],
  playerPath: [{ row: number, col: number }],
  isComplete: boolean,
  isValid: boolean,
  startTime: timestamp,
  hintsUsed: number
}
```

## Component Architecture
- **GameBoard**: Main component handling grid display and path interaction
- **Cell**: Individual grid cell with number, wall, and path rendering
- **PathRenderer**: Canvas/SVG component for smooth path drawing
- **Controls**: Button group for Hint, Undo, Clear actions
- **Timer**: Real-time game timer display

## Path Drawing Implementation
- Use mouse/touch events for path creation
- Implement smooth dragging between adjacent cells
- Real-time validation during drawing
- Visual feedback for valid/invalid moves
- Efficient re-rendering for performance

## Validation Logic
- **Sequential Check**: Ensure numbered cells visited in order
- **Completeness**: Verify all cells filled exactly once
- **Wall Collision**: Prevent path crossing walls
- **Continuity**: Ensure no gaps in path

## Local Storage Schema
```javascript
// Core storage (MVP)
const STORAGE_KEYS = {
  PUZZLES_COMPLETED: 'zip_puzzles_completed',
  BEST_TIMES: 'zip_best_times',
  GAME_STATS: 'zip_game_stats',
  USER_SETTINGS: 'zip_user_settings'
}

// Optional features (future implementation)
const OPTIONAL_STORAGE_KEYS = {
  CURRENT_STREAK: 'zip_current_streak',
  SOCIAL_SCORES: 'zip_social_scores',
  DAILY_PUZZLES: 'zip_daily_puzzles'
}
```

## Initial Puzzle Data Structure
```javascript
// Example puzzle format
const puzzleExample = {
  id: 1,
  difficulty: 'easy',
  gridSize: { rows: 4, cols: 4 },
  numberedCells: [
    { row: 0, col: 0, number: 1 },
    { row: 1, col: 2, number: 2 },
    { row: 3, col: 3, number: 3 }
  ],
  walls: [
    { row: 0, col: 0, direction: 'right' },
    { row: 1, col: 1, direction: 'bottom' }
  ]
}

// Start with 3-5 simple puzzles for testing
// Add more complex puzzles in later phases
```

## Implementation Priorities

### Phase 1 - Core Game (MVP)
Focus on these features first:
- Basic grid rendering with numbered cells and walls
- Path drawing and validation
- Hint, Undo, Clear controls
- Basic timer and completion detection
- Local storage for best times and basic stats

### Phase 2 - Polish & Enhancement
- Animations and visual polish
- Achievement system
- Multiple difficulty levels
- Performance optimizations

### Phase 3 - Optional Features (Future)
- LinkedIn-specific social features (requires backend)
- Daily puzzle system
- Advanced analytics and streak tracking

## Development Practices
- **Functional Components**: Use hooks instead of class components
- **TypeScript**: Consider adding for better type safety
- **Performance**: Optimize grid rendering and path calculations
- **Accessibility**: Include keyboard navigation and screen reader support
- **Mobile**: Touch-friendly interface with proper touch event handling
- **Testing**: Write unit tests for validation logic

## File Naming Conventions
- Components: PascalCase (e.g., `GameBoard.jsx`)
- Hooks: camelCase with 'use' prefix (e.g., `useGameState.js`)
- Utils: camelCase (e.g., `pathValidation.js`)
- Constants: UPPER_SNAKE_CASE (e.g., `GAME_CONSTANTS.js`)

## Performance Targets
- Grid rendering: < 16ms for 60fps
- Path validation: < 1ms per move
- Local storage operations: < 5ms
- Initial load time: < 2 seconds
