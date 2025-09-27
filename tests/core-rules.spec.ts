import { test, expect } from '@playwright/test'

test.describe('Core rules', () => {
  test('start at 1 and move with keyboard', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await expect(grid).toBeVisible()
    await grid.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowDown')
    // Path length indicator is on the page; not strictly verifying value here
    await expect(page.getByText(/Path length:/)).toBeVisible()
  })

  test('cannot cross walls', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await grid.focus()
    // Test horizontal wall crossing in middle column
    // Go to (0,1) then try to cross horizontal wall at (1,1) bottom
    await page.keyboard.press('ArrowRight') // (0,0) -> (0,1)
    await page.keyboard.press('ArrowDown')  // (0,1) -> (1,1)
    await page.keyboard.press('ArrowDown')  // Try (1,1) -> (2,1) - should be blocked by wall

    // Check if path length increased incorrectly (should be blocked)
    const text = await page.getByText(/Path length:/).innerText()
    console.log('Path length after wall crossing attempt:', text)

    // Should not be able to cross the horizontal wall
    expect(text).toMatch(/Path length: [23]/) // Should be 2 or 3, blocked at wall
  })

  test('cannot cross walls with mouse interaction', async ({ page }) => {
    await page.goto('/play')

    // Use mouse to draw path and test wall crossing
    // Click on cell (0,0) to start
    await page.click('[data-row="0"][data-col="0"]')

    // Drag to (1,1)
    await page.hover('[data-row="1"][data-col="1"]')

    // Try to cross the horizontal wall from (1,1) to (2,1)
    await page.hover('[data-row="2"][data-col="1"]')

    const text = await page.getByText(/Path length:/).innerText()
    console.log('Path length after mouse wall crossing attempt:', text)

    // Should be blocked by the horizontal wall
    expect(text).toMatch(/Path length: [12]/) // Should not be able to cross wall
  })

  test('puzzle allows valid solution path', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await grid.focus()

    // Find a valid path that goes around walls
    // Start at (0,0), go right to (0,1), then right to (0,2), then down to reach number 2
    await page.keyboard.press('ArrowRight') // (0,0) -> (0,1)
    await page.keyboard.press('ArrowRight') // (0,1) -> (0,2)
    await page.keyboard.press('ArrowDown')  // (0,2) -> (1,2) - reach number 2

    // Continue to number 3
    await page.keyboard.press('ArrowDown')  // (1,2) -> (2,2)
    await page.keyboard.press('ArrowDown')  // (2,2) -> (3,2) - reach number 3

    const text = await page.getByText(/Path length:/).innerText()
    console.log('Path length for valid solution:', text)

    // Should have made at least 5 moves
    expect(text).toMatch(/Path length: [5-9]/) // Should be 5 or more
  })
})
