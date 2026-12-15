# Asset Migration

## Summary

This document tracks placeholder and invalid external resources that were replaced or queued for replacement during the content foundation pass.

| Old Asset | Location | Replacement | Status |
|---|---|---|---|
| `http://fonts.googleapis.com/...` | `index.html`, `blog.html`, `blog-details.html`, `404.html` | `https://fonts.googleapis.com/...` | Replaced |
| `http://placehold.it/150x134` | `index.html` | `images/neutral-placeholder.svg` | Replaced |
| `http://placehold.it/700x475` | `index.html`, `blog.html` | `images/neutral-placeholder.svg` | Replaced |
| `http://placehold.it/1300x882` | `blog-details.html` | `images/neutral-placeholder.svg` | Replaced |
| `http://placehold.it/255x308` | `blog-details.html` | `images/neutral-placeholder.svg` | Replaced |
| `http://placehold.it/804x1080/474645` | `css/style.css` | `images/neutral-placeholder.svg` | Replaced |
| `http://placehold.it/1608x1080/000` | `css/style.css` | `images/neutral-placeholder.svg` | Replaced |
| `http://www.yourdomain.com/send-email.php` | `js/sendemail.js` | `send-email.php` | Replaced |

## Notes

- The neutral placeholder asset is local and does not depend on external hosting.
- Legacy JavaScript libraries were not removed in this step.
