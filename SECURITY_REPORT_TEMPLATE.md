# Security Assessment and Hardening Report

## 1. Project Information

- Project name: User Management System Security Task
- Student name:
- Internship program:
- Submission date:
- GitHub repository link:
- Video link:

## 2. Objective

The objective of this task was to analyze a mock User Management System, identify common web application vulnerabilities, apply basic security controls, and document the results.

## 3. Tools Used

| Tool | Purpose |
|---|---|
| Browser Developer Tools | Manual inspection and XSS testing |
| OWASP ZAP | Automated vulnerability scanning |
| Node.js and npm | Application setup |
| validator | Input validation and sanitization |
| bcrypt | Password hashing |
| jsonwebtoken | Token-based authentication |
| Helmet | HTTP security headers |
| Winston | Security logging |
| GitHub | Code submission |

## 4. Week 1 - Security Assessment

### 4.1 Application Setup

Commands used:

```bash
npm install
npm run start:vulnerable
```

Application URL:

```text
http://localhost:3000
```

### 4.2 Vulnerability Findings

| ID | Vulnerability | Test Performed | Result | Risk |
|---|---|---|---|---|
| V1 | Stored XSS | Entered `<script>alert('XSS');</script>` in Name field | Alert executed on profile page | High |
| V2 | SQL Injection | Used `admin' OR '1'='1' --` in username field | Login bypassed | High |
| V3 | Weak password storage | Checked profile/database output | Plaintext password visible | High |
| V4 | Security misconfiguration | Checked headers manually/ZAP | Missing security headers | Medium |
| V5 | Weak session configuration | Reviewed source code | Hardcoded session secret | Medium |

## 5. Week 2 - Implemented Security Measures

| Issue | Fix Applied | File |
|---|---|---|
| XSS | Sanitized input and escaped output in EJS | secure-server.js, profile-secure.ejs |
| SQL Injection | Replaced string-concatenated SQL with parameterized queries | secure-server.js |
| Plaintext passwords | Used bcrypt.hash and bcrypt.compare | secure-server.js, db.js |
| Weak authentication | Added JWT with expiry | secure-server.js |
| Missing security headers | Added Helmet middleware | secure-server.js |
| Weak logging | Added Winston console and file logging | secure-server.js |

## 6. Week 3 - Testing After Fixes

| Test | Expected Secure Result | Actual Result |
|---|---|---|
| XSS payload in Name field | Script displayed as text or blocked | |
| SQL injection in username field | Login rejected | |
| Password storage check | Password stored as bcrypt hash | |
| ZAP scan | Fewer alerts than vulnerable version | |
| Logging | Events written to security.log | |

## 7. Screenshots

Add screenshots here:

1. Vulnerable app running.
2. XSS alert before fix.
3. SQL injection bypass before fix.
4. Plaintext password before fix.
5. Secure app running.
6. Failed SQL injection after fix.
7. XSS safely handled after fix.
8. security.log output.
9. GitHub repository.

## 8. Final Checklist

- [ ] Inputs are validated.
- [ ] Passwords are hashed and salted with bcrypt.
- [ ] JWT authentication is implemented.
- [ ] Helmet security headers are enabled.
- [ ] Winston logging is enabled.
- [ ] ZAP scan was performed.
- [ ] Video explanation was recorded.
- [ ] GitHub repository is submitted.

## 9. Conclusion

The vulnerable version of the application contained XSS, SQL injection, plaintext password storage, missing security headers, and weak configuration issues. After applying security controls, the application became more resistant to common attacks and followed basic secure coding practices.
