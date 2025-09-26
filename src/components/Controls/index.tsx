import React from 'react'

interface ControlsProps {
  onUndo: () => void
  onClear: () => void
  onHint?: () => void
}

export default function Controls({ onUndo, onClear, onHint }: ControlsProps): React.ReactElement {
  return (
    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
      <button type="button" onClick={onUndo}>Undo</button>
      <button type="button" onClick={onClear}>Clear</button>
      {onHint ? <button type="button" onClick={onHint}>Hint</button> : null}
    </div>
  )
}
