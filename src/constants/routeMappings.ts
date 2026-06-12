import { SIDEBAR_MENU } from "./sidebarMenu";

export const MENU_URL = {
  [SIDEBAR_MENU.ADMIN]: 'web/index.php/admin/viewSystemUsers',
  [SIDEBAR_MENU.PIM]: 'web/index.php/pim/viewEmployeeList',
  [SIDEBAR_MENU.LEAVE]: 'web/index.php/leave/viewLeaveList',
  [SIDEBAR_MENU.MY_INFO]: 'web/index.php/pim/viewPersonalDetails/empNumber/7',
  [SIDEBAR_MENU.RECRUITMENT]: 'web/index.php/recruitment/viewCandidates',
} as const;