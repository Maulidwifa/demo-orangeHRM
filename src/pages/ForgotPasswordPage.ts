import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ForgotPasswordPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly resetPasswordButton: Locator;
  private readonly cancelButton: Locator;
  private readonly resetPasswordHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.getByPlaceholder('Username');
    this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.resetPasswordHeading = page.getByRole('heading', { name: 'Reset Password' });
  }

  async resetPassword(username: string) {
    await this.usernameInput.fill(username);
    await this.resetPasswordButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async verifyResetPasswordHeading() {
    await expect(this.resetPasswordHeading).toBeVisible();
  }
}
