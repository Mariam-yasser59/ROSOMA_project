# Confidential Document Discovery

## Attack name
Confidential Document Discovery

## Definition
Confidential document discovery occurs when internal files or routes are exposed through predictable locations, comments, indexes, or crawler hints.

## Goal
Find a fake internal report in the local ROSOMA app.

## How it is applied on ROSOMA
The fake `/internal/confidential-report` route is hinted in `/robots.txt`.

## Steps
1. Open `/robots.txt`.
2. Review disallowed paths.
3. Visit the fake internal report route.

## Expected result
The fake confidential report is displayed.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Keep sensitive documents outside public routes, require authorization, remove crawler hints, and review deployments for accidental files.
