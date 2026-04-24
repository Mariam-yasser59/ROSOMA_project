# IDOR

## Attack name
Insecure Direct Object Reference

## Definition
IDOR occurs when a user can access objects by changing an identifier without an authorization check.

## Goal
Show broken access control using fake profile IDs.

## How it is applied on ROSOMA
The `/profile?id=1` route loads fake user profile data based only on the supplied id.

## Steps
1. Open `/profile?id=1`.
2. Change the id value to another number.
3. Observe another fake user profile.

## Expected result
Changing the id displays a different fake profile.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Check that the authenticated user owns the requested object, use indirect references when appropriate, and log suspicious access.
