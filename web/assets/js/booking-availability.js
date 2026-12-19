/* VELORA — booking-availability.html page behaviour (shared behaviour lives in common.js) */
(function () {

  // Helpers for future dates (never hardcoded past dates)
  function toISODate(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function addDays(date, days) {
    var copy = new Date(date.getTime());
    copy.setDate(copy.getDate() + days);
    return copy;
  }

  function formatDisplayDate(iso) {
    if (!iso) return '—';
    var parts = iso.split('-');
    if (parts.length !== 3) return iso;
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function diffNights(inIso, outIso) {
    if (!inIso || !outIso) return 0;
    var a = new Date(inIso + 'T00:00:00');
    var b = new Date(outIso + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }

  function formatEuro(amount) {
    return '€' + amount.toLocaleString('en-US');
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var todayISO = toISODate(today);

  var state = {
    checkin: toISODate(addDays(today, 14)),
    checkout: toISODate(addDays(today, 18)),
    guests: 2,
    rooms: 1,
    selectedRoom: null, // { id, name, rate, area }
    datesValid: true
  };

  // Parse URL query params if arriving from Stay / Room pages
  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get('checkin') && params.get('checkin') >= todayISO) {
      state.checkin = params.get('checkin');
    }
    if (params.get('checkout') && params.get('checkout') > state.checkin) {
      state.checkout = params.get('checkout');
    }
    if (params.get('guests')) {
      var g = parseInt(params.get('guests'), 10);
      if (g >= 1 && g <= 4) state.guests = g;
    }
    if (params.get('rooms')) {
      var r = parseInt(params.get('rooms'), 10);
      if (r >= 1 && r <= 3) state.rooms = r;
    }
    var preRoom = params.get('room');
    if (preRoom) {
      var card = document.querySelector('.room-card[data-room-id="' + preRoom + '"]');
      if (card) {
        state.selectedRoom = {
          id: preRoom,
          name: card.getAttribute('data-room-name'),
          rate: Number(card.getAttribute('data-room-rate')),
          area: card.getAttribute('data-room-area')
        };
      }
    }
  } catch (err) {
    // Ignore URL parsing issues in opaque frames
  }

  // DOM References
  var summaryBarCheckin = document.getElementById('summary-bar-checkin');
  var summaryBarCheckout = document.getElementById('summary-bar-checkout');
  var summaryBarParty = document.getElementById('summary-bar-party');

  var toggleEditBtn = document.getElementById('toggle-edit-search');
  var editSearchPanel = document.getElementById('edit-search-panel');
  var searchEditForm = document.getElementById('search-edit-form');
  var inputCheckin = document.getElementById('input-checkin');
  var inputCheckout = document.getElementById('input-checkout');
  var inputGuests = document.getElementById('input-guests');
  var inputRooms = document.getElementById('input-rooms');
  var searchValidationError = document.getElementById('search-validation-error');
  var searchValidationText = document.getElementById('search-validation-text');

  var invalidDatesEmpty = document.getElementById('invalid-dates-empty');
  var accommodationList = document.getElementById('accommodation-list');
  var openSearchFromEmpty = document.getElementById('open-search-from-empty');

  var desktopDates = document.getElementById('desktop-summary-dates');
  var desktopNights = document.getElementById('desktop-summary-nights');
  var desktopParty = document.getElementById('desktop-summary-party');
  var desktopRoomEmpty = document.getElementById('desktop-room-empty');
  var desktopRoomSelected = document.getElementById('desktop-room-selected');
  var desktopRoomName = document.getElementById('desktop-summary-room-name');
  var desktopRoomArea = document.getElementById('desktop-summary-room-area');
  var desktopNightly = document.getElementById('desktop-summary-nightly');
  var desktopSubtotal = document.getElementById('desktop-summary-subtotal');
  var desktopContinueCta = document.getElementById('desktop-continue-cta');

  var mobileToggle = document.getElementById('mobile-summary-toggle');
  var mobileClose = document.getElementById('mobile-summary-close');
  var mobileExpanded = document.getElementById('mobile-summary-expanded');
  var mobileExpandedDates = document.getElementById('mobile-expanded-dates');
  var mobileExpandedParty = document.getElementById('mobile-expanded-party');
  var mobileExpandedRoom = document.getElementById('mobile-expanded-room');
  var mobileBarTitle = document.getElementById('mobile-bar-title');
  var mobileBarSubtotal = document.getElementById('mobile-bar-subtotal');
  var mobileContinueCta = document.getElementById('mobile-continue-cta');

  if (inputCheckin) {
    inputCheckin.min = todayISO;
    inputCheckin.value = state.checkin;
  }
  if (inputCheckout) {
    inputCheckout.min = toISODate(addDays(new Date(state.checkin + 'T00:00:00'), 1));
    inputCheckout.value = state.checkout;
  }
  if (inputGuests) inputGuests.value = String(state.guests);
  if (inputRooms) inputRooms.value = String(state.rooms);

  function buildDetailsUrl() {
    var qs = new URLSearchParams();
    qs.set('checkin', state.checkin);
    qs.set('checkout', state.checkout);
    qs.set('guests', String(state.guests));
    qs.set('rooms', String(state.rooms));
    if (state.selectedRoom) qs.set('room', state.selectedRoom.id);
    return 'booking-details.html?' + qs.toString();
  }

  function persistState() {
    try {
      sessionStorage.setItem('velora_booking_state', JSON.stringify(state));
    } catch (err) {
      // Safe no-op in sandboxed srcdoc iframes
    }
  }

  function renderUI() {
    var nights = diffNights(state.checkin, state.checkout);
    var partyText = state.guests + (state.guests === 1 ? ' Guest' : ' Guests') + ' · ' + state.rooms + (state.rooms === 1 ? ' Room' : ' Rooms');
    var datesRangeText = formatDisplayDate(state.checkin) + ' – ' + formatDisplayDate(state.checkout);

    if (summaryBarCheckin) summaryBarCheckin.textContent = formatDisplayDate(state.checkin);
    if (summaryBarCheckout) summaryBarCheckout.textContent = formatDisplayDate(state.checkout);
    if (summaryBarParty) summaryBarParty.textContent = partyText;

    if (desktopDates) desktopDates.textContent = state.datesValid ? datesRangeText : 'Invalid dates';
    if (desktopNights) desktopNights.textContent = state.datesValid ? nights + (nights === 1 ? ' Night' : ' Nights') : '—';
    if (desktopParty) desktopParty.textContent = partyText;

    if (mobileExpandedDates) mobileExpandedDates.textContent = state.datesValid ? datesRangeText : 'Invalid dates';
    if (mobileExpandedParty) mobileExpandedParty.textContent = partyText;

    if (invalidDatesEmpty) invalidDatesEmpty.hidden = state.datesValid;
    if (accommodationList) accommodationList.hidden = !state.datesValid;

    // Room cards active styling
    document.querySelectorAll('.room-card').forEach(function (card) {
      var id = card.getAttribute('data-room-id');
      var btn = card.querySelector('.select-room-btn');
      var isSelected = state.selectedRoom && state.selectedRoom.id === id;
      if (isSelected) {
        card.classList.remove('border-outline-variant', 'bg-surface');
        card.classList.add('border-primary', 'bg-surface-container-low');
        if (btn) {
          btn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">check</span><span>Selected Residence</span>';
          btn.classList.remove('bg-primary', 'hover:bg-charcoal');
          btn.classList.add('bg-charcoal');
        }
      } else {
        card.classList.remove('border-primary', 'bg-surface-container-low');
        card.classList.add('border-outline-variant', 'bg-surface');
        if (btn) {
          btn.innerHTML = '<span>Select This Residence</span>';
          btn.classList.remove('bg-charcoal');
          btn.classList.add('bg-primary', 'hover:bg-charcoal');
        }
      }
    });

    var canContinue = Boolean(state.datesValid && nights > 0 && state.selectedRoom);

    if (state.selectedRoom && state.datesValid && nights > 0) {
      var subtotal = state.selectedRoom.rate * nights * state.rooms;
      if (desktopRoomEmpty) desktopRoomEmpty.hidden = true;
      if (desktopRoomSelected) desktopRoomSelected.hidden = false;
      if (desktopRoomName) desktopRoomName.textContent = state.selectedRoom.name;
      if (desktopRoomArea) desktopRoomArea.textContent = state.selectedRoom.area;
      if (desktopNightly) desktopNightly.textContent = 'From ' + formatEuro(state.selectedRoom.rate) + ' / night';
      if (desktopSubtotal) desktopSubtotal.textContent = formatEuro(subtotal);

      if (mobileExpandedRoom) mobileExpandedRoom.textContent = state.selectedRoom.name;
      if (mobileBarTitle) mobileBarTitle.innerHTML = '<span>' + state.selectedRoom.name + ' · ' + nights + ' Nights</span><span class="material-symbols-outlined text-title-md" aria-hidden="true">expand_less</span>';
      if (mobileBarSubtotal) mobileBarSubtotal.textContent = formatEuro(subtotal) + ' est.';
    } else {
      if (desktopRoomEmpty) desktopRoomEmpty.hidden = false;
      if (desktopRoomSelected) desktopRoomSelected.hidden = true;
      if (mobileExpandedRoom) mobileExpandedRoom.textContent = 'Not yet selected';
      if (mobileBarTitle) mobileBarTitle.innerHTML = '<span>Select a residence</span><span class="material-symbols-outlined text-title-md" aria-hidden="true">expand_less</span>';
      if (mobileBarSubtotal) mobileBarSubtotal.textContent = state.datesValid ? nights + ' Nights' : 'Adjust dates';
    }

    var nextHref = buildDetailsUrl();
    [desktopContinueCta, mobileContinueCta].forEach(function (cta) {
      if (!cta) return;
      cta.href = nextHref;
      if (canContinue) {
        cta.setAttribute('aria-disabled', 'false');
        cta.classList.remove('bg-surface-container-high', 'text-on-surface-variant', 'pointer-events-none');
        cta.classList.add('bg-primary', 'text-on-primary', 'hover:bg-charcoal');
      } else {
        cta.setAttribute('aria-disabled', 'true');
        cta.classList.remove('bg-primary', 'text-on-primary', 'hover:bg-charcoal');
        cta.classList.add('bg-surface-container-high', 'text-on-surface-variant', 'pointer-events-none');
      }
    });

    persistState();
  }

  // Edit Search Toggle
  function openEditSearch() {
    if (editSearchPanel) editSearchPanel.hidden = false;
    if (toggleEditBtn) toggleEditBtn.setAttribute('aria-expanded', 'true');
  }

  if (toggleEditBtn && editSearchPanel) {
    toggleEditBtn.addEventListener('click', function () {
      var nextHidden = !editSearchPanel.hidden;
      editSearchPanel.hidden = nextHidden;
      toggleEditBtn.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
    });
  }

  if (openSearchFromEmpty) {
    openSearchFromEmpty.addEventListener('click', openEditSearch);
  }

  if (inputCheckin && inputCheckout) {
    inputCheckin.addEventListener('change', function () {
      if (inputCheckin.value) {
        var minOut = toISODate(addDays(new Date(inputCheckin.value + 'T00:00:00'), 1));
        inputCheckout.min = minOut;
      }
    });
  }

  if (searchEditForm) {
    searchEditForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var inVal = inputCheckin ? inputCheckin.value : '';
      var outVal = inputCheckout ? inputCheckout.value : '';
      var gVal = inputGuests ? parseInt(inputGuests.value, 10) : 2;
      var rVal = inputRooms ? parseInt(inputRooms.value, 10) : 1;

      var errMsg = '';
      if (!inVal || !outVal) {
        errMsg = 'Please select both check-in and check-out dates.';
      } else if (inVal < todayISO) {
        errMsg = 'Check-in date must be today or in the future.';
      } else if (outVal <= inVal) {
        errMsg = 'Check-out date must be at least one night after check-in.';
      }

      if (errMsg) {
        state.datesValid = false;
        if (searchValidationText) searchValidationText.textContent = errMsg;
        if (searchValidationError) searchValidationError.hidden = false;
        renderUI();
        return;
      }

      if (searchValidationError) searchValidationError.hidden = true;
      state.datesValid = true;
      state.checkin = inVal;
      state.checkout = outVal;
      state.guests = gVal;
      state.rooms = rVal;
      if (editSearchPanel) editSearchPanel.hidden = true;
      if (toggleEditBtn) toggleEditBtn.setAttribute('aria-expanded', 'false');
      renderUI();
    });
  }

  // Select Residence Buttons
  document.querySelectorAll('.room-card').forEach(function (card) {
    var btn = card.querySelector('.select-room-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      state.selectedRoom = {
        id: card.getAttribute('data-room-id'),
        name: card.getAttribute('data-room-name'),
        rate: Number(card.getAttribute('data-room-rate')),
        area: card.getAttribute('data-room-area')
      };
      renderUI();
    });
  });

  // Mobile Summary Expandable Toggle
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

  renderUI();
})();
