# DOM-Based XSS

## Attack name
DOM-Based Cross-Site Scripting

## Definition
DOM XSS occurs when client-side JavaScript reads untrusted data and writes it into the page unsafely.

## Goal
Show unsafe DOM insertion using a URL parameter.

## How it is applied on ROSOMA
The `/scoreboard?name=` page reads the `name` parameter and writes it into the page using `innerHTML`.

## Steps
1. Open `/scoreboard`.
2. Add a `name` query parameter.
3. Observe that the value is written into the scoreboard page.

## Expected result
The URL value appears inside the page through client-side JavaScript.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Use `textContent` instead of `innerHTML`, sanitize untrusted values, and avoid treating URL parameters as markup.
