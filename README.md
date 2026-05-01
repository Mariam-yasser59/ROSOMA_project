# ROSOMA

ROSOMA is a simple full-stack shoes and bags shopping website built with HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

This version is also a Software Security university project. It intentionally includes selected vulnerabilities for local educational testing only.

## Educational Warning

This project is for localhost or local network testing only.

Do not use real credentials, real personal data, real business documents, or real payment data. Do not deploy this app to the public internet. Do not target or scan websites you do not own or do not have permission to test.

## Normal Shopping Features

- All Shopping page with 9 products
- Shop Bags page with 5 bags
- Shop Shoes page with 4 shoes
- Cart page
- Contact Us page
- About Us page
- Sign In page
- Sign Up page
- Protected Admin Dashboard
- Privacy Policy page

## Local Security Lab Features

- Brute Force Login demo: no rate limiting and no account lockout
- SQL Injection demo: vulnerable `/search`
- SQL Injection mitigation: secure `/secure-search`
- Reflected XSS demo: `/search?q=`
- DOM XSS demo: `/scoreboard?name=`
- IDOR demo: `/profile?id=1`
- Hidden Admin discovery demo: `/admin-hidden-panel`
- Confidential Document discovery demo: `/internal/confidential-report`
- Scoreboard page: `/scoreboard`

## Demo Credentials

All accounts are fake demo accounts.

### Admin

- Email: `admin@rosoma.com`
- Password: `admin123`

### Users

- Email: `maya.demo@rosoma.local`
- Password: `demo123`

- Email: `lina.student@rosoma.local`
- Password: `demo123`

- Email: `nour.tester@rosoma.local`
- Password: `demo123`

- Email: `sara.local@rosoma.local`
- Password: `demo123`

- Email: `hana.shopper@rosoma.local`
- Password: `demo123`

## Setup

1. Install Node.js dependencies:

```bash
npm install
```

2. Create the MySQL database and tables:

```bash
mysql -u root -p < database/schema.sql
```

3. Insert fake seed data:

```bash
mysql -u root -p < database/seed.sql
```

4. Create `.env` from `.env.example` and update your MySQL settings:

```bash
cp .env.example .env
```

On PowerShell, if MySQL runs on a custom port such as `3307`, set:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=your_mysql_root_password
DB_NAME=rosoma_db
```

PowerShell import example:

```powershell
Get-Content .\database\schema.sql | & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h 127.0.0.1 -P 3307 -u root -p
Get-Content .\database\seed.sql | & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h 127.0.0.1 -P 3307 -u root -p
```

5. Start the app:

```bash
npm start
```

6. Open:

```text
http://localhost:3000
```

## Database Tables

- `users`
- `admins`
- `products`
- `cart`
- `cart_items`
- `contact_messages`
- `scoreboard`
- `internal_documents`

## Attack Route List

- Brute Force: `/signin.html`
- Vulnerable SQL Injection search: `/search?q=bag`
- Secure search mitigation: `/secure-search?q=bag`
- Reflected XSS: `/search?q=`
- DOM XSS: `/scoreboard?name=Student`
- IDOR: `/profile?id=1`
- Hidden Admin: `/admin-hidden-panel`
- Confidential Document: `/internal/confidential-report`
- Scoreboard: `/scoreboard`
- Privacy Policy: `/privacy-policy`

## Hidden Route Hints

Hints are intentionally placed in:

- `/robots.txt`
- HTML comments on the home page
- HTML comments on the scoreboard page

## SQL Injection Mitigation

The vulnerable route is intentionally unsafe:

```text
/search
```

The secure version is:

```text
/secure-search
```

The secure route uses prepared statements / parameterized queries through `pool.execute()` in `routes/securityLabRoutes.js`. User input is passed as values, not concatenated into executable SQL.

Do not fix all vulnerabilities for this lab. At least five intentionally vulnerable features remain available for testing.

## OWASP ZAP Scan Instructions

### Manual Test

1. Start ROSOMA locally with `npm start` or `npm.cmd start` on PowerShell.
2. Open OWASP ZAP.
3. Set your browser proxy to ZAP if you want to capture manual browsing.
4. Browse the app manually at `http://localhost:3000` or your configured local port.
5. Visit `/search?q=bag`, `/scoreboard?name=Student`, `/profile?id=1`, and `/robots.txt`.
6. Review alerts in the ZAP Alerts tab.

### Automated Scan

1. Start ROSOMA locally.
2. In ZAP, choose Automated Scan.
3. Use the local target URL, for example:

```text
http://localhost:3000
```

4. Spider the website.
5. Run Active Scan only against `localhost` or your own local network test host.
6. Review alerts for missing security headers, SQL injection test behavior, XSS test behavior, forced browsing, and information disclosure.

### Export Report

1. In ZAP, open `Report`.
2. Choose `Generate Report`.
3. Select HTML or PDF.
4. Save the report for your university submission.

Never active scan real websites without written permission.

## Documentation

The `docs/` folder contains the files requested for the security project:

- `attacks-list.md`
- `sql-injection.md`
- `reflected-xss.md`
- `dom-xss.md`
- `brute-force.md`
- `idor.md`
- `hidden-admin.md`
- `confidential-document.md`
- `zap-scan.md`
- `mitigation.md`

The older `documentation/` folder also remains with expanded notes:

- `introduction.md`
- `brute-force.md`
- `sql-injection.md`
- `reflected-xss.md`
- `dom-xss.md`
- `idor.md`
- `hidden-admin.md`
- `confidential-document.md`
- `zap-scan.md`
- `mitigation.md`

## Project Structure

```text
server.js
config/
controllers/
middleware/
models/
routes/
public/
  css/
  js/
database/
docs/
documentation/
```
