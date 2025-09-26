import React, { useCallback } from 'react'
import type { PuzzleData } from '../../types/puzzle'
import Grid from './Grid'
import { useGameState } from '../../hooks/useGameState'
import Controls from '../Controls'
import { findFirstInvalidIndex, isMoveValid, maxVisitedNumber } from '../../utils/validation'
import { formatMs, useTimer } from '../../hooks/useTimer'
import { isComplete } from '../../utils/completion'
import { getBestTime, saveBestTime } from '../../utils/storage'

interface GameBoardProps {
  puzzle: PuzzleData
}

export default function GameBoard({ puzzle }: GameBoardProps): React.ReactElement {
  const game = useGameState(puzzle)
  const timer = useTimer(game.path.length > 0)
  const bestTime = getBestTime(puzzle.id)

  const handlePointerDown = useCallback((row: number, col: number) => {
    // Must start on number 1 if present
    const start1 = game.numberedByNumber.get(1)
    if (start1 && (start1.row !== row || start1.col !== col)) return
    game.setIsDrawing(true)
    // If re-entering an existing path cell while drawing backwards, trim to that point
    const idx = game.path.findIndex(p => p.row === row && p.col === col)
    if (idx >= 0) {
      game.setPath(prev => prev.slice(0, idx + 1))
    } else {
      game.setPath([{ row, col }])
    }
    game.setStartCell({ row, col })
  }, [game])

  const handlePointerEnter = useCallback((row: number, col: number) => {
    if (!game.isDrawing) return
    const last = game.path[game.path.length - 1]
    if (!last) return
    if (last.row === row && last.col === col) return
    // Allow drag-back erase when entering an already visited cell: trim path
    const existingIndex = game.path.findIndex(p => p.row === row && p.col === col)
    if (existingIndex >= 0) {
      game.setPath(prev => prev.slice(0, existingIndex + 1))
      return
    }
    const dRow = Math.abs(last.row - row)
    const dCol = Math.abs(last.col - col)
    // Only allow orthogonal single-step moves
    if (!((dRow === 1 && dCol === 0) || (dRow === 0 && dCol === 1))) return
    // Centralized move validation
    if (!isMoveValid(puzzle, game.path, { row, col }, game.positionToNumber)) return
    game.setPath(prev => [...prev, { row, col }])
  }, [game])

  const handlePointerUp = useCallback(() => {
    game.setIsDrawing(false)
  }, [game])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = game.path[game.path.length - 1] ?? game.numberedByNumber.get(1)
    if (!last) return
    let next = last
    if (e.key === 'ArrowUp') next = { row: last.row - 1, col: last.col }
    if (e.key === 'ArrowDown') next = { row: last.row + 1, col: last.col }
    if (e.key === 'ArrowLeft') next = { row: last.row, col: last.col - 1 }
    if (e.key === 'ArrowRight') next = { row: last.row, col: last.col + 1 }
    if (next === last) return
    if (next.row < 0 || next.col < 0 || next.row >= puzzle.gridSize.rows || next.col >= puzzle.gridSize.cols) return
    const pathBefore = game.path.length === 0 ? [last] : game.path
    if (isMoveValid(puzzle, pathBefore, next, game.positionToNumber)) {
      if (game.path.length === 0) {
        game.setPath([next])
      } else {
        game.setPath(prev => [...prev, next])
      }
    }
  }, [game, puzzle])

  return (
    <div>
      <div
        onPointerUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <Grid
          puzzle={puzzle}
          path={game.path}
          onCellPointerDown={handlePointerDown}
          onCellPointerEnter={handlePointerEnter}
        />
      </div>
      <div style={{ marginTop: 12, fontSize: 12, color: '#555' }}>
        Path length: {game.path.length} · Time: {formatMs(timer.elapsedMs)}
        {(() => {
          // Simple inline validation indicators
          const hasDuplicates = new Set(game.path.map(p => `${p.row}-${p.col}`)).size !== game.path.length
          return (
            <>
              {' '}·{' '}
              <span aria-live="polite" style={{ color: hasDuplicates ? '#d32f2f' : '#2e7d32' }}>
                {hasDuplicates ? 'Invalid: revisit' : 'No revisit'}
              </span>
            </>
          )
        })()}
      </div>
      <Controls
        onUndo={() => {
          if (game.path.length > 0) {
            game.setPath(prev => prev.slice(0, -1))
          }
        }}
        onClear={() => {
          game.setPath([])
          game.setIsDrawing(false)
          game.setStartCell(undefined)
        }}
        onHint={() => {
          // Erase to first mistake and suggest next step if available
          const badIdx = findFirstInvalidIndex(puzzle, game.path, game.positionToNumber)
          if (badIdx >= 0) {
            game.setPath(prev => prev.slice(0, badIdx))
            return
          }
          // Suggest next step: neighboring cell that is valid from current end
          const last = game.path[game.path.length - 1]
          if (!last) return
          const neighbors = [
            { row: last.row - 1, col: last.col },
            { row: last.row + 1, col: last.col },
            { row: last.row, col: last.col - 1 },
            { row: last.row, col: last.col + 1 },
          ].filter(n => n.row >= 0 && n.row < puzzle.gridSize.rows && n.col >= 0 && n.col < puzzle.gridSize.cols)
          const next = neighbors.find(n => isMoveValid(puzzle, game.path, n, game.positionToNumber))
          if (next) {
            game.setPath(prev => [...prev, next])
          }
        }}
      />
      {isComplete(puzzle, game.path) ? (
        <div role="status" style={{ marginTop: 12, color: '#2e7d32', fontWeight: 600 }}>
          Puzzle complete! Time: {formatMs(timer.elapsedMs)}
        </div>
      ) : null}
      {/* Persist best time when complete */}
      {isComplete(puzzle, game.path) ? (saveBestTime(puzzle.id, timer.elapsedMs), null) : null}
      {bestTime !== undefined ? (
        <div style={{ marginTop: 4, fontSize: 12 }}>Best: {formatMs(bestTime)}</div>
      ) : null}
    </div>
  )
}


