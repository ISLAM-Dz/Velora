/* VELORA — dining.html page behaviour (shared behaviour lives in common.js) */
(function () {

  // Menu tabs
  var tabs = document.querySelectorAll('.menu-tab');
  var panels = document.querySelectorAll('.menu-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-menu-tab');
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('text-primary', 'border-b-2', 'border-primary');
        t.classList.add('text-on-surface-variant');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.classList.add('text-primary', 'border-b-2', 'border-primary');
      tab.classList.remove('text-on-surface-variant');
      panels.forEach(function (p) {
        p.hidden = p.id !== 'menu-panel-' + target;
      });
    });
  });

  // Download menu sample note
  var dlBtn = document.getElementById('download-menu-btn');
  var dlNote = document.getElementById('download-menu-note');
  if (dlBtn && dlNote) {
    dlBtn.addEventListener('click', function () { dlNote.hidden = false; });
  }

  // Table enquiry feedback
  var tableForm = document.getElementById('table-enquiry-form');
  var tableFeedback = document.getElementById('table-enquiry-feedback');
  if (tableForm && tableFeedback) {
    tableForm.addEventListener('submit', function (e) {
      e.preventDefault();
      tableFeedback.hidden = false;
    });
  }

})();
