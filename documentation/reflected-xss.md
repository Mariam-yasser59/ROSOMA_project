# Reflected XSS

## Attack name
Reflected Cross-Site Scripting

## Definition
Reflected XSS occurs when user input is immediately returned in a response without proper output encoding.

## Goal
Observe unsafe reflection of search input on a local demo page.

## How it is applied on ROSOMA
The `/search?q=` page reflects the query value into the HTML response without proper sanitization.

## Steps
1. Open `/search`.
2. Enter text in the search box.
3. Submit the form.
4. Observe the text reflected in the result page.

## Expected result
The page displays user-controlled text in the response.

## Screenshot placeholder
Add screenshot here.

## Mitigation / prevention
Encode output for the HTML context, validate input, use templating auto-escaping, and apply a Content Security Policy.
