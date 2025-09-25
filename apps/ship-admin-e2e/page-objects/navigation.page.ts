import { Locator, Page } from '@playwright/test';
import { testId } from '../utils/locator.utils';

export class NavigationPage {
  readonly brandTitle: Locator;
  readonly vesselsLink: Locator;
  readonly emissionsLink: Locator;

  constructor(readonly page: Page) {
    this.brandTitle = page.locator(testId('nav-brand'), {
      hasText: 'Navtor Admin',
    });
    this.vesselsLink = page.locator(testId('nav-vessels'));
    this.emissionsLink = page.locator(testId('nav-emissions'));
  }

  async verifyNavigationVisible(): Promise<void> {
    await this.brandTitle.waitFor({ state: 'visible' });
    await this.vesselsLink.waitFor({ state: 'visible' });
    await this.emissionsLink.waitFor({ state: 'visible' });
  }

  async navigateToVessels(): Promise<void> {
    await this.vesselsLink.click();
  }

  async navigateToEmissions(): Promise<void> {
    await this.emissionsLink.click();
  }
}
