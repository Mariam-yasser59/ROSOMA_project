# Hidden Admin Section

## Attack name
Hidden Admin Discovery

## Definition
Hidden admin discovery occurs when sensitive or administrative pages are discoverable even though they are not linked visibly.

## Goal
Find the fake unlinked hidden admin panel.

## How it is applied on ROSOMA
The `/admin-hidden-panel` route exists but is not shown in the navbar.

## Steps
1. Inspect page comments or `/robots.txt`.
2. Find the hidden admin route hint.
3. Visit the route on localhost.

## Expected result
The fake hidden admin panel loads.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Do not rely on obscurity. Enforce authentication and authorization on every admin route.
