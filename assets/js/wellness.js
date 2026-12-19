/* VELORA — wellness.html page behaviour (shared behaviour lives in common.js) */
(function () {

  var spaForm = document.getElementById('spa-enquiry-form');
  var spaFeedback = document.getElementById('spa-enquiry-feedback');
  if (spaForm && spaFeedback) {
    spaForm.addEventListener('submit', function (e) {
      e.preventDefault();
      spaFeedback.hidden = false;
    });
  }

})();
