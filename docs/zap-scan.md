# OWASP ZAP Scan

## Attack definition
OWASP ZAP can spider, manually test, and actively scan a web app for security findings.

## Where it exists in ROSOMA
Target: `http://localhost:3000` or your configured local port.

## Steps to test manually
1. Start ROSOMA locally.
2. Open ZAP.
3. Set the target to the localhost ROSOMA URL.
4. Spider the site.
5. Manually visit `/search`, `/scoreboard`, `/profile`, `/robots.txt`, and hidden routes.
6. Run Active Scan only against localhost.
7. Export the report as HTML or PDF.

## Expected result
ZAP reports missing security headers and the lab routes produce security findings.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Only scan apps you own. Harden production apps with security headers, access control, encoding, and prepared statements.
