/* VELORA — booking-confirmation.html page behaviour (shared behaviour lives in common.js) */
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

  var data = {
    reference: 'VLR-DEMO-482910',
    checkin: toISODate(addDays(today, 14)),
    checkout: toISODate(addDays(today, 18)),
    guests: 2,
    rooms: 1,
    roomId: 'deluxe-sea-view',
    guestName: 'Elena Moretti (Demo)',
    arrivalTime: 'Flexible / Afternoon',
    dietary: '',
    specialRequests: ''
  };

  try {
    var saved = sessionStorage.getItem('velora_demo_reservation');
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed.reference) data.reference = parsed.reference;
      if (parsed.checkin) data.checkin = parsed.checkin;
      if (parsed.checkout) data.checkout = parsed.checkout;
      if (parsed.guests) data.guests = parsed.guests;
      if (parsed.rooms) data.rooms = parsed.rooms;
      if (parsed.room && parsed.room.id && CATALOG[parsed.room.id]) data.roomId = parsed.room.id;
      if (parsed.guest && (parsed.guest.firstName || parsed.guest.lastName)) {
        data.guestName = (parsed.guest.firstName + ' ' + parsed.guest.lastName).trim();
      }
      if (parsed.preferences) {
        if (parsed.preferences.arrivalTime) data.arrivalTime = parsed.preferences.arrivalTime;
        if (parsed.preferences.dietary) data.dietary = parsed.preferences.dietary;
        if (parsed.preferences.specialRequests) data.specialRequests = parsed.preferences.specialRequests;
      }
    }
  } catch (err) {}

  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get('ref')) data.reference = params.get('ref');
    if (params.get('checkin')) data.checkin = params.get('checkin');
    if (params.get('checkout')) data.checkout = params.get('checkout');
    if (params.get('guests')) data.guests = Math.max(1, Math.min(4, parseInt(params.get('guests'), 10) || 2));
    if (params.get('rooms')) data.rooms = Math.max(1, Math.min(3, parseInt(params.get('rooms'), 10) || 1));
    if (params.get('room') && CATALOG[params.get('room')]) data.roomId = params.get('room');
    if (params.get('name')) data.guestName = params.get('name');
  } catch (err) {}

  var room = CATALOG[data.roomId] || CATALOG['deluxe-sea-view'];
  var nights = diffNights(data.checkin, data.checkout);
  var subtotal = room.rate * nights * data.rooms;
  var partyText = data.guests + (data.guests === 1 ? ' Guest' : ' Guests') + ' · ' + data.rooms + (data.rooms === 1 ? ' Room' : ' Rooms');

  document.getElementById('ref-number').textContent = data.reference;
  document.getElementById('ref-guest-name').textContent = data.guestName;
  document.getElementById('ref-room-name').textContent = room.name;

  document.getElementById('overview-room-img').src = room.img;
  document.getElementById('overview-room-img').alt = room.name + ' at VELORA';
  document.getElementById('overview-room-title').textContent = room.name;
  document.getElementById('overview-room-area').textContent = room.area;
  document.getElementById('overview-checkin').textContent = formatDisplayDate(data.checkin);
  document.getElementById('overview-checkout').textContent = formatDisplayDate(data.checkout);
  document.getElementById('overview-nights').textContent = nights + (nights === 1 ? ' Night' : ' Nights');
  document.getElementById('overview-party').textContent = partyText;
  document.getElementById('overview-nightly').textContent = 'From ' + formatEuro(room.rate) + ' / night';
  document.getElementById('overview-subtotal').textContent = formatEuro(subtotal);

  var prefParts = ['Estimated Arrival: ' + data.arrivalTime];
  if (data.dietary) prefParts.push('Dietary: ' + data.dietary);
  if (data.specialRequests) prefParts.push('Notes: ' + data.specialRequests);
  document.getElementById('overview-preferences').textContent = prefParts.join(' · ');

  // View Reservation Summary action
  var viewSummaryBtn = document.getElementById('view-summary-btn');
  var overviewCard = document.getElementById('overview-card');
  if (viewSummaryBtn && overviewCard) {
    viewSummaryBtn.addEventListener('click', function () {
      overviewCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      overviewCard.classList.add('border-primary');
      setTimeout(function () {
        overviewCard.classList.remove('border-primary');
      }, 1600);
    });
  }

  // Print Request Modal
  var printBtn = document.getElementById('print-request-btn');
  var printModal = document.getElementById('print-modal');
  var printClose = document.getElementById('print-modal-close');
  var printBody = document.getElementById('print-modal-body');

  function populateModal() {
    if (!printBody) return;
    var rows = [
      ['Reference', data.reference],
      ['Status', 'Demonstration Request Received'],
      ['Guest', data.guestName],
      ['Residence', room.name + ' (' + room.area + ')'],
      ['Check-in', formatDisplayDate(data.checkin)],
      ['Check-out', formatDisplayDate(data.checkout)],
      ['Stay', nights + (nights === 1 ? ' Night' : ' Nights') + ' · ' + partyText],
      ['Starting Rate', 'From ' + formatEuro(room.rate) + ' / night'],
      ['Estimated Subtotal', formatEuro(subtotal) + ' (indicative estimate only)']
    ];
    printBody.innerHTML = rows.map(function (r) {
      return '<div class="flex items-baseline justify-between gap-gutter-md border-b border-outline-variant pb-2">' +
        '<dt class="text-label-sm uppercase tracking-widest text-on-surface-variant">' + r[0] + '</dt>' +
        '<dd class="text-on-surface font-medium text-right tabular-nums">' + r[1] + '</dd>' +
      '</div>';
    }).join('');
  }

  if (printBtn && printModal) {
    printBtn.addEventListener('click', function () {
      populateModal();
      printModal.hidden = false;
    });
  }
  if (printClose && printModal) {
    printClose.addEventListener('click', function () {
      printModal.hidden = true;
    });
  }
  if (printModal) {
    printModal.addEventListener('click', function (e) {
      if (e.target === printModal) printModal.hidden = true;
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && printModal && !printModal.hidden) {
      printModal.hidden = true;
    }
  });
})();
