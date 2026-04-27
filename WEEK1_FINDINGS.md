# Week 1 Security Assessment Findings

## Application Tested

- Application: Mock User Management System
- URL: http://localhost:3000
- Mode Tested: Vulnerable version
- Command Used: npm run start:vulnerable

## Pages Explored

| Page | URL | Status |
|---|---|---|
| Home | http://localhost:3000 | Working |
| Signup | http://localhost:3000/signup | Working |
| Login | http://localhost:3000/login | Working |
| Profile | http://localhost:3000/profile | Working after login |

## Vulnerabilities Found

| ID | Vulnerability | Test Performed | Result | Risk |
|---|---|---|---|---|
| V1 | Stored Cross-Site Scripting | Entered `<script>alert('XSS');</script>` in Name field during signup | Alert executed on profile page | High |
| V2 | SQL Injection / Authentication Bypass | Entered `admin' OR '1'='1' --` in username field and any password | Login bypassed successfully | High |
| V3 | Weak Password Storage | Checked profile page and database output | Passwords were stored/displayed in plaintext | High |
| V4 | Missing Security Headers | Checked Response Headers using Browser Developer Tools | Common security headers were missing | Medium |
| V5 | Security Misconfiguration | Reviewed app behavior and ZAP scan alerts | Application lacked basic security protections | Medium |

## Evidence Screenshots

| Screenshot | Description |
|---|---|
| 01-vulnerable-home.png | Vulnerable app home page |
| 02-signup-page.png | Signup page |
| 03-login-page.png | Login page |
| 04-profile-page.png | Profile page |
| 05-xss-alert-before-fix.png | XSS alert executed |
| 06-sql-injection-before-fix.png | SQL Injection login bypass |
| 08-plaintext-password-profile.png | Plaintext password visible |
| 09-vulnerable-db-plaintext.png | Database showing plaintext passwords |
| 10-missing-security-headers.png | Missing security headers |
| 11-zap-vulnerable-alerts.png | OWASP ZAP alerts |

## Areas of Improvement

1. Sanitize and validate all user inputs.
2. Escape user-controlled output to prevent XSS.
3. Use parameterized SQL queries to prevent SQL Injection.
4. Hash passwords using bcrypt instead of storing plaintext passwords.
5. Add security headers using Helmet.js.
6. Improve authentication and session security.
7. Add application logging for security events.

## Week 1 Conclusion

During Week 1, the vulnerable User Management System was successfully set up and tested on localhost. Manual testing and OWASP ZAP scanning identified common security issues including Stored XSS, SQL Injection, weak password storage, missing security headers, and general security misconfigurations. These findings will be fixed in Week 2.