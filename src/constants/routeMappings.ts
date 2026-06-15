import { SIDEBAR_MENU } from "./sidebarMenu";

export const MENU_URL = {
  [SIDEBAR_MENU.ADMIN]: 'web/index.php/admin/viewSystemUsers',
  [SIDEBAR_MENU.PIM]: 'web/index.php/pim/viewEmployeeList',
  [SIDEBAR_MENU.LEAVE]: 'web/index.php/leave/viewLeaveList',
  [SIDEBAR_MENU.MY_INFO]: 'web/index.php/pim/viewPersonalDetails/empNumber/7',
  [SIDEBAR_MENU.RECRUITMENT]: 'web/index.php/recruitment/viewCandidates',
  [SIDEBAR_MENU.PERFORMANCE]: 'web/index.php/performance/searchEvaluatePerformanceReview',
  [SIDEBAR_MENU.DIRECTORY]: 'web/index.php/directory/viewDirectory',
  [SIDEBAR_MENU.MAINTENANCE]: 'web/index.php/maintenance/purgeEmployee',
  [SIDEBAR_MENU.BUZZ]: 'web/index.php/buzz/viewBuzz',
  [SIDEBAR_MENU.CLAIM]: 'web/index.php/claim/viewAssignClaim',
  [SIDEBAR_MENU.TIME]: 'web/index.php/time/viewEmployeeTimesheet',
  [SIDEBAR_MENU.DASHBOARD]: 'web/index.php/dashboard/index'
} as const;