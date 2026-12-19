# VELORA — Image inventory & integration report

All **81 supplied images** are integrated; none were generated, replaced or added. Each is shipped in three WebP sizes
(`-sm` 480 w, `-md` 1000 w, `-xl` ≤2000 w) and served through `srcset`. Original filenames contained spaces and parentheses
(e.g. `Create one standalone_ … .png (13).webp`), so they were given stable semantic names; the first column keeps the
original-to-new mapping. Numbering (01–81) follows the alphabetical order of the original filenames.

## How mapping was done
1. Every image was viewed (contact sheets) and its dimensions recorded.
2. The Stitch export references **106 distinct remote image URLs** (room cards, heroes, modal/lightbox sources and gallery plates
   reuse different renders of the same subject). Each URL was matched to the supplied image whose content and orientation fit
   the alt text and slot (portrait photos only where Stitch used portrait/tall slots).
3. With 81 images for 106 slots, 25 placements necessarily share a photograph. Sharing is limited to **different pages**
   (no photograph appears twice on the same page) and favours consistency, e.g. each room keeps the same image on Stay,
   booking and home cards.
4. Dynamic images (room modal, booking/confirmation thumbnails, gallery lightbox, `data-lightbox-src`) were traced in the
   page scripts and rewired to local files.

## Uncertain matches (closest visual fit chosen)
- Image 65 (`restaurant-pergola-terrace`) is only 1344×756; it is used only in a small card, never full-bleed.
- Sunset/dusk heroes and CTA bands are served by a small pool of dusk images (23, 29, 40, 41, 44, 61, 73, 77), so some bands
  are a looser match to the Stitch alt text (e.g. “golden-hour terrace”).
- Only one indoor-dining photograph (10) and one tennis photograph (09) were supplied, so they serve every slot of that subject.

| # | Original file | Final asset | Size (ratio) | Content | Used on |
|---|---|---|---|---|---|
| 01 | `Create one standalone_ photorealistic luxury hospitality or.png (1).webp` | `assets/img/olea-heirloom-tomatoes-*.webp` | 2336×1752 (4:3) | Heirloom tomatoes, olive oil and rosemary on an olive-wood board | dining |
| 02 | `Create one standalone_ photorealistic luxury hospitality or.png (10).webp` | `assets/img/village-alley-harbour-*.webp` | 2336×1752 (4:3) | Whitewashed village alley opening to a harbour with wooden boats | gallery |
| 03 | `Create one standalone_ photorealistic luxury hospitality or.png (11).webp` | `assets/img/terraced-olive-garden-*.webp` | 2336×1752 (4:3) | Terraced garden with cypress and suites above a bay | destination |
| 04 | `Create one standalone_ photorealistic luxury hospitality or.png (12).webp` | `assets/img/arched-loggia-olive-*.webp` | 2336×1752 (4:3) | Arched stone loggia framing an olive tree | gallery |
| 05 | `Create one standalone_ photorealistic luxury hospitality or.png (13).webp` | `assets/img/market-table-figs-*.webp` | 2336×1752 (4:3) | Coastal market table with figs, lemons and baskets under olive trees | destination |
| 06 | `Create one standalone_ photorealistic luxury hospitality or.png (2).webp` | `assets/img/boat-along-cliffs-*.webp` | 2336×1752 (4:3) | Wooden boat cruising along a rocky headland | experiences, gallery |
| 07 | `Create one standalone_ photorealistic luxury hospitality or.png (3).webp` | `assets/img/coastal-path-rosemary-*.webp` | 2336×1752 (4:3) | Limestone coastal path edged by rosemary above the sea | experiences |
| 08 | `Create one standalone_ photorealistic luxury hospitality or.png (4).webp` | `assets/img/ceramic-studio-*.webp` | 2336×1752 (4:3) | Ceramic studio with stoneware on timber shelves | experiences, gallery |
| 09 | `Create one standalone_ photorealistic luxury hospitality or.png (5).webp` | `assets/img/clay-tennis-court-*.webp` | 2336×1752 (4:3) | Clay tennis court beneath cypress trees | experiences |
| 10 | `Create one standalone_ photorealistic luxury hospitality or.png (6).webp` | `assets/img/olea-vaulted-dining-room-*.webp` | 2336×1752 (4:3) | OLEA indoor dining room with vaulted arches and oak tables | dining, gallery |
| 11 | `Create one standalone_ photorealistic luxury hospitality or.png (7).webp` | `assets/img/coastal-vineyard-*.webp` | 2336×1752 (4:3) | Terraced coastal vineyard above the sea | experiences, gallery |
| 12 | `Create one standalone_ photorealistic luxury hospitality or.png (8).webp` | `assets/img/reception-lounge-*.webp` | 2720×1530 (16:9) | Quiet limestone reception and lounge with timber console | contact, hotel |
| 13 | `Create one standalone_ photorealistic luxury hospitality or.png (9).webp` | `assets/img/suite-salon-veranda-*.webp` | 2336×1752 (4:3) | Mediterranean Suite salon with arched windows to the veranda | mediterranean-suite |
| 14 | `Create one standalone_ photorealistic luxury hospitality or.webp` | `assets/img/sea-terrace-lounge-*.webp` | 2336×1752 (4:3) | Stone terrace with wooden chairs and low table above the sea | deluxe-sea-view, mediterranean-suite, signature-villa, stay |
| 15 | `Create one standalone_ photorealistic luxury hospitality pho.png (1).webp` | `assets/img/spa-vaulted-thermal-pool-*.webp` | 2336×1752 (4:3) | Indoor thermal pool with travertine columns and skylight | index, wellness |
| 16 | `Create one standalone_ photorealistic luxury hospitality pho.png (10).webp` | `assets/img/cypress-garden-path-*.webp` | 1752×2336 (3:4) | Stone path lined with cypress and pine, sea beyond | experiences, index |
| 17 | `Create one standalone_ photorealistic luxury hospitality pho.png (11).webp` | `assets/img/boat-anchored-turquoise-*.webp` | 1752×2336 (3:4) | Wooden boat anchored in turquoise water by cliffs | experiences, index |
| 18 | `Create one standalone_ photorealistic luxury hospitality pho.png (12).webp` | `assets/img/courtyard-olive-stone-arch-*.webp` | 1817×2272 (1817:2272) | Sunlit courtyard with olive tree and stone arch | gallery, hotel |
| 19 | `Create one standalone_ photorealistic luxury hospitality pho.png (13).webp` | `assets/img/suite-salon-sea-arch-*.webp` | 2336×1752 (4:3) | Suite salon with linen sofa opening to the sea through an arch | booking-availability, deluxe-sea-view, index, signature-villa, stay (+ script-driven) |
| 20 | `Create one standalone_ photorealistic luxury hospitality pho.png (14).webp` | `assets/img/rocky-cove-loungers-*.webp` | 1752×2336 (3:4) | Rocky cove with linen loungers and turquoise water | index |
| 21 | `Create one standalone_ photorealistic luxury hospitality pho.png (15).webp` | `assets/img/villa-pool-terrace-*.webp` | 2336×1752 (4:3) | Villa pool terrace with loungers, pergola and olive trees | booking-availability, deluxe-sea-view, index, mediterranean-suite, stay (+ script-driven) |
| 22 | `Create one standalone_ photorealistic luxury hospitality pho.png (16).webp` | `assets/img/villa-pool-olive-lounger-*.webp` | 2336×1752 (4:3) | Pool lounger beneath an olive tree overlooking the sea | gallery, index |
| 23 | `Create one standalone_ photorealistic luxury hospitality pho.png (17).webp` | `assets/img/olea-sunset-terrace-*.webp` | 2336×1752 (4:3) | OLEA terrace laid for dinner at sunset | dining, gallery |
| 24 | `Create one standalone_ photorealistic luxury hospitality pho.png (18).webp` | `assets/img/limestone-spiral-stair-*.webp` | 1752×2336 (3:4) | Curved limestone staircase in warm light | gallery, hotel |
| 25 | `Create one standalone_ photorealistic luxury hospitality pho.png (19).webp` | `assets/img/villa-cove-panorama-*.webp` | 3061×1312 (3061:1312) | Wide view of a villa and pool above a sheltered cove | experiences |
| 26 | `Create one standalone_ photorealistic luxury hospitality pho.png (2).webp` | `assets/img/sea-bass-white-wine-*.webp` | 2336×1752 (4:3) | Roasted sea bass with lemon, olive oil and white wine | dining |
| 27 | `Create one standalone_ photorealistic luxury hospitality pho.png (20).webp` | `assets/img/limestone-linen-olive-still-life-*.webp` | 2336×1752 (4:3) | Limestone slabs, folded linen, ceramic pot and olive branch | stay |
| 28 | `Create one standalone_ photorealistic luxury hospitality pho.png (21).webp` | `assets/img/terraced-suites-aerial-*.webp` | 2720×1530 (16:9) | Aerial view of terraced limestone suites with plunge pools | stay |
| 29 | `Create one standalone_ photorealistic luxury hospitality pho.png (22).webp` | `assets/img/dusk-terrace-lanterns-*.webp` | 2720×1530 (16:9) | Dusk terrace lounge lit by lanterns above the sea | index |
| 30 | `Create one standalone_ photorealistic luxury hospitality pho.png (23).webp` | `assets/img/sea-bass-terrace-table-*.webp` | 2336×1752 (4:3) | Sea bass, wine and tomatoes on a terrace table | gallery, index |
| 31 | `Create one standalone_ photorealistic luxury hospitality pho.png (24).webp` | `assets/img/pergola-lunch-table-*.webp` | 2336×1752 (4:3) | Lunch table laid under a vine-covered stone pergola | dining |
| 32 | `Create one standalone_ photorealistic luxury hospitality pho.png (25).webp` | `assets/img/limestone-rain-shower-*.webp` | 2336×1752 (4:3) | Walk-in limestone shower with a window to the sea | deluxe-sea-view |
| 33 | `Create one standalone_ photorealistic luxury hospitality pho.png (26).webp` | `assets/img/private-sea-terrace-chairs-*.webp` | 2336×1752 (4:3) | Private pergola terrace with woven chairs above the sea | contact, deluxe-sea-view |
| 34 | `Create one standalone_ photorealistic luxury hospitality pho.png (27).webp` | `assets/img/deluxe-bedroom-timber-beams-*.webp` | 2336×1752 (4:3) | Deluxe Sea View bedroom with timber beams and sea doors | booking-availability, booking-confirmation, booking-details, deluxe-sea-view, index, mediterranean-suite, signature-villa, stay (+ script-driven) |
| 35 | `Create one standalone_ photorealistic luxury hospitality pho.png (28).webp` | `assets/img/villa-pavilion-hearth-*.webp` | 2336×1752 (4:3) | Villa living pavilion with timber ceiling and travertine hearth | signature-villa |
| 36 | `Create one standalone_ photorealistic luxury hospitality pho.png (29).webp` | `assets/img/bedroom-beams-arched-door-*.webp` | 2336×1752 (4:3) | Bedroom with beamed ceiling, headboard and arched door | gallery |
| 37 | `Create one standalone_ photorealistic luxury hospitality pho.png (3).webp` | `assets/img/minibar-console-carafe-*.webp` | 2336×1752 (4:3) | Limestone console with ceramic carafe and amber bottles | deluxe-sea-view |
| 38 | `Create one standalone_ photorealistic luxury hospitality pho.png (30).webp` | `assets/img/olive-garden-stone-path-*.webp` | 2336×1752 (4:3) | Private olive garden path between dry stone walls | signature-villa |
| 39 | `Create one standalone_ photorealistic luxury hospitality pho.png (31).webp` | `assets/img/cove-stone-steps-daybeds-*.webp` | 2336×1752 (4:3) | Limestone steps and daybeds descending to a cove | experiences, gallery |
| 40 | `Create one standalone_ photorealistic luxury hospitality pho.png (32).webp` | `assets/img/cliff-suites-golden-hour-*.webp` | 2720×1530 (16:9) | Cliff-edge suites in golden-hour light | hotel |
| 41 | `Create one standalone_ photorealistic luxury hospitality pho.png (33).webp` | `assets/img/sunset-dining-terrace-*.webp` | 2720×1530 (16:9) | Dining terrace at sunset with lanterns and sea | dining |
| 42 | `Create one standalone_ photorealistic luxury hospitality pho.png (34).webp` | `assets/img/living-pavilion-timber-*.webp` | 2336×1752 (4:3) | Open timber-ceilinged living pavilion with linen sofas | gallery |
| 43 | `Create one standalone_ photorealistic luxury hospitality pho.png (35).webp` | `assets/img/pergola-lounge-olive-*.webp` | 2336×1752 (4:3) | Pergola lounge among olive trees overlooking the sea | contact, hotel |
| 44 | `Create one standalone_ photorealistic luxury hospitality pho.png (36).webp` | `assets/img/villa-pool-dusk-*.webp` | 2720×1530 (16:9) | Villa pool at dusk with lit stone house | signature-villa |
| 45 | `Create one standalone_ photorealistic luxury hospitality pho.png (37).webp` | `assets/img/stone-soaking-tub-herbs-*.webp` | 2336×1752 (4:3) | Carved stone bath among Mediterranean herbs | gallery |
| 46 | `Create one standalone_ photorealistic luxury hospitality pho.png (4).webp` | `assets/img/veranda-breakfast-table-*.webp` | 2336×1752 (4:3) | Wrap-around veranda with private breakfast table | mediterranean-suite |
| 47 | `Create one standalone_ photorealistic luxury hospitality pho.png (5).webp` | `assets/img/suite-bedroom-open-doors-*.webp` | 2336×1752 (4:3) | Suite bedroom with limewash walls and open terrace doors | mediterranean-suite |
| 48 | `Create one standalone_ photorealistic luxury hospitality pho.png (6).webp` | `assets/img/travertine-bath-arched-window-*.webp` | 2336×1752 (4:3) | Carved travertine soaking tub beside an arched window | mediterranean-suite |
| 49 | `Create one standalone_ photorealistic luxury hospitality pho.png (7).webp` | `assets/img/spa-pavilion-linen-curtains-*.webp` | 1752×2336 (3:4) | Open-air spa pavilion with sheer linen curtains | experiences, index |
| 50 | `Create one standalone_ photorealistic luxury hospitality pho.png (8).webp` | `assets/img/infinity-pool-cliff-villas-*.webp` | 2720×1530 (16:9) | Cliff-edge infinity pool with villas along the headland | gallery |
| 51 | `Create one standalone_ photorealistic luxury hospitality pho.png (9).webp` | `assets/img/morning-coffee-terrace-*.webp` | 2336×1752 (4:3) | Morning coffee and croissant on a sea-view terrace | index |
| 52 | `Create one standalone_ photorealistic luxury hospitality pho.webp` | `assets/img/candlelit-evening-table-*.webp` | 2336×1752 (4:3) | Candlelit table on the terrace at dusk | dining, gallery |
| 53 | `Create one standalone_ photorealistic luxury spa and hospita.png (1).webp` | `assets/img/loggia-chaise-longues-*.webp` | 2336×1752 (4:3) | Arched loggia with chaise longues and linen | gallery |
| 54 | `Create one standalone_ photorealistic luxury spa and hospita.png (2).webp` | `assets/img/spa-treatment-arched-door-*.webp` | 2336×1752 (4:3) | Spa treatment room with arched door and linen bed | gallery |
| 55 | `Create one standalone_ photorealistic luxury spa and hospita.png (3).webp` | `assets/img/wellness-herbs-stones-oil-*.webp` | 2336×1752 (4:3) | Wild herbs, warm stones and oil bowls on limestone | wellness |
| 56 | `Create one standalone_ photorealistic luxury spa and hospita.webp` | `assets/img/spa-courtyard-pool-arches-*.webp` | 2720×1530 (16:9) | Vaulted spa pool room opening to olive trees | gallery, wellness |
| 57 | `Photorealistic editorial hospitality and destination photogr.png (1).webp` | `assets/img/fig-basket-olive-oil-*.webp` | 1817×2272 (1817:2272) | Basket of lemons and figs with olive oil on stone | gallery |
| 58 | `Photorealistic editorial hospitality and destination photogr.png (2).webp` | `assets/img/secluded-turquoise-cove-*.webp` | 2336×1752 (4:3) | Secluded turquoise cove below limestone rocks | destination, gallery |
| 59 | `Photorealistic editorial hospitality and destination photogr.png (3).webp` | `assets/img/villa-bedroom-sheer-linen-*.webp` | 2336×1752 (4:3) | Villa primary bedroom with sheer linen drapery | signature-villa |
| 60 | `Photorealistic editorial hospitality and destination photogr.png (4).webp` | `assets/img/potter-workshop-*.webp` | 2336×1752 (4:3) | Potter's workshop with wheel and terracotta | destination |
| 61 | `Photorealistic editorial hospitality and destination photogr.png (5).webp` | `assets/img/coastal-sunset-headland-*.webp` | 2720×1530 (16:9) | Sunset over calm sea and headland silhouettes | destination |
| 62 | `Photorealistic editorial hospitality and destination photogr.png (6).webp` | `assets/img/village-lane-bougainvillea-*.webp` | 2336×1752 (4:3) | Whitewashed village lane with bougainvillea | destination |
| 63 | `Photorealistic editorial hospitality and destination photogr.png (7).webp` | `assets/img/infinity-pool-morning-*.webp` | 2720×1530 (16:9) | Infinity pool and loungers in morning sunlight | gallery, index |
| 64 | `Photorealistic editorial hospitality and destination photogr.webp` | `assets/img/boat-golden-hour-headland-*.webp` | 2720×1530 (16:9) | Wooden boat speeding toward a headland | destination |
| 65 | `Photorealistic editorial hospitality photograph for VELORA_.webp` | `assets/img/restaurant-pergola-terrace-*.webp` | 1344×756 (16:9) | Restaurant pergola terrace set for lunch by the sea | index |
| 66 | `Photorealistic editorial hospitality photography for VELORA_.png (1).webp` | `assets/img/hillside-suites-turquoise-bay-*.webp` | 2720×1530 (16:9) | Hillside suites above a turquoise bay | hotel |
| 67 | `Photorealistic editorial hospitality photography for VELORA_.png (10).webp` | `assets/img/coast-aerial-turquoise-bays-*.webp` | 2720×1530 (16:9) | Aerial coastline with pool and turquoise bays | destination, gallery |
| 68 | `Photorealistic editorial hospitality photography for VELORA_.png (11).webp` | `assets/img/arched-colonnade-courtyard-*.webp` | 2336×1752 (4:3) | Arched colonnade courtyard framing an olive tree | hotel |
| 69 | `Photorealistic editorial hospitality photography for VELORA_.png (12).webp` | `assets/img/villa-living-room-open-*.webp` | 2336×1752 (4:3) | Open-air villa living room with linen sofas | gallery |
| 70 | `Photorealistic editorial hospitality photography for VELORA_.png (13).webp` | `assets/img/pergola-arches-terrace-sofa-*.webp` | 2336×1752 (4:3) | Arched pergola terrace with sofa over the sea | experiences |
| 71 | `Photorealistic editorial hospitality photography for VELORA_.png (14).webp` | `assets/img/travertine-stair-window-*.webp` | 2336×1752 (4:3) | Travertine staircase with small window and vessel | index |
| 72 | `Photorealistic editorial hospitality photography for VELORA_.png (15).webp` | `assets/img/hillside-villas-olives-*.webp` | 2720×1530 (16:9) | Hillside villas among olive trees above the sea | index |
| 73 | `Photorealistic editorial hospitality photography for VELORA_.png (2).webp` | `assets/img/terraces-lantern-dusk-*.webp` | 2720×1530 (16:9) | Aerial dusk view of terraces and dining terrace | booking-confirmation, gallery |
| 74 | `Photorealistic editorial hospitality photography for VELORA_.png (3).webp` | `assets/img/infinity-pool-edge-sea-*.webp` | 2720×1530 (16:9) | Infinity pool edge dissolving into the sea | hotel |
| 75 | `Photorealistic editorial hospitality photography for VELORA_.png (4).webp` | `assets/img/pavilions-on-headland-*.webp` | 2720×1530 (16:9) | Limestone pavilions on a headland with a cove | gallery, hotel |
| 76 | `Photorealistic editorial hospitality photography for VELORA_.png (5).webp` | `assets/img/spa-treatment-niche-*.webp` | 2336×1752 (4:3) | Spa treatment room with plaster niche | wellness |
| 77 | `Photorealistic editorial hospitality photography for VELORA_.png (6).webp` | `assets/img/pool-courtyard-twilight-*.webp` | 2720×1530 (16:9) | Courtyard pool at twilight between olive trees | wellness |
| 78 | `Photorealistic editorial hospitality photography for VELORA_.png (7).webp` | `assets/img/spa-relaxation-lounge-*.webp` | 2336×1752 (4:3) | Relaxation lounge with daybeds and billowing curtains | wellness |
| 79 | `Photorealistic editorial hospitality photography for VELORA_.png (8).webp` | `assets/img/outdoor-stone-tub-garden-*.webp` | 1817×2272 (1817:2272) | Outdoor stone bath in an olive garden | wellness |
| 80 | `Photorealistic editorial hospitality photography for VELORA_.png (9).webp` | `assets/img/limestone-still-life-ceramic-*.webp` | 1817×2272 (1817:2272) | Limestone, linen, ceramic and olive branch still life | gallery, hotel |
| 81 | `Photorealistic editorial hospitality photography for VELORA_.webp` | `assets/img/courtyard-arched-doorway-*.webp` | 1817×2272 (1817:2272) | Courtyard with arched doorway, olive tree and bench | index |
