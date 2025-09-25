import { Locator, Page } from '@playwright/test';
import { testId } from '../utils/locator.utils';

export class NavigationPage {
  readonly brandTitle: Locator;
  readonly vesselsLink: Locator;

  constructor(readonly page: Page) {
    this.brandTitle = page.locator(testId('nav-brand'), {
      hasText: 'Navtor Admin',
    });
    this.vesselsLink = page.locator(testId('nav-vessels'));
  }

  async verifyNavigationVisible(): Promise<void> {
    await this.brandTitle.waitFor({ state: 'visible' });
    await this.vesselsLink.waitFor({ state: 'visible' });
  }
}
