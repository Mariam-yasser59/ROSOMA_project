# Brute Force Login

## Attack name
Brute Force Login

## Definition
Brute force login testing checks whether repeated password attempts are slowed, blocked, logged, or locked out.

## Goal
Show that the demo sign-in page has no rate limiting or account lockout.

## How it is applied on ROSOMA
The `/signin.html` page accepts repeated attempts against fake demo users and the fake admin account.

## Steps
1. Open `/signin.html`.
2. Use fake demo accounts only.
3. Try repeated login attempts.
4. Observe that the app does not lock the account or slow attempts.

## Expected result
Repeated attempts are accepted by the login endpoint with no lockout.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Use rate limiting, lockout rules, monitoring, strong password policy, MFA, and alerting for unusual login attempts.
