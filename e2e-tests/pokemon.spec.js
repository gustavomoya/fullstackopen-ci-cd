// @ts-check
const { test, describe, expect, beforeEach } = require('@playwright/test')

describe('Pokedex', () => {
  test('front page can be opened', async ({ page }) => {
    await page.goto('')
    await expect(page.getByText('ivysaur')).toBeVisible()
    await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
  })

  test('can navigate from the main page to the page of a particular Pokemon', async ({ page }) => {
    //nidoking
    await page.goto('')
    await page.getByRole('link', { name: 'nidoking' }).click();
    await expect(page).toHaveURL(/\/pokemon\/nidoking$/);
    await expect(page.getByText('nidoking')).toBeVisible()
  })
})