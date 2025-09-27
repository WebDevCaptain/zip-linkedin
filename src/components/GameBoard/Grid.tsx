import React from 'react'
import type { PuzzleData, WallDirection } from '../../types/puzzle'
import type { CellPosition } from '../../hooks/useGameState'

interface GridProps {
  puzzle: PuzzleData
  path?: CellPosition[]
  hintCell?: CellPosition
  hintDirection?: 'up' | 'down' | 'left' | 'right'
  onCellPointerDown?: (row: number, col: number) => void
  onCellPointerEnter?: (row: number, col: number) => void
}

interface PathSegmentProps {
  isInPath: boolean
  pathIndex: number
  pathLength: number
  isStart: boolean
  isEnd: boolean
  connections: {
    top: boolean
    right: boolean
    bottom: boolean
    left: boolean
  }
}

function PathSegment({ isInPath, pathIndex, pathLength, isStart: _isStart, isEnd: _isEnd, connections }: PathSegmentProps): React.ReactElement | null {
  if (!isInPath) return null

  // Create gradient from green to blue like in the reference screenshot
  const progress = pathLength > 1 ? pathIndex / (pathLength - 1) : 0

  const getPathStyle = (progress: number) => {
    const green = Math.max(0, 255 - progress * 255)
    const blue = Math.min(255, progress * 255)
    return {
      backgroundColor: `rgb(${Math.floor(green * 0.6)}, ${Math.floor(200 + progress * 55)}, ${Math.floor(blue * 0.8 + 150)})`
    }
  }

  const pathStyle = getPathStyle(progress)

  return (
    <>
      {/* Main cell fill - clean rectangular fill */}
      <div
        className="absolute inset-3"
        style={pathStyle}
      />

      {/* Clean, straight pipe connections - no rounded edges on connecting sides */}
      {connections.top && (
        <div
          className="absolute top-0 left-3 right-3 h-3"
          style={pathStyle}
        />
      )}
      {connections.right && (
        <div
          className="absolute right-0 top-3 bottom-3 w-3"
          style={pathStyle}
        />
      )}
      {connections.bottom && (
        <div
          className="absolute bottom-0 left-3 right-3 h-3"
          style={pathStyle}
        />
      )}
      {connections.left && (
        <div
          className="absolute left-0 top-3 bottom-3 w-3"
          style={pathStyle}
        />
      )}
    </>
  )
}

function getWallKey(row: number, col: number, direction: WallDirection): string {
  return `${row}-${col}-${direction}`
}

export default function Grid({ puzzle, path = [], hintCell, hintDirection, onCellPointerDown, onCellPointerEnter }: GridProps): React.ReactElement {
  const { rows, cols } = puzzle.gridSize

  const wallSet = new Set(puzzle.walls.map(w => getWallKey(w.row, w.col, w.direction)))
  const visitedSet = new Set(path.map(p => `${p.row}-${p.col}`))
  const pathMap = new Map(path.map((p, index) => [`${p.row}-${p.col}`, index]))

  // Helper function to get connections for each cell in the path
  const getConnections = (row: number, col: number, pathIndex: number) => {
    const prev = pathIndex > 0 ? path[pathIndex - 1] : null
    const next = pathIndex < path.length - 1 ? path[pathIndex + 1] : null

    return {
      top: Boolean((prev && prev.row === row - 1 && prev.col === col) || (next && next.row === row - 1 && next.col === col)),
      right: Boolean((prev && prev.row === row && prev.col === col + 1) || (next && next.row === row && next.col === col + 1)),
      bottom: Boolean((prev && prev.row === row + 1 && prev.col === col) || (next && next.row === row + 1 && next.col === col)),
      left: Boolean((prev && prev.row === row && prev.col === col - 1) || (next && next.row === row && next.col === col - 1)),
    }
  }

  return (
    <div className="bg-gradient-to-br from-pink-300 via-pink-200 to-pink-100 rounded-2xl sm:rounded-3xl p-3 sm:p-4 md:p-6 shadow-2xl">
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, min(12vw, 80px))`,
          gridTemplateRows: `repeat(${rows}, min(12vw, 80px))`,
          gap: '2px',
          width: 'fit-content',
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
          const pathIndex = pathMap.get(`${row}-${col}`) ?? -1
          const isInPath = pathIndex >= 0
          const connections = isInPath ? getConnections(row, col, pathIndex) : { top: false, right: false, bottom: false, left: false }
          const isHintCell = hintCell && hintCell.row === row && hintCell.col === col

          const hasTopWall = wallSet.has(getWallKey(row, col, 'top'))
          const hasRightWall = wallSet.has(getWallKey(row, col, 'right'))
          const hasBottomWall = wallSet.has(getWallKey(row, col, 'bottom'))
          const hasLeftWall = wallSet.has(getWallKey(row, col, 'left'))

          // Cell background based on state
          let cellBgClass = 'bg-pink-100'
          if (isInPath || isHintCell) {
            cellBgClass = 'bg-transparent'
          }

          return (
            <div
              key={`${row}-${col}`}
              className={`
                w-full h-full relative flex items-center justify-center cursor-pointer
                transition-all duration-200 ${cellBgClass}
                ${hasTopWall ? 'border-t-8 border-t-black' : ''}
                ${hasRightWall ? 'border-r-8 border-r-black' : ''}
                ${hasBottomWall ? 'border-b-8 border-b-black' : ''}
                ${hasLeftWall ? 'border-l-8 border-l-black' : ''}
              `}
              role="gridcell"
              aria-label={`r${row + 1} c${col + 1}${numbered ? ` number ${numbered.number}` : ''}`}
              aria-selected={isVisited}
              data-row={row}
              data-col={col}
              onPointerDown={onCellPointerDown ? () => onCellPointerDown(row, col) : undefined}
              onPointerEnter={onCellPointerEnter ? () => onCellPointerEnter(row, col) : undefined}
              style={{
                touchAction: 'none',
              }}
            >
              {/* Path segment rendering */}
              <PathSegment
                isInPath={isInPath}
                pathIndex={pathIndex}
                pathLength={path.length}
                isStart={pathIndex === 0}
                isEnd={pathIndex === path.length - 1}
                connections={connections}
              />

              {/* Numbered cells */}
              {numbered && (
                <div className="w-8 h-8 bg-black text-white font-bold text-sm rounded-full flex items-center justify-center z-20 shadow-lg relative">
                  {numbered.number}
                </div>
              )}

              {/* Hint cell background and arrow */}
              {isHintCell && (
                <div className="absolute inset-1 bg-red-500 rounded-full flex items-center justify-center z-10">
                  {hintDirection && (
                    <div className="text-white text-2xl font-bold">
                      {hintDirection === 'up' && '↑'}
                      {hintDirection === 'down' && '↓'}
                      {hintDirection === 'left' && '←'}
                      {hintDirection === 'right' && '→'}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}