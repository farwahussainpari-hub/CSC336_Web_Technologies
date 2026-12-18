# Lab 3 — DOM and Event Handling Drills

Three small, self-contained JavaScript drills. Each one is on its own page.
Covers Lectures 11–14 (DOM manipulation, events, array methods, regular expressions).

## Files
| Page | Script | Drill |
|---|---|---|
| `stepper.html` | `stepper.js` | Quantity stepper (+ / − buttons) |
| `search.html` | `search.js` | Live product search |
| `email.html` | `email.js` | Live email validation |
| – | `style.css` | Shared styles for all three pages |

## How to run
No server or install is needed. Open any of the three `.html` files in a browser
(double-click, or use VS Code Live Server).

## Drill 1 — Quantity Stepper (`stepper.html`)
- **+** increases the number by 1; **−** decreases it by 1.
- The number can never go below **1**: the − button is disabled at 1, and the
  click handler also checks the value before subtracting.
- Concepts: `addEventListener("click")`, `textContent`, the `disabled` property.

## Drill 2 — Live Search (`search.html`)
- A hardcoded array of **10 product names** is shown as a list.
- The list filters on every keystroke (`input` event) with **no page reload**.
- Matching is case-insensitive and ignores spaces around the search text.
- Shows "No products found." when nothing matches and a "Showing X of 10" counter.
- Concepts: `input` event, `Array.filter`, `Array.map`, `includes`, `replaceChildren`.

## Drill 3 — Live Email Validation (`email.html`)
- Validates the email in real time as the user types (`input` event).
- Valid: green border and **✓ Valid email address**.
- Invalid: red border and **✗** error message.
- Empty field: no message.
- Regular expression used: `/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/`
  - `^ ... $` the whole text must match
  - `[^\s@]+` one or more characters that are not spaces or `@`
  - `@` exactly one at-sign
  - `\.` a literal dot
  - `[A-Za-z]{2,}` a suffix of at least 2 letters (`com`, `pk`, `org`)
- Accepted: `a@b.com`, `name@example.co.uk`. Rejected: `abc`, `a@b`, `a b@c.com`, `@x.com`.

## Notes
- Elements are created with `createElement` and `textContent` (not `innerHTML`),
  so typed text can never be run as HTML.
- All pages have no console errors.
