# ROSOMA Attacks List

## Attack definition
ROSOMA contains intentionally vulnerable localhost-only features for Software Security testing with fake data.

## Where it exists in ROSOMA
- SQL Injection: `/search?q=`
- Reflected XSS: `/search?q=`
- DOM XSS: `/scoreboard?name=`
- Brute Force: `/signin.html`
- IDOR: `/profile?id=1`
- Hidden Admin: `/admin-hidden-panel`
- Confidential Document Discovery: `/internal/confidential-report`

## Steps to test manually
1. Run ROSOMA locally.
2. Load fake seed data.
3. Visit `/scoreboard`.
4. Test each route only on localhost.

## Expected result
The routes demonstrate controlled local vulnerabilities that ZAP can report.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Deploy only hardened builds, remove lab routes, add authorization, validation, encoding, rate limiting, and security headers.
