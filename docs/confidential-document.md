# Confidential Document Discovery

## Attack definition
Confidential document discovery occurs when internal files or routes are exposed by predictable paths or crawler hints.

## Where it exists in ROSOMA
Route: `/internal/confidential-report`

## Steps to test manually
1. Open `/robots.txt`.
2. Find the fake internal report path.
3. Visit the path directly.

## Expected result
The fake confidential report appears.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Keep sensitive documents outside public routes and enforce authorization.
