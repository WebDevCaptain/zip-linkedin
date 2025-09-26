---
type: Always
---

# Zip Game - Project Overview

## Project Description
This is a React.js implementation of LinkedIn's Zip puzzle game. A logic puzzle where players draw a single continuous path through a grid, connecting numbered cells sequentially while filling every cell and navigating around walls.

## Key Reference Materials
- **Game Specification**: `docs/game-specification.md` - Complete technical specification
- **UI Reference**: `screenshots/game-ui.png` - Visual design reference showing grid layout, numbered cells, and control buttons
- **Basic Rules**: `screenshots/rules-1.png` - Core gameplay mechanics  
- **Detailed Rules**: `screenshots/rules-2-detailed.png` - Complete rules and constraints
- **Official LinkedIn Docs**: https://www.linkedin.com/help/linkedin/answer/a7445030/ - Official game documentation

## Technology Stack
- **Frontend**: React.js with functional components and hooks
- **Styling**: Tailwind CSS (NOT Sass/SCSS)
- **Path Rendering**: Canvas or SVG for smooth path drawing
- **Storage**: Local Storage for game persistence
- **Build Tool**: Vite

## Core Game Rules (Reference for Implementation)
1. **Path Drawing**: Single continuous path that fills every grid cell exactly once
2. **Sequential Numbers**: Must visit numbered cells in order (1, 2, 3, etc.)
3. **Wall Navigation**: Cannot cross walls (bold lines between cells)
4. **Path Editing**: Can erase by dragging back to any previous cell
5. **Controls**: Hint (shows next step), Undo (last move), Clear (reset grid)

## Project Structure
```
src/
├── components/
│   ├── GameBoard/          # Main grid and path rendering
│   ├── Controls/           # Hint, Undo, Clear buttons
│   ├── GameInfo/           # Timer, stats display
│   └── common/             # Reusable UI components
├── hooks/
│   ├── useGameState.js     # Game state management
│   ├── usePathDrawing.js   # Path drawing logic
│   └── useLocalStorage.js  # Persistence layer
├── utils/
│   ├── pathValidation.js   # Game rule validation
│   ├── puzzleGenerator.js  # Puzzle creation
│   └── gridHelpers.js      # Grid calculations
├── data/
│   └── puzzles.js          # Predefined puzzle sets
└── styles/
    └── globals.css         # Global Tailwind styles
```

Remember: Always refer to the game specification document and screenshot references when implementing features. The goal is to create a faithful recreation of LinkedIn's Zip game with smooth, intuitive gameplay.
