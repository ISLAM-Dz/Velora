# VELORA — Boutique hotel website (15-page frontend demo)

A faithful, runnable implementation of the Google Stitch design, with the 81 supplied photographs integrated.
Plain HTML + a compiled Tailwind stylesheet + small vanilla JS files. **No backend, no build step needed to run it.**

## Run locally
Any static server works (opening the files directly also works, but a server is recommended):

```bash
cd web
python3 -m http.server 8000        # then open http://localhost:8000
# or:  npx serve .
```
Start at `index.html`. Everything is self-hosted: fonts, icons, CSS and images load with no internet connection.

## Pages
| File | Page |
|---|---|
| `index.html` | VELORA Sanctuary — Homepage |
| `stay.html` | Stay — Rooms & Suites |
| `deluxe-sea-view.html` · `mediterranean-suite.html` · `signature-villa.html` | Room pages |
| `experiences.html` · `dining.html` (OLEA) · `wellness.html` | Experiences, dining, spa |
| `hotel.html` · `destination.html` · `gallery.html` | Our story, destination, Visual Journal |
| `booking-availability.html` → `booking-details.html` → `booking-confirmation.html` | Booking flow |
| `contact.html` | Private concierge |

## Structure
```
web/
  *.html                 15 pages
  assets/css/site.css    compiled Tailwind (design tokens from the Stitch config)
  assets/js/common.js    shared: mobile drawer, newsletter, dialog focus/Esc, demo notices
  assets/js/<page>.js    page behaviour (booking state, gallery filter/lightbox, forms…)
  assets/fonts/          Cormorant Garamond, DM Sans, subsetted Material Symbols
  assets/img/            81 photographs × 3 WebP sizes
source/                  how the site was generated (optional)
  build.py, mapping.py, catalog.py, tailwind.config.js, site.src.css
```
To change styling: edit classes in the HTML, then rebuild CSS:
`npm i tailwindcss@3 @tailwindcss/forms @tailwindcss/container-queries && npx tailwindcss -c source/tailwind.config.js -i source/site.src.css -o web/assets/css/site.css --minify`
(adjust the `content` paths in the config to your layout).

## Demo behaviour (no backend)
- Booking, contact and newsletter forms validate and give feedback, but **nothing is sent, stored on a server or charged**.
  Booking state is kept in the browser (`sessionStorage`) only; confirmation numbers are generated locally and marked *DEMO*.
- Instagram / Pinterest / Privacy / Terms footer links open an honest “demonstration site” notice instead of a fake destination.
- Rates, availability and room details are illustrative.

See `IMAGE_INVENTORY.md` and `QA_REPORT.md`.
