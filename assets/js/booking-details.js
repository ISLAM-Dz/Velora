/* VELORA — booking-details.html page behaviour (shared behaviour lives in common.js) */
(function () {

  var CATALOG = {
    'deluxe-sea-view': { id: 'deluxe-sea-view', name: 'Deluxe Sea View', rate: 680, area: '48 m²', img: 'assets/img/deluxe-bedroom-timber-beams-md.webp' },
    'mediterranean-suite': { id: 'mediterranean-suite', name: 'Mediterranean Suite', rate: 1150, area: '74 m²', img: 'assets/img/suite-salon-sea-arch-md.webp' },
    'signature-villa': { id: 'signature-villa', name: 'The Signature Villa', rate: 2400, area: '145 m²', img: 'assets/img/villa-pool-terrace-md.webp' }
  };

  function toISODate(date) {
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }
  function addDays(date, days) {
    var c = new Date(date.getTime());
    c.setDate(c.getDate() + days);
    return c;
  }
  function formatDisplayDate(iso) {
    var parts = iso.split('-');
    if (parts.length !== 3) return iso;
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function diffNights(inIso, outIso) {
    var a = new Date(inIso + 'T00:00:00');
    var b = new Date(outIso + 'T00:00:00');
    return Math.max(1, Math.round((b - a) / 86400000));
  }
  function formatEuro(amount) {
    return '€' + amount.toLocaleString('en-US');
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var state = {
    checkin: toISODate(addDays(today, 14)),
    checkout: toISODate(addDays(today, 18)),
    guests: 2,
    rooms: 1,
    roomId: 'deluxe-sea-view'
  };

  // Restore from sessionStorage or query params
  try {
    var saved = sessionStorage.getItem('velora_booking_state');
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed.checkin) state.checkin = parsed.checkin;
      if (parsed.checkout) state.checkout = parsed.checkout;
      if (parsed.guests) state.guests = parsed.guests;
      if (parsed.rooms) state.rooms = parsed.rooms;
      if (parsed.selectedRoom && parsed.selectedRoom.id && CATALOG[parsed.selectedRoom.id]) {
        state.roomId = parsed.selectedRoom.id;
      }
    }
  } catch (err) {}

  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get('checkin')) state.checkin = params.get('checkin');
    if (params.get('checkout')) state.checkout = params.get('checkout');
    if (params.get('guests')) state.guests = Math.max(1, Math.min(4, parseInt(params.get('guests'), 10) || 2));
    if (params.get('rooms')) state.rooms = Math.max(1, Math.min(3, parseInt(params.get('rooms'), 10) || 1));
    if (params.get('room') && CATALOG[params.get('room')]) state.roomId = params.get('room');
  } catch (err) {}

  var guestCountSelect = document.getElementById('guest-count');
  if (guestCountSelect) {
    guestCountSelect.value = String(state.guests);
    guestCountSelect.addEventListener('change', function () {
      state.guests = parseInt(guestCountSelect.value, 10) || 2;
      renderSummary();
    });
  }

  function renderSummary() {
    var room = CATALOG[state.roomId] || CATALOG['deluxe-sea-view'];
    var nights = diffNights(state.checkin, state.checkout);
    var subtotal = room.rate * nights * state.rooms;
    var partyText = state.guests + (state.guests === 1 ? ' Guest' : ' Guests') + ' · ' + state.rooms + (state.rooms === 1 ? ' Room' : ' Rooms');
    var datesText = formatDisplayDate(state.checkin) + ' – ' + formatDisplayDate(state.checkout);

    var backUrl = 'booking-availability.html?checkin=' + encodeURIComponent(state.checkin) + '&checkout=' + encodeURIComponent(state.checkout) + '&guests=' + state.guests + '&rooms=' + state.rooms + '&room=' + encodeURIComponent(room.id);
    ['header-back-link', 'step-1-link', 'bottom-back-link', 'sidebar-back-link'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.href = backUrl;
    });

    var thumb = document.getElementById('intro-room-thumb');
    var desktopImg = document.getElementById('desktop-summary-img');
    if (thumb) thumb.src = room.img;
    if (desktopImg) desktopImg.src = room.img;

    var introName = document.getElementById('intro-room-name');
    var introMeta = document.getElementById('intro-stay-meta');
    if (introName) introName.textContent = room.name;
    if (introMeta) introMeta.textContent = nights + (nights === 1 ? ' Night' : ' Nights') + ' · ' + state.guests + (state.guests === 1 ? ' Guest' : ' Guests');

    var dRoom = document.getElementById('desktop-summary-room');
    var dArea = document.getElementById('desktop-summary-area');
    var dIn = document.getElementById('desktop-summary-checkin');
    var dOut = document.getElementById('desktop-summary-checkout');
    var dNights = document.getElementById('desktop-summary-nights');
    var dParty = document.getElementById('desktop-summary-party');
    var dRate = document.getElementById('desktop-summary-rate');
    var dSub = document.getElementById('desktop-summary-subtotal');

    if (dRoom) dRoom.textContent = room.name;
    if (dArea) dArea.textContent = room.area;
    if (dIn) dIn.textContent = formatDisplayDate(state.checkin);
    if (dOut) dOut.textContent = formatDisplayDate(state.checkout);
    if (dNights) dNights.textContent = nights + (nights === 1 ? ' Night' : ' Nights');
    if (dParty) dParty.textContent = partyText;
    if (dRate) dRate.textContent = 'From ' + formatEuro(room.rate) + ' / night';
    if (dSub) dSub.textContent = formatEuro(subtotal);

    var rRoom = document.getElementById('review-room-text');
    var rDates = document.getElementById('review-dates-text');
    var rSub = document.getElementById('review-subtotal-text');
    if (rRoom) rRoom.textContent = room.name;
    if (rDates) rDates.textContent = datesText;
    if (rSub) rSub.textContent = formatEuro(subtotal);

    var mRoom = document.getElementById('mobile-expanded-room');
    var mDates = document.getElementById('mobile-expanded-dates');
    var mParty = document.getElementById('mobile-expanded-party');
    var mTitle = document.getElementById('mobile-bar-title');
    var mSub = document.getElementById('mobile-bar-subtotal');
    if (mRoom) mRoom.textContent = room.name;
    if (mDates) mDates.textContent = datesText;
    if (mParty) mParty.textContent = partyText;
    if (mTitle) mTitle.innerHTML = '<span>' + room.name + '</span><span class="material-symbols-outlined text-title-md" aria-hidden="true">expand_less</span>';
    if (mSub) mSub.textContent = formatEuro(subtotal) + ' est.';
  }

  // Mobile Summary Expandable
  var mobileToggle = document.getElementById('mobile-summary-toggle');
  var mobileClose = document.getElementById('mobile-summary-close');
  var mobileExpanded = document.getElementById('mobile-summary-expanded');
  if (mobileToggle && mobileExpanded) {
    mobileToggle.addEventListener('click', function () {
      var nextHidden = !mobileExpanded.hidden;
      mobileExpanded.hidden = nextHidden;
      mobileToggle.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
    });
  }
  if (mobileClose && mobileExpanded) {
    mobileClose.addEventListener('click', function () {
      mobileExpanded.hidden = true;
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    });
  }

  // Form Validation & Submission
  var form = document.getElementById('guest-details-form');
  var mobileSubmitBtn = document.getElementById('mobile-submit-btn');
  var errorBanner = document.getElementById('form-error-banner');
  var errorSummary = document.getElementById('form-error-summary');

  function setFieldError(inputId, errId, isValid) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errId);
    if (input) {
      if (isValid) {
        input.classList.remove('border-error');
        input.classList.add('border-outline-variant');
      } else {
        input.classList.remove('border-outline-variant');
        input.classList.add('border-error');
      }
    }
    if (err) err.hidden = isValid;
  }

  function handleSubmit() {
    var firstName = document.getElementById('first-name').value.trim();
    var lastName = document.getElementById('last-name').value.trim();
    var email = document.getElementById('email').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var country = document.getElementById('country').value;
    var terms = document.getElementById('terms-checkbox').checked;

    var vFirst = firstName.length > 0;
    var vLast = lastName.length > 0;
    var vEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var vPhone = phone.length >= 5;
    var vCountry = country.length > 0;
    var vTerms = terms;

    setFieldError('first-name', 'err-first-name', vFirst);
    setFieldError('last-name', 'err-last-name', vLast);
    setFieldError('email', 'err-email', vEmail);
    setFieldError('phone', 'err-phone', vPhone);
    setFieldError('country', 'err-country', vCountry);
    var errTerms = document.getElementById('err-terms');
    if (errTerms) errTerms.hidden = vTerms;

    if (!vFirst || !vLast || !vEmail || !vPhone || !vCountry || !vTerms) {
      if (errorBanner) errorBanner.hidden = false;
      if (errorSummary) errorSummary.textContent = 'Check your guest contact details and accept the demonstration terms.';
      if (errorBanner) errorBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (errorBanner) errorBanner.hidden = true;

    var room = CATALOG[state.roomId] || CATALOG['deluxe-sea-view'];
    var nights = diffNights(state.checkin, state.checkout);
    var payload = {
      reference: 'VLR-DEMO-' + String(Math.floor(100000 + Math.random() * 900000)),
      checkin: state.checkin,
      checkout: state.checkout,
      nights: nights,
      guests: state.guests,
      rooms: state.rooms,
      room: room,
      subtotal: room.rate * nights * state.rooms,
      guest: {
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        country: country
      },
      preferences: {
        arrivalTime: document.getElementById('arrival-time').value,
        dietary: document.getElementById('dietary').value.trim(),
        specialRequests: document.getElementById('special-requests').value.trim(),
        accessibility: document.getElementById('accessibility').value.trim()
      }
    };

    try {
      sessionStorage.setItem('velora_demo_reservation', JSON.stringify(payload));
    } catch (err) {}

    var qs = new URLSearchParams();
    qs.set('ref', payload.reference);
    qs.set('room', room.id);
    qs.set('checkin', state.checkin);
    qs.set('checkout', state.checkout);
    qs.set('guests', String(state.guests));
    qs.set('rooms', String(state.rooms));
    qs.set('name', firstName + ' ' + lastName);
    qs.set('email', email);
    window.location.href = 'booking-confirmation.html?' + qs.toString();
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleSubmit();
    });
  }
  if (mobileSubmitBtn) {
    mobileSubmitBtn.addEventListener('click', handleSubmit);
  }

  renderSummary();
})();
