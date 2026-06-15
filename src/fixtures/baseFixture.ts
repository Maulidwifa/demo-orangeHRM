import { test as base, Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { ForgotPasswordPage } from '@pages/ForgotPasswordPage';
import { SystemUsersPage } from '@pages/admin/SystemUsersPage';
import { APP_CONSTANTS } from '@constants/appConstants';

type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  forgotPasswordPage: ForgotPasswordPage;
  systemUsersPage: SystemUsersPage;
  authenticatedPage: Page;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
  systemUsersPage: async ({ page }, use) => {
    await use(new SystemUsersPage(page));
  },
  authenticatedPage: async ({ page }, use) => {
    await page.goto(APP_CONSTANTS.URLS.BASE + APP_CONSTANTS.URLS.LOGIN);
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/dashboard/**');
    await use(page);
  },
});

export { expect } from '@playwright/test';
