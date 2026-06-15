import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { SIDEBAR_MENU } from '@constants/sidebarMenu';
import { SidebarComponent } from '@components/SidebarComponent';
import { APP_CONSTANTS } from '@constants/appConstants';
import { ADMIN_TEST_DATA, SortDirectionType } from '@test-data/adminData';

export class SystemUsersPage extends BasePage {
  readonly filterForm: Locator;
  readonly usernameInput: Locator;
  readonly employeeNameInput: Locator;
  readonly userRoleSelect: Locator;
  readonly statusSelect: Locator;
  readonly searchBtn: Locator;
  readonly resetBtn: Locator;
  readonly addBtn: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;
  readonly recordsCount: Locator;
  readonly sidebar: SidebarComponent
  readonly addUserForm: Locator;
  readonly headerTable: Locator;

  constructor(page: Page) {
    super(page);
    this.filterForm = page.locator('.oxd-table-filter-area');
    this.usernameInput = this.filterForm.locator('input').nth(0);
    this.employeeNameInput = this.filterForm.getByPlaceholder('Type for hints...');
    this.userRoleSelect = this.filterForm.locator('.oxd-select-wrapper').nth(0);
    this.statusSelect = this.filterForm.locator('.oxd-select-wrapper').nth(1);
    this.searchBtn = this.filterForm.getByRole('button', { name: 'Search' });
    this.resetBtn = this.filterForm.getByRole('button', { name: 'Reset' });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.tableBody = page.locator('.oxd-table-body');
    this.tableRows = page.locator('.oxd-table-card');
    this.recordsCount = page.locator('span').filter({ hasText: 'Records Found' }).first()
    this.sidebar = new SidebarComponent(page);
    this.addUserForm = page.getByRole('heading', { name: 'Add User' })
    this.headerTable = page.locator('.oxd-table-header-cell')
  }

  async adminPage(): Promise<void> {
    await this.sidebar.clickMenuItem(SIDEBAR_MENU.ADMIN);
    await this.verifyPageLoaded();
  }

  async search(): Promise<void> {
    await this.tableBody.waitFor({ state: 'visible', timeout: APP_CONSTANTS.TIMEOUTS.LONG });
    await this.searchBtn.click();
  }

  async filterByUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.search();
  }

  async filterByEmployeeName(name: string): Promise<void> {
    await this.employeeNameInput.fill(name);
    await this.search();
  }

  async selectUserRole(role: 'Admin' | 'ESS'): Promise<void> {
    await this.userRoleSelect.click();
    await this.page.getByRole('option', { name: role }).click();
  }

  async selectStatus(status: 'Enabled' | 'Disabled'): Promise<void> {
    await this.statusSelect.click();
    await this.page.getByRole('option', { name: status }).click();
  }

  async filterByUserRole(role: 'Admin' | 'ESS'): Promise<void> {
    await this.selectUserRole(role);
    await this.search();
  }

  async filterByStatus(status: 'Enabled' | 'Disabled'): Promise<void> {
    await this.selectStatus(status);
    await this.search();
  }

  async filterByMultipleCriteria(criteria: {
    username?: string;
    employeeName?: string;
    userRole?: 'Admin' | 'ESS';
    status?: 'Enabled' | 'Disabled';
  }): Promise<void> {
    if (criteria.username) await this.usernameInput.fill(criteria.username);
    if (criteria.employeeName) await this.employeeNameInput.fill(criteria.employeeName);
    if (criteria.userRole) await this.selectUserRole(criteria.userRole);
    if (criteria.status) await this.selectStatus(criteria.status);
    await this.search();
  }

  async resetFilters(): Promise<void> {
    await this.resetBtn.click();
    await this.tableBody.waitFor({ state: 'visible' });
  }

  async add(): Promise<void> {
    await this.addBtn.click();
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async getRecordCountText(): Promise<string | null> {
    return this.recordsCount.textContent() ?? '';
  }

  async editRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('.oxd-icon-button').first().click();
  }

  async deleteRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('.oxd-icon-button').last().click();
  }

  async sortByColumn(name: string): Promise<void> {
    await this.getSortIcon(name).click();
    await this.tableBody.waitFor({ state: 'visible' });
  }

  async sortDirection(order: SortDirectionType) {
    await this.page.locator('div.--active.oxd-table-header-sort-dropdown')
      .locator('span')
      .filter({ hasText: order })
      .click();
  }

  getHeaderColumn(name: string) {
    return this.page.locator('div.oxd-table-header-cell')
      .filter({ hasText: name });
  }

  getSortIcon(name: string) {
    return this.getHeaderColumn(name)
      .locator('.oxd-table-header-sort-icon');
  }

  async verifySortDirection(
    column: {
      name: String;
      index: Number;
    },
    direction: String
  ) {
    const actual = (
      await this.page.locator(
        `.oxd-table-card .oxd-table-cell:nth-child(${column.index})`
      ).allTextContents()
    ).map(text => text.trim());

    const expected = [...actual].sort((a, b) =>
      direction === ADMIN_TEST_DATA.sortDirection.ascending 
        ? a.localeCompare(b, 'en')
        : b.localeCompare(a, 'en')
    );

    expect(actual).toEqual(expected);
    // console.log('Expected:', expected);
    // console.log('Actual:', actual);
  } 

  async verifyPageLoaded(): Promise<void> {
    await expect(this.addBtn).toBeVisible();
    await expect(this.searchBtn).toBeVisible();
  }

  async verifyTableHasData(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible();
  }

  async headerTableData(number: number): Promise<void> {
    await expect(this.headerTable).toHaveCount(number);
  }

  async verifyFiltersCleared(): Promise<void> {
    await expect(this.usernameInput).toHaveValue('');
    await expect(this.employeeNameInput).toHaveValue('');
  }

  async verifyAddUserFormPage(): Promise<void> {
    await expect(this.addUserForm).toBeVisible();
  }
}