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
  hintCell?: CellPosition
  hintDirection?: 'up' | 'down' | 'left' | 'right'
  hintMessage?: string
  errorMessage?: string
}

export function useGameState(puzzle: PuzzleData) {
  const [path, setPath] = useState<CellPosition[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [startCell, setStartCell] = useState<CellPosition | undefined>(undefined)
  const [hintCell, setHintCell] = useState<CellPosition | undefined>(undefined)
  const [hintDirection, setHintDirection] = useState<'up' | 'down' | 'left' | 'right' | undefined>(undefined)
  const [hintMessage, setHintMessage] = useState<string | undefined>(undefined)
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined)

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
    hintCell,
    hintDirection,
    hintMessage,
    errorMessage,
    numberedByNumber,
    positionToNumber,
    setPath,
    setIsDrawing,
    setStartCell,
    setHintCell,
    setHintDirection,
    setHintMessage,
    setErrorMessage,
  } as const
}
