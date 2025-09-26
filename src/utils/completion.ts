import type { PuzzleData } from '../types/puzzle'
import type { CellPosition } from '../hooks/useGameState'

export function isComplete(puzzle: PuzzleData, path: CellPosition[]): boolean {
  return path.length === puzzle.gridSize.rows * puzzle.gridSize.cols
}


