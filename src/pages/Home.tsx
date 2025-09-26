import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(): React.ReactElement {
  return (
    <section>
      <h2>Welcome to Zip</h2>
      <p>Draw a single continuous path through the grid and connect numbers in order.</p>
      <Link to="/play">Start Playing →</Link>
    </section>
  )
}


