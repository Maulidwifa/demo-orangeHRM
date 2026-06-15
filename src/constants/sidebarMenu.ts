export const SIDEBAR_MENU = {
  ADMIN: 'Admin',
  PIM: 'PIM',
  LEAVE: 'Leave',
  MY_INFO: 'My Info',
  RECRUITMENT: 'Recruitment',
  PERFORMANCE: 'Performance',
  DIRECTORY: 'Directory',
  MAINTENANCE: 'Maintenance',
  BUZZ: 'Buzz',
  CLAIM: 'Claim',
  TIME: 'Time',
  DASHBOARD: 'Dashboard'
} as const;

export type SidebarMenu = (typeof SIDEBAR_MENU)[keyof typeof SIDEBAR_MENU];