import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { SidebarComponent } from '@components/SidebarComponent';
import { HeaderComponent } from '@components/HeaderComponent';
import { APP_CONSTANTS } from '@constants/appConstants';

export class DashboardPage extends BasePage {
  readonly sidebar: SidebarComponent;
  readonly header: HeaderComponent;
  private readonly dashboardTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebar = new SidebarComponent(page);
    this.header = new HeaderComponent(page);
    this.dashboardTitle = page.getByRole('heading', { name: 'Dashboard' });
  }

  async isDashboardVisible() {
    await this.dashboardTitle.waitFor({ state: 'visible', timeout: APP_CONSTANTS.TIMEOUTS.MEDIUM });
    return this.dashboardTitle.isVisible();
  }

}
