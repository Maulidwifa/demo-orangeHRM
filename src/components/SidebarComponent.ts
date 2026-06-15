import { Page, Locator } from '@playwright/test';

export class SidebarComponent {
  private readonly menuItems: (menuName: string) => Locator;

  constructor(private readonly page: Page) {
    this.menuItems = (menuName: string) => page.getByRole('link', { name: menuName });
  }

  async clickMenuItem(menuName: string) {
    await this.menuItems(menuName).click();
  }
}