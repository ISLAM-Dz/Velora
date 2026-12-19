/* VELORA — behaviour shared by every page: mobile drawer, newsletter, overlays, demo notices */
(function () {
  'use strict';

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /* ---- Mobile drawer ---------------------------------------------------- */
  var drawer = document.getElementById('mobile-drawer');
  var openBtn = document.getElementById('mobile-menu-open');
  var closeBtn = document.getElementById('mobile-menu-close');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.hidden = !open;
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  document.querySelectorAll('.mobile-nav-link').forEach(function (l) { l.addEventListener('click', function () { setDrawer(false); }); });
  // If the viewport grows past the mobile breakpoint, never leave the drawer stuck open.
  var mq = window.matchMedia('(min-width: 1024px)');
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function (e) { if (e.matches) setDrawer(false); });

  /* ---- Newsletter (demonstration: nothing is sent or stored) ------------- */
  var nl = document.getElementById('newsletter-form');
  var nlFeedback = document.getElementById('newsletter-feedback');
  if (nl && nlFeedback) {
    nl.addEventListener('submit', function (e) {
      e.preventDefault();
      nlFeedback.textContent = 'Thank you. This demonstration site does not store addresses, so nothing has been subscribed.';
      nlFeedback.hidden = false;
      nl.reset();
    });
  }

  /* ---- Overlay accessibility: focus, Esc, scroll lock ------------------- */
  var overlays = Array.prototype.slice.call(document.querySelectorAll('#mobile-drawer, [role="dialog"]'));
  var lastFocus = new WeakMap();
  function anyOpen() { return overlays.some(function (o) { return !o.hidden; }); }
  function syncScrollLock() { document.body.classList.toggle('overlay-open', anyOpen()); }

  overlays.forEach(function (o) {
    new MutationObserver(function () {
      if (!o.hidden) {
        lastFocus.set(o, document.activeElement);
        var f = o.querySelector('[id$="close"], ' + FOCUSABLE);
        if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 0);
      } else {
        var back = lastFocus.get(o);
        if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true });
      }
      syncScrollLock();
    }).observe(o, { attributes: true, attributeFilter: ['hidden'] });
  });

  document.addEventListener('keydown', function (e) {
    var open = overlays.filter(function (o) { return !o.hidden; }).pop();
    if (!open) return;
    if (e.key === 'Escape') {
      var c = open.querySelector('[id$="close"]');
      if (c) c.click(); else open.hidden = true;
      return;
    }
    if (e.key === 'Tab') {            // keep focus inside the open overlay
      var items = Array.prototype.filter.call(open.querySelectorAll(FOCUSABLE), function (n) { return n.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Click on the dark backdrop closes simple modals */
  overlays.forEach(function (o) {
    if (o.id === 'mobile-drawer') return;
    o.addEventListener('click', function (e) {
      if (e.target === o) { var c = o.querySelector('[id$="close"]'); if (c) c.click(); }
    });
  });

  /* ---- Honest placeholders: social + legal links on a demo site -------- */
  var notice;
  function buildNotice() {
    notice = document.createElement('div');
    notice.id = 'demo-notice'; notice.hidden = true;
    notice.setAttribute('role', 'dialog'); notice.setAttribute('aria-modal', 'true'); notice.setAttribute('aria-labelledby', 'demo-notice-title');
    notice.innerHTML = '<div class="panel"><h2 id="demo-notice-title" class="font-display text-headline-md"></h2>' +
      '<p class="font-body text-body-lg text-on-surface-variant" style="margin:12px 0 24px"></p>' +
      '<button id="demo-notice-close" type="button" class="inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3 rounded-xs font-body text-label-lg uppercase tracking-widest hover:bg-charcoal transition-colors">Close</button></div>';
    document.body.appendChild(notice);
    notice.querySelector('#demo-notice-close').addEventListener('click', function () { notice.hidden = true; });
    overlays.push(notice);
    new MutationObserver(function () { if (!notice.hidden) { notice.querySelector('#demo-notice-close').focus(); } syncScrollLock(); }).observe(notice, { attributes: true, attributeFilter: ['hidden'] });
    notice.addEventListener('click', function (e) { if (e.target === notice) notice.hidden = true; });
  }
  document.querySelectorAll('[data-demo-link]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (!notice) buildNotice();
      var name = a.getAttribute('data-demo-link');
      var social = /instagram|pinterest/i.test(name);
      notice.querySelector('h2').textContent = name;
      notice.querySelector('p').textContent = social
        ? 'VELORA is a fictional hotel created for this website demonstration, so there is no ' + name + ' account to visit.'
        : 'This is a demonstration website for a fictional hotel. A real ' + name + ' page would be published here before launch.';
      notice.hidden = false;
    });
  });
})();
