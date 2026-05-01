# Reflected XSS

## Attack definition
Reflected XSS happens when request input is returned in HTML without proper escaping.

## Where it exists in ROSOMA
Route: `/search?q=`

## Steps to test manually
1. Open `/search`.
2. Enter test text in the search box.
3. Submit and observe the reflected query on the result page.

## Expected result
The search query is reflected into the HTML response.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Escape output by context, use templating auto-escaping, and add a strict Content Security Policy.
