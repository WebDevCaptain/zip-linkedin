import React from 'react'

interface ControlsProps {
  onUndo: () => void
  onClear: () => void
  onHint?: () => void
  hintDisabled?: boolean
}

export default function Controls({ onUndo, onHint, hintDisabled }: ControlsProps): React.ReactElement {
  return (
    <div className="flex justify-center gap-2 sm:gap-3 mt-3 sm:mt-4">
      <button
        type="button"
        onClick={onUndo}
        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 sm:px-6 py-2 rounded-full font-medium transition-all duration-200 min-w-[70px] sm:min-w-[80px] shadow-sm hover:shadow-md text-xs sm:text-sm"
      >
        Undo
      </button>
      {onHint && (
        <button
          type="button"
          onClick={onHint}
          disabled={hintDisabled}
          className={`relative overflow-hidden text-gray-800 px-4 sm:px-6 py-2 rounded-full font-medium transition-all duration-200 min-w-[70px] sm:min-w-[80px] shadow-sm text-xs sm:text-sm ${
            hintDisabled
              ? 'bg-gray-200 cursor-not-allowed'
              : 'bg-yellow-300 hover:bg-yellow-400 hover:shadow-md'
          }`}
        >
          <span className="relative z-10">Hint</span>
          {hintDisabled && (
            <div
              className="absolute top-0 left-0 h-full bg-yellow-400 transition-all duration-2000 ease-linear"
              style={{
                width: '100%',
                animation: 'progressBar 2s linear forwards'
              }}
            />
          )}
        </button>
      )}
    </div>
  )
}
