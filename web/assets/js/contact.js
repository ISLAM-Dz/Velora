/* VELORA — contact.html page behaviour (shared behaviour lives in common.js) */
(function () {


  // Concierge CTA scroll & pre-select
  var conciergeBtn = document.getElementById('concierge-cta-btn');
  var formSection = document.getElementById('contact-form-section');
  var categorySelect = document.getElementById('contact-category');
  if (conciergeBtn && formSection) {
    conciergeBtn.addEventListener('click', function () {
      if (categorySelect) categorySelect.value = 'Private Experiences';
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Contact Form Validation & Demonstration Submission
  var form = document.getElementById('contact-form');
  var errBanner = document.getElementById('contact-error-banner');
  var okBanner = document.getElementById('contact-success-banner');
  var okDetail = document.getElementById('contact-success-detail');

  function setField(inputId, errId, valid) {
    var inp = document.getElementById(inputId);
    var err = document.getElementById(errId);
    if (inp) {
      if (valid) {
        inp.classList.remove('border-error');
        inp.classList.add('border-outline-variant');
      } else {
        inp.classList.remove('border-outline-variant');
        inp.classList.add('border-error');
      }
    }
    if (err) err.hidden = valid;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('contact-name').value.trim();
      var email = document.getElementById('contact-email').value.trim();
      var category = document.getElementById('contact-category').value;
      var subject = document.getElementById('contact-subject').value.trim();
      var message = document.getElementById('contact-message').value.trim();

      var vName = name.length > 0;
      var vEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var vCat = category.length > 0;
      var vSub = subject.length > 0;
      var vMsg = message.length > 0;

      setField('contact-name', 'err-contact-name', vName);
      setField('contact-email', 'err-contact-email', vEmail);
      setField('contact-category', 'err-contact-category', vCat);
      setField('contact-subject', 'err-contact-subject', vSub);
      setField('contact-message', 'err-contact-message', vMsg);

      if (!vName || !vEmail || !vCat || !vSub || !vMsg) {
        if (okBanner) okBanner.hidden = true;
        if (errBanner) errBanner.hidden = false;
        return;
      }

      if (errBanner) errBanner.hidden = true;
      if (okDetail) okDetail.textContent = 'Thank you, ' + name + '. Category: ' + category + ' · Subject: "' + subject + '".';
      if (okBanner) okBanner.hidden = false;
      form.reset();
    });
  }
})();
