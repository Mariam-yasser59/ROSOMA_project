# OWASP ZAP Scan

## Attack name
OWASP ZAP Local Scan

## Definition
OWASP ZAP is a web application security testing proxy and scanner.

## Goal
Spider and scan the ROSOMA localhost app only.

## How it is applied on ROSOMA
Run the app at `http://localhost:3000`, spider it in ZAP, and run active scan only against localhost.

## Steps
1. Start ROSOMA locally.
2. Open OWASP ZAP.
3. Set the target to `http://localhost:3000`.
4. Spider the site.
5. Run active scan only against the local target.
6. Export the report as HTML or PDF.

## Expected result
ZAP reports local demo findings for the intentionally vulnerable routes.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Scan only systems you own or have permission to test. Never active scan real third-party websites.
