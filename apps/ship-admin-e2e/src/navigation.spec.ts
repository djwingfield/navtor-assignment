import { test, expect } from '@playwright/test';
import { NavigationPage } from '../page-objects/navigation.page';

test.describe('Navigation', () => {
  let navigationPage: NavigationPage;

  test.beforeEach(async ({ page }) => {
    navigationPage = new NavigationPage(page);

    await page.goto('/');
  });

  test('should display navigation brand', async () => {
    await navigationPage.verifyNavigationVisible();

    await expect(navigationPage.brandTitle).toBeVisible();
    await expect(navigationPage.vesselsLink).toBeVisible();
    await expect(navigationPage.emissionsLink).toBeVisible();
  });

  test('should navigate to vessels page', async () => {
    await navigationPage.navigateToVessels();

    await expect(navigationPage.page).toHaveURL('/vessels');
  });

  test('should navigate to emissions page', async () => {
    await navigationPage.navigateToEmissions();

    await expect(navigationPage.page).toHaveURL('/emissions');
  });
});
