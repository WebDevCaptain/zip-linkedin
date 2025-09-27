import React from 'react'

interface ControlsProps {
  onUndo: () => void
  onClear: () => void
  onHint?: () => void
}

export default function Controls({ onUndo, onHint }: ControlsProps): React.ReactElement {
  return (
    <div className="flex justify-center gap-6 mt-8">
      <button
        type="button"
        onClick={onUndo}
        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-12 py-4 rounded-full font-semibold transition-all duration-200 min-w-[120px] shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        Undo
      </button>
      {onHint && (
        <button
          type="button"
          onClick={onHint}
          className="bg-yellow-300 hover:bg-yellow-400 text-gray-800 px-12 py-4 rounded-full font-semibold transition-all duration-200 min-w-[120px] shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Hint
        </button>
      )}
    </div>
  )
}
