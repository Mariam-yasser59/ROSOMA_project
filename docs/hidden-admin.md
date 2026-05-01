# Hidden Admin / Forced Browsing

## Attack definition
Forced browsing happens when unlinked pages can still be discovered and accessed directly.

## Where it exists in ROSOMA
Route: `/admin-hidden-panel`

## Steps to test manually
1. Review `/robots.txt` or HTML comments.
2. Discover the hidden route.
3. Visit it directly.

## Expected result
The fake hidden admin panel is accessible.

## Screenshot placeholder
Add screenshot here.

## Mitigation idea
Never rely on hidden URLs. Require authentication and authorization for admin pages.
