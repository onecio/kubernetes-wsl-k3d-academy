import { test, expect } from '@playwright/test';

test('homepage loads and has main heading', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Kubernetes Lab/);
  await expect(page.getByRole('heading', { name: 'Kubernetes Lab' })).toBeVisible();
});

test('navigation to trilhas works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Trilhas' }).first().click();
  await expect(page).toHaveURL(/trilhas/);
  await expect(page.getByRole('heading', { name: 'Trilhas de aprendizagem' })).toBeVisible();
});

test('theme toggle changes class on html', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  const before = await html.evaluate((el) => el.classList.contains('dark'));
  await page.getByRole('button', { name: /tema/i }).click();
  const after = await html.evaluate((el) => el.classList.contains('dark'));
  expect(after).toBe(!before);
});
