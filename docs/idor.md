# IDOR / Broken Access Control

## Attack definition
IDOR occurs when changing an object identifier exposes another user's data without authorization.

## Where it exists in ROSOMA
Route: `/profile?id=1`

## Steps to test manually
1. Open `/profile?id=1`.
2. Change the id value.
3. Observe another fake user profile.

## Expected result
Different fake profiles are visible by changing the query id.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Check object ownership and enforce authorization on every object lookup.
