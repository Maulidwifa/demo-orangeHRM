import { test, expect } from '@fixtures/baseFixture';
import { LOGIN_DATA } from '@test-data/loginData';
import { APP_CONSTANTS } from '@constants/appConstants';

test.describe('OrangeHRM Security Scenarios', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateTo(APP_CONSTANTS.URLS.LOGIN);
  });

  test('S01 - SQL Injection in username', async ({ loginPage }) => {
    await loginPage.login(LOGIN_DATA.SQL_INJECTION.USERNAME, LOGIN_DATA.SQL_INJECTION.PASSWORD);
    expect(await loginPage.getErrorMessage()).toBe(APP_CONSTANTS.MESSAGES.INVALID_CREDENTIALS);
  });

  test('S03 - XSS reflected in username', async ({ loginPage, page }) => {
    // Listen for dialogs (alerts)
    page.on('dialog', dialog => {
      throw new Error(`XSS vulnerability detected: ${dialog.message()}`);
    });

    await loginPage.login(LOGIN_DATA.XSS.USERNAME, LOGIN_DATA.XSS.PASSWORD);
    expect(await loginPage.getErrorMessage()).toBe(APP_CONSTANTS.MESSAGES.INVALID_CREDENTIALS);
  });

  test('S07 - Password visible in HTML', async ({ page }) => {
    const passwordField = page.getByPlaceholder('Password');
    await expect(passwordField).toHaveAttribute('type', 'password');
  });
});
