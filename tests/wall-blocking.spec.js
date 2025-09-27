import { test, expect } from '@playwright/test'

test.describe('Wall blocking functionality', () => {
  test('horizontal wall blocks vertical movement', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await expect(grid).toBeVisible()

    // Helper function to get path length by counting main path elements (not connections)
    async function getPathLength() {
      return await page.locator('.absolute.inset-3').count()
    }

    // Start drawing from number 1 using keyboard
    await grid.focus()

    // Build a valid path to reach the wall area
    // Start at (0,0) -> (0,1) -> (1,1) where the wall is at bottom of (1,1)
    await page.keyboard.press('ArrowRight') // (0,0) -> (0,1)
    await page.keyboard.press('ArrowDown')  // (0,1) -> (1,1)

    const pathLengthBeforeWall = await getPathLength()
    console.log('Path length before trying to cross wall:', pathLengthBeforeWall)

    // Try to cross the horizontal wall by moving down from (1,1) to (2,1)
    await page.keyboard.press('ArrowDown')  // Try (1,1) -> (2,1) - should be blocked

    const pathLengthAfterWall = await getPathLength()
    console.log('Path length after trying to cross wall:', pathLengthAfterWall)

    // The path length should not have increased (wall should block movement)
    expect(pathLengthAfterWall).toBe(pathLengthBeforeWall)
  })

  test('can move around walls via valid paths', async ({ page }) => {
    await page.goto('/play')
    const grid = page.getByTestId('game-grid')
    await grid.focus()

    // Helper function to get path length by counting main path elements (not connections)
    async function getPathLength() {
      return await page.locator('.absolute.inset-3').count()
    }

    // Test that we can still reach number 2 by going around the wall
    // Path: (0,0) -> (0,1) -> (0,2) -> (1,2) -> should be valid
    await page.keyboard.press('ArrowRight') // (0,0) -> (0,1)
    await page.keyboard.press('ArrowRight') // (0,1) -> (0,2) - reach number 2

    // Should have reached number 2 (path should have 3 segments)
    const pathLength = await getPathLength()
    expect(pathLength).toBe(3)
  })

  test('wall blocking with mouse interaction', async ({ page }) => {
    await page.goto('/play')

    // Helper function to get path length by counting main path elements (not connections)
    async function getPathLength() {
      return await page.locator('.absolute.inset-3').count()
    }

    // Start drawing with mouse at (0,0)
    await page.click('[data-row="0"][data-col="0"]')

    // Drag to (0,1)
    await page.hover('[data-row="0"][data-col="1"]')

    // Drag to (1,1)
    await page.hover('[data-row="1"][data-col="1"]')

    const pathLengthBeforeWall = await getPathLength()

    // Try to cross wall to (2,1) - should be blocked
    await page.hover('[data-row="2"][data-col="1"]')

    const pathLengthAfterWall = await getPathLength()

    // Wall should block the movement
    expect(pathLengthAfterWall).toBe(pathLengthBeforeWall)
  })
})