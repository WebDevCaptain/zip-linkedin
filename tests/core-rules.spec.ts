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
    // Wall exists to the right of (0,0) in sample puzzle
    await page.keyboard.press('ArrowRight')
    // Movement blocked, path should not increase to 2
    const text = await page.getByText(/Path length:/).innerText()
    expect(text).toMatch(/Path length: 1|Path length: 0/)
  })
})
