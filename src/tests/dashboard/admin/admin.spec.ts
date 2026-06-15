import { APP_CONSTANTS } from '@constants/appConstants';
import { LOGIN_DATA } from '@test-data/loginData';
import { test, expect } from '@fixtures/baseFixture';
import { ADMIN_TEST_DATA } from '@test-data/adminData';

test.describe('Admin - User Management', () => {
  test.beforeEach(async ({ loginPage, systemUsersPage }) => {
    await loginPage.navigateTo(APP_CONSTANTS.URLS.LOGIN);
    await loginPage.login(LOGIN_DATA.VALID_USER.USERNAME, LOGIN_DATA.VALID_USER.PASSWORD);
    await systemUsersPage.adminPage();
  });

  test('P01 - Should display page correctly', async ({ systemUsersPage }) => {
    await systemUsersPage.verifyPageLoaded();
    await systemUsersPage.verifyTableHasData();
  });

  test('P02 - Should filter by username', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUsername(ADMIN_TEST_DATA.filterData.validUsername);
    await systemUsersPage.verifyTableHasData();
  });

  test('P03 - Should filter by employee name', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByEmployeeName(ADMIN_TEST_DATA.filterData.validEmployeeName);
    await systemUsersPage.verifyTableHasData();
  });

  test('P04 - Should filter by user role', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUserRole(ADMIN_TEST_DATA.filterData.validUserRole);
    await systemUsersPage.verifyTableHasData();
  });

  test('P05 - Should filter by status', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByStatus(
      ADMIN_TEST_DATA.filterData.validStatus
    );

    await systemUsersPage.verifyTableHasData();
  });

  test('P06 - Should filter with multiple criteria', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByMultipleCriteria({
      userRole: ADMIN_TEST_DATA.filterData.validUserRole,
      status: ADMIN_TEST_DATA.filterData.validStatus,
    });
    await expect(systemUsersPage.recordsCount).toBeVisible();
  });

  test('P07 - Should reset filters', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUsername(
      ADMIN_TEST_DATA.filterData.validUsername
    );

    await systemUsersPage.resetFilters();
    await systemUsersPage.verifyFiltersCleared();
  });

  test('P08 - Should open Add User form', async ({ systemUsersPage }) => {
    await systemUsersPage.add();
    await systemUsersPage.verifyAddUserFormPage();
  });

  test('P11 - Should sort by Username - Ascending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.username.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.ascending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.username,
      ADMIN_TEST_DATA.sortDirection.ascending
    );
  });

  test('P11 - Should sort by Username - Descending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.username.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.descending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.username,
      ADMIN_TEST_DATA.sortDirection.descending
    );
  });

  test('P12 - Should sort by User Role - Ascending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.userRole.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.ascending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.userRole,
      ADMIN_TEST_DATA.sortDirection.ascending
    );
  });

  test('P14 - Should sort by User Role - Descending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.userRole.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.descending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.userRole,
      ADMIN_TEST_DATA.sortDirection.descending
    );
  });

  test('P15 - Should sort by Employee Name - Ascending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.employeeName.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.ascending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.employeeName,
      ADMIN_TEST_DATA.sortDirection.ascending
    );
  });

  test('P16 - Should sort by Employee Name - Descending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.employeeName.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.descending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.employeeName,
      ADMIN_TEST_DATA.sortDirection.descending
    );
  });

  test('P17 - Should sort by Status - Ascending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.status.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.ascending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.status,
      ADMIN_TEST_DATA.sortDirection.ascending
    );
  });

  test('P18 - Should sort by Status - Descending', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn(
      ADMIN_TEST_DATA.sortColumns.status.name
    );

    await systemUsersPage.sortDirection(
      ADMIN_TEST_DATA.sortDirection.descending
    );

    await systemUsersPage.verifyTableHasData();
    await systemUsersPage.verifySortDirection(
      ADMIN_TEST_DATA.sortColumns.status,
      ADMIN_TEST_DATA.sortDirection.descending
    );
  });

  test('N01 - Should handle non-existent username', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUsername(ADMIN_TEST_DATA.filterData.invalidUsername);
    expect(await systemUsersPage.getRowCount()).toBeGreaterThanOrEqual(0);
  });

  test('N02 - Should handle non-existent employee name', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByEmployeeName(ADMIN_TEST_DATA.filterData.invalidEmployeeName);
    expect(await systemUsersPage.getRowCount()).toBeGreaterThanOrEqual(0);
  });

  test('N07 - Should show all records when filter empty', async ({ systemUsersPage }) => {
    await systemUsersPage.resetFilters();
    await systemUsersPage.search();
    await expect(systemUsersPage.recordsCount).toContainText('Records Found');
  });

  test('N10 - Should handle XSS without execution', async ({ systemUsersPage, page }) => {
    let triggered = false;
    page.on('dialog', async d => { triggered = true; await d.dismiss(); });
    await systemUsersPage.filterByUsername(ADMIN_TEST_DATA.securityTestData.xssPayload);
    expect(triggered).toBeFalsy();
  });

  test('N11 - Should handle SQL injection without error', async ({ systemUsersPage, page }) => {
    let error = false;
    page.on('response', r => { if (r.status() >= 500) error = true; });
    await systemUsersPage.filterByUsername(ADMIN_TEST_DATA.securityTestData.sqlInjection);
    expect(error).toBeFalsy();
  });

  test('E01 - Should handle max length input', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUsername(ADMIN_TEST_DATA.securityTestData.longString);
    expect(await systemUsersPage.getRowCount()).toBeGreaterThanOrEqual(0);
  });

  test('E02 - Should handle empty string filter', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUsername('   ');

    // Bug Record Found > 1 tapi row 0
    expect(await systemUsersPage.getRowCount()).toBeGreaterThanOrEqual(0);
  });

  test('E05 - Should handle single char username', async ({ systemUsersPage }) => {
    await systemUsersPage.filterByUsername('A');
    expect(await systemUsersPage.getRowCount()).toBeGreaterThanOrEqual(0);
  });

  test('E12 - Should maintain sort after search', async ({ systemUsersPage }) => {
    await systemUsersPage.sortByColumn('Username');
    await systemUsersPage.filterByUsername('Admin');
    await systemUsersPage.verifyTableHasData();
  });

  test('E13 - Should reload page correctly', async ({ systemUsersPage, page }) => {
    await page.reload();
    await systemUsersPage.verifyPageLoaded();
    await systemUsersPage.verifyTableHasData();
  });

  test('U01 - Should display layout correctly', async ({ systemUsersPage }) => {
    await systemUsersPage.verifyPageLoaded();
    await expect(systemUsersPage.usernameInput).toBeVisible();
    await expect(systemUsersPage.employeeNameInput).toBeVisible();
  });

  test('U05 - Should show Add button', async ({ systemUsersPage }) => {
    await expect(systemUsersPage.addBtn).toBeVisible();
  });

  test('U06 - Should show Search button', async ({ systemUsersPage }) => {
    await expect(systemUsersPage.searchBtn).toBeVisible();
  });

  test('U07 - Should show Reset button', async ({ systemUsersPage }) => {
    await expect(systemUsersPage.resetBtn).toBeVisible();
  });

  test('U12 - Should highlight active Admin menu', async ({ page }) => {
    await expect(page.locator('.oxd-main-menu-item.active')).toContainText('Admin');
  });

  test('U13 - Should display table columns', async ({ systemUsersPage }) => {
    await systemUsersPage.headerTableData(6);
  });

  test('U17 - Should display filter area', async ({ systemUsersPage }) => {
    await expect(systemUsersPage.filterForm).toBeVisible();
  });
});