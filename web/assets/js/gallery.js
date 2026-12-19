/* VELORA — gallery.html page behaviour (shared behaviour lives in common.js) */
(function () {


  // Gallery Category Filtering
  var filterBtns = document.querySelectorAll('.gallery-filter-btn');
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var sequenceItems = Array.prototype.slice.call(document.querySelectorAll('.sequence-item'));
  var countLabel = document.getElementById('gallery-count-label');
  var activeFilter = 'all';

  var categoryNames = {
    all: 'All Studies',
    architecture: 'Architecture',
    rooms: 'Rooms & Suites',
    pools: 'Pools & Sea',
    dining: 'Dining',
    wellness: 'Wellness',
    experiences: 'Experiences'
  };

  function getVisibleGalleryItems() {
    return galleryItems.filter(function (item) {
      return activeFilter === 'all' || item.getAttribute('data-category') === activeFilter;
    });
  }

  function applyFilter(filterKey) {
    activeFilter = filterKey;
    filterBtns.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-filter') === filterKey;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      if (isSelected) {
        btn.classList.remove('bg-surface', 'text-on-surface', 'border', 'border-outline-variant', 'hover:border-primary');
        btn.classList.add('bg-primary', 'text-on-primary');
      } else {
        btn.classList.remove('bg-primary', 'text-on-primary');
        btn.classList.add('bg-surface', 'text-on-surface', 'border', 'border-outline-variant', 'hover:border-primary');
      }
    });

    var visibleCount = 0;
    galleryItems.forEach(function (item) {
      var matches = filterKey === 'all' || item.getAttribute('data-category') === filterKey;
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (countLabel) {
      var labelText = categoryNames[filterKey] || 'All Studies';
      countLabel.textContent = visibleCount + ' Archival Plates · ' + labelText;
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  // Full-screen Lightbox
  var lightbox = document.getElementById('gallery-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCategory = document.getElementById('lightbox-category');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var lightboxPrevMobile = document.getElementById('lightbox-prev-mobile');
  var lightboxNextMobile = document.getElementById('lightbox-next-mobile');

  var activeSet = [];
  var currentIndex = 0;

  function padZero(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function renderLightboxSlide() {
    if (!activeSet.length) return;
    var item = activeSet[currentIndex];
    var img = item.querySelector('img');
    var title = item.getAttribute('data-title') || (img ? img.alt : '');
    var cat = item.getAttribute('data-category-label') || '';

    if (lightboxImg && img) {
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || title;
    }
    if (lightboxCaption) lightboxCaption.textContent = title;
    if (lightboxCategory) lightboxCategory.textContent = cat;
    if (lightboxCounter) {
      lightboxCounter.textContent = padZero(currentIndex + 1) + ' / ' + padZero(activeSet.length);
    }
  }

  function openLightbox(items, index) {
    activeSet = items;
    currentIndex = index;
    renderLightboxSlide();
    if (lightbox) lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  function showPrev() {
    if (!activeSet.length) return;
    currentIndex = (currentIndex - 1 + activeSet.length) % activeSet.length;
    renderLightboxSlide();
  }

  function showNext() {
    if (!activeSet.length) return;
    currentIndex = (currentIndex + 1) % activeSet.length;
    renderLightboxSlide();
  }

  galleryItems.forEach(function (item) {
    function triggerOpen() {
      var visible = getVisibleGalleryItems();
      var idx = visible.indexOf(item);
      openLightbox(visible, idx >= 0 ? idx : 0);
    }
    item.addEventListener('click', triggerOpen);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  sequenceItems.forEach(function (item, idx) {
    function triggerOpen() {
      openLightbox(sequenceItems, idx);
    }
    item.addEventListener('click', triggerOpen);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);
  if (lightboxPrevMobile) lightboxPrevMobile.addEventListener('click', showPrev);
  if (lightboxNextMobile) lightboxNextMobile.addEventListener('click', showNext);

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    // Mobile swipe gestures
    var touchStartX = 0;
    lightbox.addEventListener('touchstart', function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        touchStartX = e.changedTouches[0].clientX;
      }
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        var deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          if (deltaX > 0) showPrev();
          else showNext();
        }
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showPrev();
    else if (e.key === 'ArrowRight') showNext();
  });
})();
