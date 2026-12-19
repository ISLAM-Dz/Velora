/* VELORA — experiences.html page behaviour (shared behaviour lives in common.js) */
(function () {

  var conciergeForm = document.getElementById('concierge-form');
  var conciergeFeedback = document.getElementById('concierge-feedback');
  if (conciergeForm && conciergeFeedback) {
    conciergeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      conciergeFeedback.hidden = false;
      conciergeForm.reset();
    });
  }


  var lightbox = document.getElementById('gallery-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCap = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  document.querySelectorAll('.gallery-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lightboxImg.src = btn.getAttribute('data-lightbox-src');
      lightboxCap.textContent = btn.getAttribute('data-lightbox-caption');
      lightbox.hidden = false;
    });
  });
  if (lightboxClose && lightbox) lightboxClose.addEventListener('click', function () { lightbox.hidden = true; });
})();
