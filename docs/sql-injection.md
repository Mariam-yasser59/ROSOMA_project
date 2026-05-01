# SQL Injection

## Attack definition
SQL injection occurs when user input is concatenated into SQL and can change the query meaning.

## Where it exists in ROSOMA
Vulnerable route: `/search?q=`

Secure comparison route: `/secure-search?q=`

## Steps to test manually
1. Open `/search?q=bag`.
2. Test SQL injection concepts against fake localhost data only.
3. Compare with `/secure-search?q=bag`.

## Expected result
The vulnerable route uses unsafe SQL concatenation. The secure route uses prepared statements.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Use parameterized queries everywhere and avoid string-built SQL.
