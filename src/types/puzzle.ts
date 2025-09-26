export type WallDirection = 'top' | 'right' | 'bottom' | 'left'

export interface GridSize {
  rows: number
  cols: number
}

export interface NumberedCell {
  row: number
  col: number
  number: number
}

export interface WallSegment {
  row: number
  col: number
  direction: WallDirection
}

export interface PuzzleData {
  id: string
  difficulty: 'easy' | 'medium' | 'hard'
  gridSize: GridSize
  numberedCells: NumberedCell[]
  walls: WallSegment[]
}


