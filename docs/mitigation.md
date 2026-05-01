# SQL Injection Mitigation

## Attack definition
SQL injection mitigation prevents user input from being executed as SQL.

## Where it exists in ROSOMA
Mitigated route: `/secure-search?q=`

## Steps to test manually
1. Open `/search?q=bag`.
2. Open `/secure-search?q=bag`.
3. Review `routes/securityLabRoutes.js`.

## Expected result
`/secure-search` uses placeholders and `pool.execute()` instead of SQL string concatenation.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Use parameterized queries, least-privilege database users, validation, and secure error handling.
