import { test, expect } from '@playwright/test';

test('Home Page', async ({ page }) => {
  await page.goto('/');

  // Expect h1 to contain a substring.
  expect(await page.locator('nav').innerText()).toContain('Navtor Admin');
});
