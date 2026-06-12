export const LOGIN_DATA = {
  VALID_USER: {
    USERNAME: 'Admin',
    PASSWORD: 'admin123',
  },
  INVALID_USER: {
    USERNAME: 'WrongUser',
    PASSWORD: 'wrongpass',
  },
  CASE_SENSITIVE_USER: {
    USERNAME: 'admin',
    PASSWORD: 'admin123',
  },
  CASE_SENSITIVE_PASS: {
    USERNAME: 'Admin',
    PASSWORD: 'ADMIN123',
  },
  WHITESPACE_USER: {
    USERNAME: '  Admin  ',
    PASSWORD: 'admin123',
  },
  MAX_LENGTH: {
    USERNAME: 'a'.repeat(255),
    PASSWORD: 'p'.repeat(1024),
  },
  SQL_INJECTION: {
    USERNAME: "' OR '1'='1",
    PASSWORD: "' OR '1'='1",
  },
  XSS: {
    USERNAME: "<script>alert('XSS')</script>",
    PASSWORD: "admin123",
  }
};
