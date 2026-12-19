/* VELORA — mediterranean-suite.html page behaviour (shared behaviour lives in common.js) */
(function () {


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
