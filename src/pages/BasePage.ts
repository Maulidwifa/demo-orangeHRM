import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) { }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async verifyUrl(url: string | RegExp) {
    await expect(this.page).toHaveURL(url);
  }

  async verifyTitle(title: string | RegExp) {
    await expect(this.page).toHaveTitle(title);
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }
}
