# Security Checklist

## Input Validation

- [ ] Username is validated for length and allowed characters.
- [ ] Email is validated using validator.isEmail.
- [ ] Name is trimmed and escaped.
- [ ] Password has minimum and maximum length checks.
- [ ] Server-side validation is used, not only frontend validation.

## Authentication

- [ ] Passwords are hashed with bcrypt.
- [ ] Login uses bcrypt.compare.
- [ ] JWT token is generated after login.
- [ ] JWT token has an expiry.
- [ ] JWT secret is stored in `.env`, not hardcoded.

## SQL Injection Prevention

- [ ] SQL queries use parameterized placeholders.
- [ ] User input is never concatenated into SQL strings.
- [ ] SQL injection test does not bypass login.

## XSS Prevention

- [ ] Output is escaped in templates.
- [ ] Input is sanitized where appropriate.
- [ ] XSS test payload does not execute.

## Security Headers

- [ ] Helmet middleware is enabled.
- [ ] X-Powered-By is not exposed.
- [ ] Basic HTTP security headers are present.

## Logging

- [ ] Winston logger is configured.
- [ ] Logs are written to console.
- [ ] Logs are written to security.log.
- [ ] Failed login attempts are logged.

## Final Submission

- [ ] Video explanation is recorded.
- [ ] GitHub repo is pushed.
- [ ] Report document is completed.
- [ ] Submission is done before the deadline.
