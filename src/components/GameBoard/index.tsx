import React, { useCallback } from 'react'
import type { PuzzleData } from '../../types/puzzle'
import Grid from './Grid'
import { useGameState } from '../../hooks/useGameState'

interface GameBoardProps {
  puzzle: PuzzleData
}

export default function GameBoard({ puzzle }: GameBoardProps): React.ReactElement {
  const game = useGameState(puzzle)

  const handlePointerDown = useCallback((row: number, col: number) => {
    // Must start on number 1 if present
    const start1 = game.numberedByNumber.get(1)
    if (start1 && (start1.row !== row || start1.col !== col)) return
    game.setIsDrawing(true)
    game.setPath([{ row, col }])
    game.setStartCell({ row, col })
  }, [game])

  const handlePointerEnter = useCallback((row: number, col: number) => {
    if (!game.isDrawing) return
    const last = game.path[game.path.length - 1]
    if (!last) return
    if (last.row === row && last.col === col) return
    // Prevent revisiting cells for now (backtracking to erase will be implemented later)
    const visited = new Set(game.path.map(p => `${p.row}-${p.col}`))
    if (visited.has(`${row}-${col}`)) return
    const dRow = Math.abs(last.row - row)
    const dCol = Math.abs(last.col - col)
    // Only allow orthogonal single-step moves
    if (!((dRow === 1 && dCol === 0) || (dRow === 0 && dCol === 1))) return
    // TODO: block crossing walls in a later task
    game.setPath(prev => [...prev, { row, col }])
  }, [game])

  const handlePointerUp = useCallback(() => {
    game.setIsDrawing(false)
  }, [game])

  return (
    <div>
      <div
        onPointerUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
      >
        <Grid
          puzzle={puzzle}
          path={game.path}
          onCellPointerDown={handlePointerDown}
          onCellPointerEnter={handlePointerEnter}
        />
      </div>
      <div style={{ marginTop: 12, fontSize: 12, color: '#555' }}>
        Path length: {game.path.length}
      </div>
    </div>
  )
}


