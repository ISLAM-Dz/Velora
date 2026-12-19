/* VELORA — index.html page behaviour (shared behaviour lives in common.js) */
(function () {
  // Sticky header transition
  var header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('bg-surface', 'text-on-surface', 'border-outline-variant');
      header.classList.remove('text-white', 'border-white/15');
    } else {
      header.classList.remove('bg-surface', 'text-on-surface', 'border-outline-variant');
      header.classList.add('text-white', 'border-white/15');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();


  // Reservation bar interaction
  var bookingForm = document.getElementById('booking-form');
  var bookingResult = document.getElementById('booking-result');
  var bookingSummary = document.getElementById('booking-summary-text');
  if (bookingForm && bookingResult && bookingSummary) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var checkin = document.getElementById('checkin-input').value;
      var checkout = document.getElementById('checkout-input').value;
      var guests = document.getElementById('guests-input').value;
      var rooms = document.getElementById('rooms-input').value;
      bookingSummary.textContent = 'Suites available for ' + guests + ' (' + rooms + ') from ' + checkin + ' to ' + checkout + '.';
      bookingResult.hidden = false;
    });
  }


  // Room detail modal
  var roomData = {
    deluxe: {
      title: 'Deluxe Sea View',
      meta: 'Seafront Room · 48 m²',
      rate: 'From €680 / night',
      img: 'assets/img/deluxe-bedroom-timber-beams-md.webp',
      desc: 'Sunlit limestone walls, exposed timber beams, and a shaded private terrace overlooking the coastal pines and open horizon.',
      amenities: ['King Organic Linen Bed', 'Walk-in Limestone Rain Shower', 'Private Sea Terrace', 'Artisanal Minibar']
    },
    suite: {
      title: 'Mediterranean Suite',
      meta: 'Corner Suite · 74 m²',
      rate: 'From €1,150 / night',
      img: 'assets/img/suite-salon-sea-arch-md.webp',
      desc: 'An expansive living salon dressed in natural linen, travertine stone, and hand-thrown ceramics opening onto a wrap-around veranda.',
      amenities: ['Separate Living Salon', 'Deep Travertine Soaking Tub', 'Wrap-around Sea Veranda', 'Private Breakfast Service']
    },
    villa: {
      title: 'The Signature Villa',
      meta: 'Private Residence · 145 m²',
      rate: 'From €2,400 / night',
      img: 'assets/img/villa-pool-terrace-md.webp',
      desc: 'Secluded at the headland edge with a heated infinity plunge pool, olive pergola, outdoor dining terrace, and dedicated villa host.',
      amenities: ['Heated Infinity Plunge Pool', 'Private Olive Garden', 'Outdoor Dining Pergola', 'Dedicated Villa Host']
    }
  };

  var roomModal = document.getElementById('room-modal');
  var roomModalClose = document.getElementById('room-modal-close');
  var roomModalReserve = document.getElementById('room-modal-reserve');

  document.querySelectorAll('.open-room-modal').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-room-key');
      var item = roomData[key];
      if (!item || !roomModal) return;
      document.getElementById('room-modal-title').textContent = item.title;
      document.getElementById('room-modal-meta').textContent = item.meta;
      document.getElementById('room-modal-rate').textContent = item.rate;
      var imgEl = document.getElementById('room-modal-img');
      imgEl.src = item.img;
      imgEl.alt = item.title;
      document.getElementById('room-modal-desc').textContent = item.desc;
      var amContainer = document.getElementById('room-modal-amenities');
      amContainer.innerHTML = '';
      item.amenities.forEach(function (am) {
        var span = document.createElement('span');
        span.className = 'bg-surface-container px-3 py-1.5 rounded-xs font-body text-body-md text-on-surface';
        span.textContent = am;
        amContainer.appendChild(span);
      });
      roomModal.hidden = false;
    });
  });

  if (roomModalClose && roomModal) {
    roomModalClose.addEventListener('click', function () { roomModal.hidden = true; });
  }
  if (roomModalReserve && roomModal) {
    roomModalReserve.addEventListener('click', function () { roomModal.hidden = true; });
  }

  // Gallery Lightbox
  var lightbox = document.getElementById('gallery-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCap = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!lightbox || !lightboxImg || !lightboxCap) return;
      lightboxImg.src = btn.getAttribute('data-lightbox-src');
      lightboxCap.textContent = btn.getAttribute('data-lightbox-caption');
      lightbox.hidden = false;
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', function () { lightbox.hidden = true; });
  }

  // Subtle section reveal on scroll
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal-section').forEach(function (sec) {
      observer.observe(sec);
    });
  } else {
    document.querySelectorAll('.reveal-section').forEach(function (sec) {
      sec.classList.add('is-visible');
    });
  }
})();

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
