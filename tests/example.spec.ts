import { test, expect } from '@playwright/test';

test('wikipedia search works', async ({ page }) => {
  await page.goto('https://en.wikipedia.org');
  await page.getByRole('searchbox').fill('Playwright');
  await page.getByRole('searchbox').press('Enter');
  await expect(page.getByRole('heading', { name: /Playwright/i })).toBeVisible();
});