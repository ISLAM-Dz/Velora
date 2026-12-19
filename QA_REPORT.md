# VELORA — Final QA report

Tested with headless Chromium (Playwright) against a local static server, at 1440×900 (desktop) and 390×844 (mobile),
every page fully scrolled, plus scripted interaction tests.

## Automated results — all passed
| Check | Result |
|---|---|
| All 15 pages load (HTTP 200, no failed requests) | Pass |
| Broken images (desktop + mobile, 30 page loads) | 0 |
| Console / page errors | 0 |
| Horizontal overflow at 390 px and 1440 px | None on any page |
| Internal links and `#anchors` | All resolve |
| All 81 supplied images referenced by at least one page | Pass |
| Mobile drawer: open, Esc, navigate | Pass |
| Room modal (home) + Esc; lightboxes (home, gallery, room pages) | Pass |
| Gallery filter + lightbox next/previous with counter | Pass |
| Booking flow: room page → availability → select residence → details → validation errors → confirmation (data carried through) → print summary dialog | Pass |
| Contact form validation + success state; newsletter; footer demo notices | Pass |
| Homepage reservation bar: future default dates, hand-off to booking with room preselected | Pass |

## Fixes made while implementing
- Replaced the Tailwind CDN, Google Fonts and Material Symbols links with a compiled stylesheet and self-hosted fonts (works offline).
- Dynamic images: `data-lightbox-src` attributes on 5 pages pointed at Stitch placeholder files (`../../images/*.jpg`, would 404); they now point at the matching local photograph. Script-filled images (room modal, booking/confirmation thumbnails) use local files.
- Restored viewport-relative sizing (`min-h-screen`, `max-h-[75vh]`) that the export had frozen into pixel values.
- Homepage date defaults were hardcoded to past dates (June 2026); they are now computed from today.
- The Destination and Contact pages were not linked from anywhere in the export; added to the footer.
- Footer Instagram/Pinterest/Privacy/Terms pointed at `#top`; they now open a clear “demonstration site” notice.
- Added: skip link, visible focus states, focus trap + Esc + scroll-lock for all dialogs, responsive `srcset`, lazy loading, `width`/`height` to prevent layout shift, meta descriptions, favicon.
- De-duplicated the drawer/newsletter code that was copied into every page script (now in `common.js`).

## Limitations / needs a backend
- **No real bookings, payments, emails or storage.** Reservation data lives in `sessionStorage`; reference numbers (`VLR-DEMO-…`) are generated in the browser. Availability and rates are illustrative. A real implementation needs an availability/booking API, a payment gateway and transactional email.
- Contact and newsletter forms do not transmit anything.
- 25 of the 106 Stitch image slots share a photograph with a slot on a different page (only 81 images supplied); see `IMAGE_INVENTORY.md`.
- Not tested: real devices and browsers other than Chromium, or screen readers. Keyboard behaviour and focus management were implemented and exercised programmatically only.
- Visual comparison was done by reviewing rendered screenshots against the Stitch layouts, not by pixel diff.
