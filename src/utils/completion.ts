import type { PuzzleData } from '../types/puzzle'
import type { CellPosition } from '../hooks/useGameState'
import { findFirstInvalidIndex } from './validation'

export function isComplete(puzzle: PuzzleData, path: CellPosition[]): boolean {
  // Must fill all cells
  if (path.length !== puzzle.gridSize.rows * puzzle.gridSize.cols) return false

  // Must be valid (no rule violations)
  const positionToNumber = new Map<string, number>()
  for (const n of puzzle.numberedCells) {
    positionToNumber.set(`${n.row}-${n.col}`, n.number)
  }

  return findFirstInvalidIndex(puzzle, path, positionToNumber) === -1
}


