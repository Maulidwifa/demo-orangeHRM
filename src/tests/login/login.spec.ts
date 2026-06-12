import { test, expect } from '@fixtures/baseFixture';
import { LOGIN_DATA } from '@test-data/loginData';
import { APP_CONSTANTS } from '@constants/appConstants';

test.describe('OrangeHRM Login Scenarios', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateTo(APP_CONSTANTS.URLS.BASE);
  });

  test('P01 - Login with valid credentials', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(LOGIN_DATA.VALID_USER.USERNAME, LOGIN_DATA.VALID_USER.PASSWORD);
    await dashboardPage.verifyUrl(new RegExp(APP_CONSTANTS.URLS.DASHBOARD));
    expect(await dashboardPage.isDashboardVisible()).toBeTruthy();
  });

  test('P02 - Login with case-insensitive username', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(LOGIN_DATA.CASE_SENSITIVE_USER.USERNAME, LOGIN_DATA.CASE_SENSITIVE_USER.PASSWORD);
    await dashboardPage.verifyUrl(new RegExp(APP_CONSTANTS.URLS.DASHBOARD));
  });

  test('P03 - Login with case-sensitive password (should fail)', async ({ loginPage }) => {
    await loginPage.login(LOGIN_DATA.CASE_SENSITIVE_PASS.USERNAME, LOGIN_DATA.CASE_SENSITIVE_PASS.PASSWORD);
    expect(await loginPage.getErrorMessage()).toBe(APP_CONSTANTS.MESSAGES.INVALID_CREDENTIALS);
  });

  test('P04 - Login with whitespace in username (system should trim)', async ({ loginPage }) => {
    await loginPage.login(LOGIN_DATA.WHITESPACE_USER.USERNAME, LOGIN_DATA.WHITESPACE_USER.PASSWORD);
    expect(await loginPage.getErrorMessage()).toBe(APP_CONSTANTS.MESSAGES.INVALID_CREDENTIALS);
  });

  test('N01 - Login with wrong password', async ({ loginPage }) => {
    await loginPage.login(LOGIN_DATA.VALID_USER.USERNAME, LOGIN_DATA.INVALID_USER.PASSWORD);
    expect(await loginPage.getErrorMessage()).toBe(APP_CONSTANTS.MESSAGES.INVALID_CREDENTIALS);
  });

  test('N03 - Login with empty credentials', async ({ loginPage }) => {
    await loginPage.login('', '');
    expect(await loginPage.getFieldErrorMessage('Username')).toBe(APP_CONSTANTS.MESSAGES.REQUIRED);
    expect(await loginPage.getFieldErrorMessage('Password')).toBe(APP_CONSTANTS.MESSAGES.REQUIRED);
  });

  test('N04 - Login with empty username', async ({ loginPage }) => {
    await loginPage.login('', LOGIN_DATA.VALID_USER.PASSWORD);
    expect(await loginPage.getFieldErrorMessage('Username')).toBe(APP_CONSTANTS.MESSAGES.REQUIRED);
  });

  test('P06 - Logout after login', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(LOGIN_DATA.VALID_USER.USERNAME, LOGIN_DATA.VALID_USER.PASSWORD);
    await dashboardPage.header.logout();
    await loginPage.verifyUrl(new RegExp(APP_CONSTANTS.URLS.LOGIN));
  });
});
