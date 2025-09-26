import { useMemo, useState } from 'react'
import type { PuzzleData } from '../types/puzzle'

export interface CellPosition {
  row: number
  col: number
}

export interface GameState {
  path: CellPosition[]
  isDrawing: boolean
  startCell?: CellPosition
}

export function useGameState(puzzle: PuzzleData) {
  const [path, setPath] = useState<CellPosition[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [startCell, setStartCell] = useState<CellPosition | undefined>(undefined)

  const numberedByNumber = useMemo(() => {
    const map = new Map<number, CellPosition>()
    for (const n of puzzle.numberedCells) {
      map.set(n.number, { row: n.row, col: n.col })
    }
    return map
  }, [puzzle])

  const positionToNumber = useMemo(() => {
    const map = new Map<string, number>()
    for (const n of puzzle.numberedCells) {
      map.set(`${n.row}-${n.col}`, n.number)
    }
    return map
  }, [puzzle])

  return {
    path,
    isDrawing,
    startCell,
    numberedByNumber,
    positionToNumber,
    setPath,
    setIsDrawing,
    setStartCell,
  } as const
}
