import type { PuzzleData } from '../types/puzzle'
import type { CellPosition } from '../hooks/useGameState'

export function isOrthogonalNeighbor(a: CellPosition, b: CellPosition): boolean {
  const dRow = Math.abs(a.row - b.row)
  const dCol = Math.abs(a.col - b.col)
  return (dRow === 1 && dCol === 0) || (dRow === 0 && dCol === 1)
}

export function hasWallBetween(puzzle: PuzzleData, a: CellPosition, b: CellPosition): boolean {
  const moveRow = b.row - a.row
  const moveCol = b.col - a.col

  // For each movement direction, check for walls that would block the path
  if (moveRow === -1 && moveCol === 0) {
    // Moving up from a to b: check for horizontal walls that block vertical movement
    // Check top wall on source cell a OR bottom wall on destination cell b
    return puzzle.walls.some(w =>
      (w.row === a.row && w.col === a.col && w.direction === 'top') ||
      (w.row === b.row && w.col === b.col && w.direction === 'bottom')
    )
  }
  if (moveRow === 1 && moveCol === 0) {
    // Moving down from a to b: check for horizontal walls that block vertical movement
    // Check bottom wall on source cell a OR top wall on destination cell b
    return puzzle.walls.some(w =>
      (w.row === a.row && w.col === a.col && w.direction === 'bottom') ||
      (w.row === b.row && w.col === b.col && w.direction === 'top')
    )
  }
  if (moveCol === -1 && moveRow === 0) {
    // Moving left from a to b: check for vertical walls that block horizontal movement
    // Check left wall on source cell a OR right wall on destination cell b
    return puzzle.walls.some(w =>
      (w.row === a.row && w.col === a.col && w.direction === 'left') ||
      (w.row === b.row && w.col === b.col && w.direction === 'right')
    )
  }
  if (moveCol === 1 && moveRow === 0) {
    // Moving right from a to b: check for vertical walls that block horizontal movement
    // Check right wall on source cell a OR left wall on destination cell b
    return puzzle.walls.some(w =>
      (w.row === a.row && w.col === a.col && w.direction === 'right') ||
      (w.row === b.row && w.col === b.col && w.direction === 'left')
    )
  }
  return false
}

export function maxVisitedNumber(path: CellPosition[], positionToNumber: Map<string, number>): number {
  let max = 0
  for (const pos of path) {
    const num = positionToNumber.get(`${pos.row}-${pos.col}`)
    if (num !== undefined && num > max) max = num
  }
  return max
}

export function isMoveValid(
  puzzle: PuzzleData,
  pathBefore: CellPosition[],
  next: CellPosition,
  positionToNumber: Map<string, number>,
): boolean {
  if (pathBefore.length === 0) return true
  const last = pathBefore[pathBefore.length - 1]
  if (!isOrthogonalNeighbor(last, next)) return false
  // no revisit
  if (pathBefore.some(p => p.row === next.row && p.col === next.col)) return false
  // walls
  if (hasWallBetween(puzzle, last, next)) return false
  // sequential numbers
  const enteringNum = positionToNumber.get(`${next.row}-${next.col}`)
  if (enteringNum !== undefined) {
    const currentMax = maxVisitedNumber(pathBefore, positionToNumber)
    if (enteringNum !== currentMax + 1) return false
  }
  return true
}

export function findFirstInvalidIndex(
  puzzle: PuzzleData,
  path: CellPosition[],
  positionToNumber: Map<string, number>,
): number {
  const seen = new Set<string>()
  let currentMax = 0
  for (let i = 0; i < path.length; i++) {
    const p = path[i]
    const key = `${p.row}-${p.col}`
    // revisit
    if (seen.has(key)) return i
    seen.add(key)
    // sequential numbers
    const num = positionToNumber.get(key)
    if (num !== undefined) {
      if (num !== currentMax + 1) return i
      currentMax = num
    }
    // adjacency and walls check for move i-1 -> i
    if (i > 0) {
      const prev = path[i - 1]
      if (!isOrthogonalNeighbor(prev, p)) return i
      if (hasWallBetween(puzzle, prev, p)) return i
    }
  }
  return -1
}

export function getPathViolation(
  puzzle: PuzzleData,
  path: CellPosition[],
  positionToNumber: Map<string, number>,
): string | undefined {
  const invalidIndex = findFirstInvalidIndex(puzzle, path, positionToNumber)
  if (invalidIndex === -1) return undefined

  const seen = new Set<string>()
  let currentMax = 0

  for (let i = 0; i <= invalidIndex; i++) {
    const p = path[i]
    const key = `${p.row}-${p.col}`

    // Check for revisit violation
    if (seen.has(key)) return "Oops! You can't revisit cells."
    seen.add(key)

    // Check sequential numbers violation
    const num = positionToNumber.get(key)
    if (num !== undefined) {
      if (num !== currentMax + 1) return "Oops! Follow the numbers in order."
      currentMax = num
    }

    // Check adjacency and walls violation for move i-1 -> i
    if (i > 0) {
      const prev = path[i - 1]
      if (!isOrthogonalNeighbor(prev, p)) return "Oops! You can only move to adjacent cells."
      if (hasWallBetween(puzzle, prev, p)) return "Oops! You can't cross walls."
    }
  }

  return undefined
}


