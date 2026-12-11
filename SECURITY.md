# Security

## What the kit trusts

| Subject | What the kit does |
|---|---|
| The board | Treats it as a page its author wrote: the kit runs in the same document as the screens and shows a frame's note with the markup the author gave it. Open a board from someone else as you would open any HTML file from them |
| The network | Makes no request and loads nothing from another origin |
| Local storage | Keeps two things and nothing else: the review (comments and approvals), under a key that carries the board's own path, and how you set the view (theme, text size, panel widths and what is shown) |

## Reporting a vulnerability

If you find a way for the kit to do something a board's author did not write (for example, text
typed into a review that ends up running as markup), please report it privately: on the
repository's **Security** tab, choose **Report a vulnerability**. Please do not open a public
issue for it.

Fixes go into the newest release; older tags are not patched.
