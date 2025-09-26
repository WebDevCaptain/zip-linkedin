import React from 'react'
import type { PuzzleData, WallDirection } from '../../types/puzzle'
import type { CellPosition } from '../../hooks/useGameState'

interface GridProps {
  puzzle: PuzzleData
  path?: CellPosition[]
  onCellPointerDown?: (row: number, col: number) => void
  onCellPointerEnter?: (row: number, col: number) => void
}

function getWallKey(row: number, col: number, direction: WallDirection): string {
  return `${row}-${col}-${direction}`
}

export default function Grid({ puzzle, path = [], onCellPointerDown, onCellPointerEnter }: GridProps): React.ReactElement {
  const { rows, cols } = puzzle.gridSize

  const wallSet = new Set(puzzle.walls.map(w => getWallKey(w.row, w.col, w.direction)))
  const visitedSet = new Set(path.map(p => `${p.row}-${p.col}`))

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 0,
        border: '2px solid #222',
        width: 'min(92vmin, 640px)',
        maxWidth: '100%',
        userSelect: 'none',
        touchAction: 'none',
      }}
      aria-label={`Grid ${rows} by ${cols}`}
      role="grid"
      tabIndex={0}
      data-testid="game-grid"
    >
      {Array.from({ length: rows * cols }).map((_, index) => {
        const row = Math.floor(index / cols)
        const col = index % cols
        const numbered = puzzle.numberedCells.find(c => c.row === row && c.col === col)
        const isVisited = visitedSet.has(`${row}-${col}`)

        const hasTopWall = wallSet.has(getWallKey(row, col, 'top'))
        const hasRightWall = wallSet.has(getWallKey(row, col, 'right'))
        const hasBottomWall = wallSet.has(getWallKey(row, col, 'bottom'))
        const hasLeftWall = wallSet.has(getWallKey(row, col, 'left'))

        return (
          <div
            key={`${row}-${col}`}
            style={{
              width: '100%',
              aspectRatio: '1 / 1',
              boxSizing: 'border-box',
              borderRight: hasRightWall ? '4px solid #000' : '1px solid #ccc',
              borderBottom: hasBottomWall ? '4px solid #000' : '1px solid #ccc',
              borderLeft: hasLeftWall ? '4px solid #000' : undefined,
              borderTop: hasTopWall ? '4px solid #000' : undefined,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: numbered ? 700 : 400,
              fontSize: numbered ? 18 : 14,
              background: isVisited ? '#e6f0ff' : undefined,
            }}
            role="gridcell"
            aria-label={`r${row + 1} c${col + 1}${numbered ? ` number ${numbered.number}` : ''}`}
            aria-selected={isVisited}
            data-row={row}
            data-col={col}
            onPointerDown={onCellPointerDown ? () => onCellPointerDown(row, col) : undefined}
            onPointerEnter={onCellPointerEnter ? () => onCellPointerEnter(row, col) : undefined}
          >
            {numbered ? numbered.number : ''}
          </div>
        )
      })}
    </div>
  )
}
