# SQL Injection Mitigation

## Attack name
SQL Injection Mitigation

## Definition
SQL injection mitigation prevents user input from being interpreted as database commands.

## Goal
Show one secure implementation while leaving the other demo vulnerabilities available.

## How it is applied on ROSOMA
The vulnerable `/search` route concatenates input into SQL. The `/secure-search` route uses `pool.execute()` with placeholders.

## Steps
1. Open `/search?q=bag`.
2. Open `/secure-search?q=bag`.
3. Review `routes/securityLabRoutes.js`.
4. Compare unsafe concatenation with the prepared statement comments.

## Expected result
The secure route uses parameterized values and is the recommended pattern.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Use prepared statements everywhere, encode output, validate input, and apply least-privilege database permissions.
