import type { PuzzleData } from '../types/puzzle'

export const samplePuzzle: PuzzleData = {
  id: 'sample-4x4-001',
  difficulty: 'easy',
  gridSize: { rows: 4, cols: 4 },
  numberedCells: [
    { row: 0, col: 0, number: 1 },
    { row: 1, col: 2, number: 2 },
    { row: 3, col: 3, number: 3 },
  ],
  walls: [
    { row: 0, col: 0, direction: 'right' },
    { row: 1, col: 1, direction: 'bottom' },
  ],
}


