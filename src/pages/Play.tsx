import React from 'react'
import { samplePuzzle } from '../data/puzzles'
import GameBoard from '../components/GameBoard'

export default function Play(): React.ReactElement {
  return (
    <section>
      <h2>Play</h2>
      <GameBoard puzzle={samplePuzzle} />
    </section>
  )
}


