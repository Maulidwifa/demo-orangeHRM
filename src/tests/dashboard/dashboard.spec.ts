import { test, expect } from '@fixtures/baseFixture';
import { LOGIN_DATA } from '@test-data/loginData';
import { APP_CONSTANTS } from '@constants/appConstants';
import { SIDEBAR_MENU } from '@constants/sidebarMenu';
import { MENU_URL } from '@constants/routeMappings';

test.describe('OrangeHRM Dashboard Scenarios', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateTo(APP_CONSTANTS.URLS.LOGIN);
    await loginPage.login(LOGIN_DATA.VALID_USER.USERNAME, LOGIN_DATA.VALID_USER.PASSWORD);
  });

  test('P10 - Login and navigate menu', async ({ dashboardPage }) => {
    const menus = [SIDEBAR_MENU.ADMIN,
      SIDEBAR_MENU.LEAVE,
      SIDEBAR_MENU.MY_INFO,
      SIDEBAR_MENU.PIM,
      SIDEBAR_MENU.RECRUITMENT,
      SIDEBAR_MENU.PERFORMANCE,
      SIDEBAR_MENU.DIRECTORY,
      // SIDEBAR_MENU.MAINTENANCE,
      SIDEBAR_MENU.BUZZ,
      SIDEBAR_MENU.CLAIM,
      SIDEBAR_MENU.TIME,
      SIDEBAR_MENU.DASHBOARD
    ];

    for (const menu of menus) {
      await dashboardPage.sidebar.clickMenuItem(menu);
      await dashboardPage.verifyUrl(MENU_URL[menu]);
    }
  });

  test('P07 - Login and verify Dashboard visibility', async ({ dashboardPage }) => {
    expect(await dashboardPage.isDashboardVisible()).toBeTruthy();
  });
});
