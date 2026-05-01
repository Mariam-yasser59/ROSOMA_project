# Brute Force Login

## Attack definition
Brute force testing checks whether repeated login attempts are slowed, blocked, or locked.

## Where it exists in ROSOMA
Route: `/signin.html`

## Steps to test manually
1. Use fake demo accounts only.
2. Try repeated login attempts.
3. Observe that there is no rate limiting or account lockout.

## Expected result
The login endpoint allows repeated attempts for the local lab.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Add rate limiting, lockouts, MFA, audit logs, and alerting.
