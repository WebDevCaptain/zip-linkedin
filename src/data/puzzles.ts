import type { PuzzleData } from '../types/puzzle'

export const samplePuzzle: PuzzleData = {
  id: 'sample-4x3-001',
  difficulty: 'easy',
  gridSize: { rows: 4, cols: 3 },
  numberedCells: [
    { row: 0, col: 0, number: 1 },
    { row: 0, col: 2, number: 2 },
    { row: 3, col: 2, number: 3 },
  ],
  walls: [
    // Single horizontal wall to test wall crossing (but allows solution)
    { row: 1, col: 1, direction: 'bottom' },
  ],
}


