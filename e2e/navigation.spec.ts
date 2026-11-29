import { test, expect } from '@playwright/test'

test('navigate via menu to conexiones and back to boludle', async ({
  page,
}) => {
  // first visit auto-opens the "Cómo jugar" help modal; close it whenever it appears
  await page.addLocatorHandler(
    page.getByRole('heading', { name: 'Cómo jugar' }),
    () => page.keyboard.press('Escape'),
  )
  await page.goto('/')
  await expect(page.getByText('Boludle', { exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'menu' }).click()
  await page.getByRole('button', { name: /Conexiones Argentinas/ }).click()
  await expect(page).toHaveURL('/conexiones')
  await expect(
    page.getByText('Conexiones Argentinas', { exact: true }),
  ).toBeVisible()

  await page.getByRole('button', { name: 'menu' }).click()
  await page.getByRole('button', { name: /^Boludle/ }).click()
  await expect(page).toHaveURL('/')
  await expect(page.getByText('Boludle', { exact: true })).toBeVisible()
})
