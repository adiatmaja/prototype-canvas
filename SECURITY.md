# Security

## What the kit trusts

A board is a page its author wrote, and the kit treats it that way: it runs in the same document as
the screens, and it shows a frame's note with the markup the author gave it. Open a board from
someone else as you would open any HTML file from them.

The kit itself makes no network request, loads nothing from another origin and stores only the
review (comments and approvals) in the browser's local storage, under a key that carries the
board's own path.

## Reporting a vulnerability

If you find a way for the kit to do something a board's author did not write (for example, text
typed into a review that ends up running as markup), please report it privately: on the
repository's **Security** tab, choose **Report a vulnerability**. Please do not open a public
issue for it.

Fixes go into the newest release; older tags are not patched.
