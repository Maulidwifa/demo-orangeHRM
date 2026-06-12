import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly errorMessage: Locator;
  private readonly fieldErrorMessage: (fieldName: string) => Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgotPasswordLink = page.locator('p.orangehrm-login-forgot-header');
    this.errorMessage = page.locator('.oxd-alert-content-text');
    this.fieldErrorMessage = (fieldName: string) => 
      page.locator('.oxd-input-group', { has: page.locator(`label:text-is("${fieldName}")`) })
          .locator('.oxd-input-field-error-message');
  }

  async login(username: string, password: string) {
    if (username !== '') await this.usernameInput.fill(username);
    if (password !== '') await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.waitForNetworkIdle();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }

  async getFieldErrorMessage(fieldName: string) {
    return this.fieldErrorMessage(fieldName).textContent();
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }
}
