# SQL Injection

## Attack name
SQL Injection

## Definition
SQL injection happens when user input is treated as executable SQL instead of data.

## Goal
Compare an unsafe product search route with a secure parameterized search route.

## How it is applied on ROSOMA
The `/search?q=` route intentionally builds SQL using string concatenation. The `/secure-search?q=` route uses prepared statements.

## Steps
1. Open `/search?q=bag`.
2. Observe normal search behavior.
3. Test SQL injection concepts on localhost fake data only.
4. Open `/secure-search?q=bag`.
5. Compare the behavior.

## Expected result
The vulnerable route is unsafe by design. The secure route treats input as data.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Use parameterized queries, avoid string-concatenated SQL, validate input, and limit database account privileges.
