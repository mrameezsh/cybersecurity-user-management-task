# Cybersecurity Internship Task - User Management System

This project gives you two versions of the same mock web app:

1. Vulnerable version for Week 1 assessment.
2. Secure version for Week 2 and Week 3 fixes/reporting.

Use it only on your own local machine for learning and authorized testing.

## Requirements

- Node.js LTS
- npm
- OWASP ZAP Desktop or ZAP Docker
- Git and GitHub account

## Install

```bash
npm install
cp .env.example .env
```

Open `.env` and replace both secrets with long random strings.

## Week 1 - Run vulnerable app

```bash
npm run start:vulnerable
```

Open:

```text
http://localhost:3000
```

Default admin login:

```text
username: admin
password: admin123
```

### XSS test

Signup with this value in the Name field:

```html
<script>alert('XSS');</script>
```

Then open Profile. In vulnerable mode, the script alert should run.

### SQL injection test

On login page, use:

```text
username: admin' OR '1'='1' --
password: anything
```

In vulnerable mode, this should bypass login.

### Weak password storage test

Login normally and open Profile. Vulnerable mode displays the stored plaintext password.

## Week 2 - Run secure app

Stop vulnerable server with Ctrl+C, then run:

```bash
npm run start:secure
```

Default admin login:

```text
username: admin
password: Admin@12345
```

Now repeat the same XSS and SQL injection tests. They should fail or be safely displayed as text.

## Week 3 - Logging

After running secure mode, check:

```bash
cat security.log
```

You should see JSON log entries for app start, signup, login, logout, and failed login attempts.

## GitHub submission

```bash
git init
git add .
git commit -m "Initial cybersecurity task project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Suggested screenshots for report

- App running at localhost:3000
- Signup page
- XSS payload before fix
- SQL injection login bypass before fix
- Plaintext password shown before fix
- ZAP alerts before fix
- Secure app after fix
- Failed SQL injection after fix
- XSS displayed safely after fix
- `security.log` file
- GitHub repository page
