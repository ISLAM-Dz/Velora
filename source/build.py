#!/usr/bin/env python3
"""Transform the Google Stitch export into the final VELORA static site."""
import re, os, json, glob
from mapping import KEYMAP_IDX
from catalog import CAT

SRC = 'stitch/stitch_velora_boutique_hotel_website'
OUT = 'web'
PAGES = {  # stitch folder -> (output file, js name, meta description)
 'velora_sanctuary_homepage': ('index.html','home',"VELORA is a five-star Mediterranean boutique hotel and coastal sanctuary: limestone architecture, sea-view residences, OLEA dining and a quiet spa."),
 'velora_stay_rooms_suites': ('stay.html','stay',"Three residences at VELORA: the Deluxe Sea View, the Mediterranean Suite and The Signature Villa."),
 'velora_deluxe_sea_view': ('deluxe-sea-view.html','room',"Deluxe Sea View at VELORA: 48 m² of limestone, timber beams and Belgian linen with a private sea balcony."),
 'velora_mediterranean_suite': ('mediterranean-suite.html','room',"The Mediterranean Suite at VELORA: a 74 m² corner suite with a living salon, travertine soaking tub and wrap-around veranda."),
 'velora_the_signature_villa': ('signature-villa.html','room',"The Signature Villa at VELORA: a 145 m² private residence with a heated plunge pool, olive garden and dedicated host."),
 'velora_experiences': ('experiences.html','experiences',"Private experiences at VELORA: coastal boat days, clay tennis, vineyard visits, ceramic studios and cliffside aperitivo."),
 'velora_olea_dining_gastronomy': ('dining.html','dining',"OLEA at VELORA: seasonal Mediterranean dining on a limestone terrace above the sea."),
 'velora_wellness_spa': ('wellness.html','wellness',"The VELORA Spa: a vaulted thermal pool, mineral treatments and outdoor stone baths."),
 'velora_the_hotel_our_story': ('hotel.html','hotel',"The story of VELORA: architecture, materials and a quieter kind of hospitality."),
 'velora_the_destination': ('destination.html','destination',"The VELORA destination: coves, terraced olive groves, village harbours and artisans on the Mediterranean coast."),
 'velora_visual_journal_full_gallery': ('gallery.html','gallery',"The VELORA Visual Journal: a full gallery of architecture, rooms, pools, dining, wellness and coastal experiences."),
 'velora_booking_availability_room_selection': ('booking-availability.html','booking-availability',"Choose your dates and residence at VELORA. Demonstration booking flow."),
 'velora_booking_guest_details_reservation': ('booking-details.html','booking-details',"Enter guest details to request your VELORA stay. Demonstration booking flow."),
 'velora_booking_reservation_confirmation': ('booking-confirmation.html','booking-confirmation',"Your VELORA reservation request summary. Demonstration booking flow."),
 'velora_contact_private_concierge': ('contact.html','contact',"Contact the VELORA private concierge for stays, dining, wellness and private experiences."),
}
ROUTES = {'/':'index.html','/hotel':'hotel.html','/stay':'stay.html','/stay/deluxe-sea-view':'deluxe-sea-view.html',
 '/stay/mediterranean-suite':'mediterranean-suite.html','/stay/signature-villa':'signature-villa.html','/experiences':'experiences.html',
 '/dining':'dining.html','/wellness':'wellness.html','/gallery':'gallery.html','/destination':'destination.html','/contact':'contact.html',
 '/booking/availability':'booking-availability.html','/booking/details':'booking-details.html','/booking/confirmation':'booking-confirmation.html'}

urlmap = json.load(open('urlmap.json'))
KEY2N = {k: KEYMAP_IDX[i] for i, k in enumerate(urlmap.keys())}   # 11-char key -> image number
def slug_of_url(u): return CAT[KEY2N[u.split('/aida/')[1][2:13]]][0]
USED = {}   # slug -> set(pages)

URL_RE = re.compile(r'https://lh3\.googleusercontent\.com/aida/[A-Za-z0-9_\-]+')

def img_tag(m, page, state):
    t = m.group(0)
    s = re.search(r'\ssrc="(https://lh3[^"]+)"', t)
    if not s:
        # dynamic image (modal / lightbox): give it a valid transparent placeholder, JS fills it later
        t = re.sub(r'\ssrc(?=\s|>)', ' src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="', t, count=1)
        return t
    slug = slug_of_url(s.group(1)); USED.setdefault(slug, set()).add(page)
    n = [k for k, v in CAT.items() if v[0] == slug][0]
    w, h = DIMS[n]
    hero = 'absolute inset-0' in t
    state['i'] += 1
    first_hero = hero and not state['hero']
    if hero: state['hero'] = True
    sizes = '100vw' if hero else '(min-width: 1024px) 58vw, 100vw'
    t = t.replace(s.group(0), f' src="assets/img/{slug}-xl.webp" srcset="assets/img/{slug}-sm.webp 480w, assets/img/{slug}-md.webp 1000w, assets/img/{slug}-xl.webp 2000w" sizes="{sizes}" width="{w}" height="{h}"')
    attrs = ' decoding="async"' + (' fetchpriority="high"' if first_hero else ' loading="lazy"')
    if first_hero: pass
    return t[:-1].rstrip() + attrs + '>'

inv = json.load(open('inventory.json'))
DIMS = {it['n']: (it['w'] if it['w'] <= 2000 else 2000, round(it['h'] * (min(it['w'], 2000) / it['w']))) for it in inv}

def js_img(m):
    slug = slug_of_url(m.group(0)); USED.setdefault(slug, set()).add('(script)')
    return f'assets/img/{slug}-md.webp'

def fix_routes_html(h):
    def rep(m):
        p, q = m.group(1), m.group(2) or ''
        return f'href="{ROUTES[p]}{q}"' if p in ROUTES else m.group(0)
    return re.sub(r'href="(/[a-z/\-]*)(\?[^"]*)?"', rep, h)

DRAWER_RE = re.compile(r"(?:[ \t]*//[^\n]*[Dd]rawer\n)?[ \t]*var mobileOpen = .*?(?:mobileLinks|document\.querySelectorAll\('\.mobile-nav-link'\))\.forEach\(function \((?:link|l)\) \{.*?\}\);\n", re.S)
NEWS_RE = re.compile(r"(?:[ \t]*//[^\n]*[Nn]ewsletter[^\n]*\n)?[ \t]*var nlForm = .*?nlForm\.reset\(\);\s*\}\);\s*\}\n", re.S)

HOME_PATCH = """
/* Reservation bar: future default dates, validation, and a hand-off into the booking flow */
(function () {
  var form = document.getElementById('booking-form');
  var cin = document.getElementById('checkin-input'), cout = document.getElementById('checkout-input');
  if (!form || !cin || !cout) return;
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function plus(d, n) { var c = new Date(d.getTime()); c.setDate(c.getDate() + n); return c; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  cin.min = iso(today); cin.value = iso(plus(today, 14));
  cout.min = iso(plus(today, 15)); cout.value = iso(plus(today, 19));
  cin.addEventListener('change', function () {
    if (!cin.value) return;
    var next = iso(plus(new Date(cin.value + 'T00:00:00'), 1));
    cout.min = next;
    if (!cout.value || cout.value < next) cout.value = iso(plus(new Date(cin.value + 'T00:00:00'), 4));
  });
  var msg = document.createElement('p');
  msg.id = 'booking-error'; msg.setAttribute('role', 'alert'); msg.hidden = true;
  msg.className = 'mt-4 font-body text-body-md text-error';
  form.appendChild(msg);
  form.addEventListener('submit', function (e) {
    if (!cin.value || !cout.value || cin.value < iso(today) || cout.value <= cin.value) {
      e.stopImmediatePropagation(); e.preventDefault();
      msg.textContent = cin.value && cin.value < iso(today) ? 'Check-in must be today or later.' : 'Check-out must be at least one night after check-in.';
      msg.hidden = false; return;
    }
    msg.hidden = true;
  }, true);
  form.addEventListener('submit', function () {
    var guests = parseInt(document.getElementById('guests-input').value, 10) || 2;
    var roomsVal = document.getElementById('rooms-input').value;
    var qs = new URLSearchParams({ checkin: cin.value, checkout: cout.value, guests: String(guests), rooms: roomsVal === '2 Suites' ? '2' : '1' });
    if (roomsVal === 'Private Villa') qs.set('room', 'signature-villa');
    var cta = document.querySelector('#booking-result a');
    if (cta) { cta.href = 'booking-availability.html?' + qs.toString(); cta.textContent = 'Choose your residence'; }
  });
})();
"""

def process(folder):
    out, jsname, desc = PAGES[folder]
    h = open(f'{SRC}/{folder}/code.html', encoding='utf-8').read()
    title = re.search(r'<title>(.*?)</title>', h, re.S).group(1).strip()
    body = h[h.index('<body'):]
    # restore viewport-relative classes that Stitch froze to pixels
    def vh(m):
        tag = m.group(0)
        mm = re.search(r'data-stitch-vh="([^"=]+)===([^"]+)"', tag)
        if mm: tag = tag.replace(mm.group(1), mm.group(2), 1)
        return re.sub(r'\sdata-stitch-vh="[^"]*"', '', tag)
    body = re.sub(r'<[a-z0-9]+\b[^>]*data-stitch-vh="[^"]*"[^>]*>', vh, body)
    # extract inline page script (last inline script)
    scripts = list(re.finditer(r'<script\b[^>]*>(.*?)</script>', body, re.S))
    sm = scripts[-1]; js = sm.group(1)
    body = body[:sm.start()] + body[sm.end():]
    body = re.sub(r'\sdata-stitch-[a-z\-]+="[^"]*"', '', body)
    # images
    state = {'i': 0, 'hero': False}
    body = re.sub(r'<img\b[^>]*>', lambda m: img_tag(m, out, state), body, flags=re.S)
    body = fix_routes_html(body)
    # dynamic lightbox sources: point each trigger at the full-size version of its own thumbnail
    def lb(m):
        el = m.group(0)
        im = re.search(r'<img[^>]*\ssrc="(assets/img/[^"]+-xl\.webp)"', el)
        return re.sub(r'data-lightbox-src="[^"]*"', f'data-lightbox-src="{im.group(1)}"', el, count=1) if im else el
    body = re.sub(r'<button\b[^>]*data-lightbox-src=.*?</button>', lb, body, flags=re.S)
    # footer: reachability of Destination + Contact, honest demo links for social / legal
    body = body.replace('<a href="gallery.html" class="font-body text-body-md text-warm-ivory/85 hover:text-white">Gallery</a>',
      '<a href="gallery.html" class="font-body text-body-md text-warm-ivory/85 hover:text-white">Gallery</a>\n            <a href="destination.html" class="font-body text-body-md text-warm-ivory/85 hover:text-white">The Destination</a>\n            <a href="contact.html" class="font-body text-body-md text-warm-ivory/85 hover:text-white">Private Concierge</a>')
    body = re.sub(r'<a href="#top" class="hover:text-warm-ivory">([^<]+)</a>', r'<a href="#" data-demo-link="\1" class="hover:text-warm-ivory">\1</a>', body)
    body = body.replace('min-h-[1024px]', 'min-h-screen')
    # JS
    js = URL_RE.sub(js_img, js)
    js = re.sub(r"(['\"])/booking/(availability|details|confirmation)", r"\1booking-\2.html", js)
    js = DRAWER_RE.sub('', js); js = NEWS_RE.sub('', js)
    js = re.sub(r"//[^\n]*(?:Mobile [Dd]rawer|Newsletter)[^\n]*\n\s*\n", '', js)
    js = '\n'.join(l[4:] if l.startswith('    ') else l for l in js.strip('\n').split('\n'))
    js = '/* VELORA — %s page behaviour (shared behaviour lives in common.js) */\n%s\n' % (out, js.strip())
    if out == 'index.html':
        js += HOME_PATCH
    jsfile = f'assets/js/{out[:-5]}.js'
    open(f'{OUT}/{jsfile}', 'w', encoding='utf-8').write(js)
    body = body.replace('</body>', f'  <script src="assets/js/common.js"></script>\n  <script src="{jsfile}"></script>\n</body>') if '</body>' in body else body
    # lang / head
    head = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#F7F5EF">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/cormorant-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/site.css">
</head>
'''
    body = body.replace('<body class="', '<body class="', 1)
    body = re.sub(r'(<body[^>]*>)', r'\1\n  <a href="#top" class="skip-link">Skip to content</a>', body, count=1)
    open(f'{OUT}/{out}', 'w', encoding='utf-8').write(head + body.strip() + '\n')
    return out

if __name__ == '__main__':
    os.makedirs(f'{OUT}/assets/js', exist_ok=True)
    done = [process(f) for f in PAGES]
    json.dump({k: sorted(v) for k, v in USED.items()}, open('used_images.json', 'w'), indent=1)
    print(len(done), 'pages;', len(USED), 'distinct images referenced')
