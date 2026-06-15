export const ADMIN_TEST_DATA = {
  validCredentials: {
    username: 'Admin',
    password: 'admin123',
  },

  sampleUsers: [
    { username: 'Admin', userRole: 'Admin', employeeName: 'FirstNameTest LastNameTest', status: 'Enabled' },
    { username: 'akunari', userRole: 'ESS', employeeName: 'Ranga Akunuri', status: 'Enabled' },
    { username: 'Alessandra_Grady', userRole: 'Admin', employeeName: 'A8DCo 010Z', status: 'Enabled' },
    { username: 'assura', userRole: 'ESS', employeeName: 'Assura QI', status: 'Enabled' },
    { username: 'Cathy27', userRole: 'Admin', employeeName: 'A8DCo 010Z', status: 'Enabled' },
  ],

  filterData: {
    validUsername: 'Admin',
    invalidUsername: 'nonexistentuser123',
    validEmployeeName: 'Ranga',
    invalidEmployeeName: 'NonExistent Employee',
    validUserRole: 'Admin' as const,
    validStatus: 'Enabled' as const,
  },

  newUserData: {
    username: 'testuser_' + Date.now(),
    employeeName: 'Test Employee',
    userRole: 'ESS' as const,
    status: 'Enabled' as const,
    password: 'TestPass123!',
  },

  sortColumns: {
    username: {
      name: 'Username',
      index: 2,
    },
    userRole: {
      name: 'User Role',
      index: 3,
    },
    employeeName: {
      name: 'Employee Name',
      index: 4,
    },
    status: {
      name: 'Status',
      index: 5,
    },
  },

  sortDirection: {
    ascending: 'Ascending',
    descending: 'Descending',
  },

  securityTestData: {
    sqlInjection: "' OR '1'='1",
    xssPayload: "<script>alert('XSS')</script>",
    xssImgTag: "<img src=x onerror=alert(1)>",
    specialCharacters: "!@#$%^&*()",
    longString: 'A'.repeat(255),
  },
};

export type SortDirectionType = (typeof ADMIN_TEST_DATA.sortDirection)[keyof typeof ADMIN_TEST_DATA.sortDirection]