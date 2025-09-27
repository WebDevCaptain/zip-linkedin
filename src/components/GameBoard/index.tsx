import React, { useCallback, useEffect } from 'react'
import type { PuzzleData } from '../../types/puzzle'
import Grid from './Grid'
import { useGameState } from '../../hooks/useGameState'
import Controls from '../Controls'
import { findFirstInvalidIndex, isMoveValid, getPathViolation } from '../../utils/validation'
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

  // Clear hints when user interacts
  const clearHints = useCallback(() => {
    game.setHintCell(undefined)
    game.setHintDirection(undefined)
    game.setHintMessage(undefined)
  }, [game])

  // Auto-clear hints after 3 seconds
  useEffect(() => {
    if (game.hintCell) {
      const timer = window.setTimeout(() => {
        clearHints()
      }, 3000)
      return () => window.clearTimeout(timer)
    }
  }, [game.hintCell, clearHints])

  // Check for rule violations whenever path changes
  useEffect(() => {
    const violation = getPathViolation(puzzle, game.path, game.positionToNumber)
    game.setErrorMessage(violation)
  }, [game, puzzle])

  const handlePointerDown = useCallback((row: number, col: number) => {
    clearHints() // Clear hints when user starts drawing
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
  }, [game, clearHints])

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
  }, [game, puzzle])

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
        game.setPath([last, next])
      } else {
        game.setPath(prev => [...prev, next])
      }
    }
  }, [game, puzzle])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Timer and Puzzle Label */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <span>⏱</span>
          <span>{formatMs(timer.elapsedMs)}</span>
        </div>
        <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
          <span className="text-gray-700 font-medium">Bonus Puzzle</span>
        </div>
      </div>

      {/* Game Grid */}
      <div
        onPointerUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="mb-6"
      >
        <Grid
          puzzle={puzzle}
          path={game.path}
          hintCell={game.hintCell}
          hintDirection={game.hintDirection}
          onCellPointerDown={handlePointerDown}
          onCellPointerEnter={handlePointerEnter}
        />
      </div>

      {/* Controls */}
      <Controls
        onUndo={() => {
          clearHints() // Clear hints when user undoes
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
          // Clear any existing hint first
          game.setHintCell(undefined)
          game.setHintDirection(undefined)
          game.setHintMessage(undefined)

          // Erase to first mistake and suggest next step if available
          const badIdx = findFirstInvalidIndex(puzzle, game.path, game.positionToNumber)
          if (badIdx >= 0) {
            game.setPath(prev => prev.slice(0, badIdx))
            game.setHintMessage("Fixed invalid moves in your path!")
            return
          }

          // Suggest next step: neighboring cell that is valid from current end
          const last = game.path[game.path.length - 1]
          if (!last) {
            game.setHintMessage("Start by clicking on number 1!")
            return
          }

          const neighbors = [
            { cell: { row: last.row - 1, col: last.col }, direction: 'up' as const },
            { cell: { row: last.row + 1, col: last.col }, direction: 'down' as const },
            { cell: { row: last.row, col: last.col - 1 }, direction: 'left' as const },
            { cell: { row: last.row, col: last.col + 1 }, direction: 'right' as const },
          ].filter(n => n.cell.row >= 0 && n.cell.row < puzzle.gridSize.rows && n.cell.col >= 0 && n.cell.col < puzzle.gridSize.cols)

          const validMove = neighbors.find(n => isMoveValid(puzzle, game.path, n.cell, game.positionToNumber))
          if (validMove) {
            game.setPath(prev => [...prev, validMove.cell])
            game.setHintCell(validMove.cell)
            game.setHintDirection(validMove.direction)
            game.setHintMessage("We've extended your path!")
          } else {
            game.setHintMessage("No valid moves available. Try undoing some steps!")
          }
        }}
      />

      {/* Game status and stats */}
      <div className="text-center space-y-2 mt-6">
        <div className="text-sm text-gray-600">
          Path length: {game.path.length} · Time: {formatMs(timer.elapsedMs)}
          {(() => {
            // Simple inline validation indicators
            const hasDuplicates = new Set(game.path.map(p => `${p.row}-${p.col}`)).size !== game.path.length
            return (
              <>
                {' '}·{' '}
                <span aria-live="polite" className={hasDuplicates ? 'text-red-600' : 'text-green-600'}>
                  {hasDuplicates ? 'Invalid: revisit' : 'No revisit'}
                </span>
              </>
            )
          })()}
        </div>

        {bestTime !== undefined && (
          <div className="text-xs text-gray-500">
            Best: {formatMs(bestTime)}
          </div>
        )}

        {isComplete(puzzle, game.path) && (
          <div role="status" className="text-green-600 font-semibold">
            Puzzle complete! Time: {formatMs(timer.elapsedMs)}
          </div>
        )}
      </div>

      {/* Hint message */}
      {game.hintMessage && (
        <div className="text-center text-gray-700 font-medium mt-4 max-w-md">
          {game.hintMessage}
        </div>
      )}

      {/* Error message */}
      {game.errorMessage && (
        <div className="mt-4 mx-auto max-w-md">
          <div className="border-2 border-red-500 rounded-lg px-4 py-3 text-center text-gray-800 font-medium bg-white shadow-sm">
            {game.errorMessage}
          </div>
        </div>
      )}

      {/* Persist best time when complete */}
      {isComplete(puzzle, game.path) && (saveBestTime(puzzle.id, timer.elapsedMs), null)}
    </div>
  )
}

