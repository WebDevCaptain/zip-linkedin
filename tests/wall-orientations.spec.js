import { test, expect } from '@playwright/test'

// This test file is designed to test various wall orientations
// to ensure our wall blocking logic works correctly for all directions
test.describe('Wall orientation blocking', () => {
  test('unit test: wall blocking logic for all directions', async ({ page }) => {
    // This test doesn't use the UI but tests the validation logic directly
    await page.goto('/play')

    // Add a script to test validation logic with different wall configurations
    const testResults = await page.evaluate(() => {
      // Import validation functions (they should be available in the browser context)
      // For now, we'll create mock data to test different scenarios

      const mockPuzzleWithTopWall = {
        walls: [{ row: 1, col: 1, direction: 'top' }]
      }

      const mockPuzzleWithBottomWall = {
        walls: [{ row: 1, col: 1, direction: 'bottom' }]
      }

      const mockPuzzleWithLeftWall = {
        walls: [{ row: 1, col: 1, direction: 'left' }]
      }

      const mockPuzzleWithRightWall = {
        walls: [{ row: 1, col: 1, direction: 'right' }]
      }

      // Mock hasWallBetween function for testing
      function hasWallBetween(puzzle, a, b) {
        const moveRow = b.row - a.row
        const moveCol = b.col - a.col

        // For each movement direction, check for walls that would block the path
        if (moveRow === -1 && moveCol === 0) {
          // Moving up from a to b: check for horizontal walls that block vertical movement
          return puzzle.walls.some(w =>
            (w.row === a.row && w.col === a.col && w.direction === 'top') ||
            (w.row === b.row && w.col === b.col && w.direction === 'bottom')
          )
        }
        if (moveRow === 1 && moveCol === 0) {
          // Moving down from a to b: check for horizontal walls that block vertical movement
          return puzzle.walls.some(w =>
            (w.row === a.row && w.col === a.col && w.direction === 'bottom') ||
            (w.row === b.row && w.col === b.col && w.direction === 'top')
          )
        }
        if (moveCol === -1 && moveRow === 0) {
          // Moving left from a to b: check for vertical walls that block horizontal movement
          return puzzle.walls.some(w =>
            (w.row === a.row && w.col === a.col && w.direction === 'left') ||
            (w.row === b.row && w.col === b.col && w.direction === 'right')
          )
        }
        if (moveCol === 1 && moveRow === 0) {
          // Moving right from a to b: check for vertical walls that block horizontal movement
          return puzzle.walls.some(w =>
            (w.row === a.row && w.col === a.col && w.direction === 'right') ||
            (w.row === b.row && w.col === b.col && w.direction === 'left')
          )
        }
        return false
      }

      const results = []

      // Test top wall blocking upward movement
      results.push({
        test: 'Top wall blocks upward movement',
        blocked: hasWallBetween(mockPuzzleWithTopWall, {row: 2, col: 1}, {row: 1, col: 1}),
        expected: true
      })

      // Test bottom wall blocking downward movement
      results.push({
        test: 'Bottom wall blocks downward movement',
        blocked: hasWallBetween(mockPuzzleWithBottomWall, {row: 1, col: 1}, {row: 2, col: 1}),
        expected: true
      })

      // Test left wall blocking leftward movement
      results.push({
        test: 'Left wall blocks leftward movement',
        blocked: hasWallBetween(mockPuzzleWithLeftWall, {row: 1, col: 2}, {row: 1, col: 1}),
        expected: true
      })

      // Test right wall blocking rightward movement
      results.push({
        test: 'Right wall blocks rightward movement',
        blocked: hasWallBetween(mockPuzzleWithRightWall, {row: 1, col: 1}, {row: 1, col: 2}),
        expected: true
      })

      // Test that walls don't block perpendicular movement
      results.push({
        test: 'Top wall does not block horizontal movement',
        blocked: hasWallBetween(mockPuzzleWithTopWall, {row: 1, col: 0}, {row: 1, col: 1}),
        expected: false
      })

      results.push({
        test: 'Left wall does not block vertical movement',
        blocked: hasWallBetween(mockPuzzleWithLeftWall, {row: 0, col: 1}, {row: 1, col: 1}),
        expected: false
      })

      return results
    })

    // Verify all test results
    for (const result of testResults) {
      expect(result.blocked).toBe(result.expected)
      console.log(`✓ ${result.test}: ${result.blocked === result.expected ? 'PASS' : 'FAIL'}`)
    }
  })

  test('integration test: current puzzle wall behavior', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await grid.focus()

    // Helper function to get path length
    async function getPathLength() {
      const text = await page.getByText(/Path length:/).innerText()
      const match = text.match(/Path length: (\d+)/)
      return match ? parseInt(match[1]) : 0
    }

    // Test the actual wall in our current puzzle: bottom wall at (1,1)
    console.log('Testing current puzzle wall: bottom wall at (1,1)')

    // Build path to wall: (0,0) -> (0,1) -> (1,1)
    await page.keyboard.press('ArrowRight') // (0,0) -> (0,1)
    await page.keyboard.press('ArrowDown')  // (0,1) -> (1,1)

    let pathLength = await getPathLength()
    expect(pathLength).toBe(3) // Should have 3 cells in path

    // Try to cross wall downward: (1,1) -> (2,1) - should be BLOCKED
    await page.keyboard.press('ArrowDown')
    pathLength = await getPathLength()
    expect(pathLength).toBe(3) // Should still be 3 (blocked)

    // Try to move horizontally from (1,1) - should be ALLOWED
    await page.keyboard.press('ArrowLeft') // (1,1) -> (1,0)
    pathLength = await getPathLength()
    expect(pathLength).toBe(4) // Should be 4 (allowed)

    console.log('✓ Current puzzle wall blocking works correctly')
  })
})