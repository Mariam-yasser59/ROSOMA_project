# DOM XSS

## Attack definition
DOM XSS occurs when browser-side JavaScript inserts untrusted input into the page unsafely.

## Where it exists in ROSOMA
Route: `/scoreboard?name=`

## Steps to test manually
1. Open `/scoreboard?name=Student`.
2. Change the `name` parameter.
3. Observe the value inserted into the scoreboard page.

## Expected result
The URL parameter is written into the page through `innerHTML`.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Use `textContent`, sanitize untrusted input, and avoid inserting URL data as HTML.
