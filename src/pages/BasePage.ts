import { APP_CONSTANTS } from '@constants/appConstants';
import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) { }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { timeout: APP_CONSTANTS.TIMEOUTS.LONG });
    await this.page.waitForURL(url, { timeout: APP_CONSTANTS.TIMEOUTS.LONG });
  }

  async verifyUrl(url: string | RegExp) {
    await expect(this.page).toHaveURL(url);
  }

  async verifyTitle(title: string | RegExp) {
    await expect(this.page).toHaveTitle(title);
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle', { timeout: APP_CONSTANTS.TIMEOUTS.LONG });
  }
}
