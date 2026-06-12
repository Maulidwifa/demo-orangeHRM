import { test, expect } from '@fixtures/baseFixture';
import { APP_CONSTANTS } from '@constants/appConstants';

test.describe('OrangeHRM UI Scenarios', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateTo(APP_CONSTANTS.URLS.LOGIN);
  });

  test('U01 - Layout login page', async ({ page }) => {
    await expect(page.locator('.orangehrm-login-logo')).toBeVisible();
    await expect(page.locator('.orangehrm-login-form')).toBeVisible();
    await expect(page.locator('.orangehrm-copyright-wrapper')).toBeVisible();
  });

  test('U12 - Placeholder text', async ({ page }) => {
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
  });

  test('U09 - Forgot password link', async ({ loginPage, forgotPasswordPage }) => {
    await loginPage.clickForgotPassword();
    await forgotPasswordPage.verifyUrl(new RegExp(APP_CONSTANTS.URLS.FORGOT_PASSWORD));
    await forgotPasswordPage.verifyResetPasswordHeading();
  });
});
