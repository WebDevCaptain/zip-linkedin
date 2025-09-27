import { test, expect } from '@playwright/test'

test.describe('Core rules', () => {
  test('start at 1 and move with keyboard', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await expect(grid).toBeVisible()
    await grid.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowDown')
    // Check that the timer is running (indicates game is active)
    await expect(page.locator('div.flex.items-center.gap-2.text-lg')).toBeVisible()
  })

  test('cannot cross walls', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await grid.focus()

    // Count main path elements before wall crossing attempt
    let pathSegmentsBefore = await page.locator('.absolute.inset-3').count()

    // Test horizontal wall crossing in middle column
    // Go to (0,1) then try to cross horizontal wall at (1,1) bottom
    await page.keyboard.press('ArrowRight') // (0,0) -> (0,1)
    await page.keyboard.press('ArrowDown')  // (0,1) -> (1,1)

    pathSegmentsBefore = await page.locator('.absolute.inset-3').count()

    await page.keyboard.press('ArrowDown')  // Try (1,1) -> (2,1) - should be blocked by wall

    // Check if path segments increased (should be blocked)
    const pathSegmentsAfter = await page.locator('.absolute.inset-3').count()
    console.log('Path segments before wall:', pathSegmentsBefore, 'after wall:', pathSegmentsAfter)

    // Should not be able to cross the horizontal wall (path shouldn't grow)
    expect(pathSegmentsAfter).toBe(pathSegmentsBefore)
  })

  test('cannot cross walls with mouse interaction', async ({ page }) => {
    await page.goto('/play')

    // Use mouse to draw path and test wall crossing
    // Click on cell (0,0) to start
    await page.click('[data-row="0"][data-col="0"]')

    // Drag to (1,1)
    await page.hover('[data-row="1"][data-col="1"]')

    const pathSegmentsBefore = await page.locator('.absolute.inset-3').count()

    // Try to cross the horizontal wall from (1,1) to (2,1)
    await page.hover('[data-row="2"][data-col="1"]')

    const pathSegmentsAfter = await page.locator('.absolute.inset-3').count()
    console.log('Path segments before wall (mouse):', pathSegmentsBefore, 'after wall:', pathSegmentsAfter)

    // Should be blocked by the horizontal wall
    expect(pathSegmentsAfter).toBe(pathSegmentsBefore)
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

    const pathSegments = await page.locator('.absolute.inset-3').count()
    console.log('Path segments for valid solution:', pathSegments)

    // Should have made at least 5 moves (path segments should be visible)
    expect(pathSegments).toBeGreaterThanOrEqual(5)
  })
})
