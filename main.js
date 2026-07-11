// Mobile menu toggle
var toggle = document.getElementById('navToggle');
var nav = document.getElementById('siteNav');
if (toggle && nav) {
  toggle.addEventListener('click', function () {
    nav.classList.toggle('open');
  });
  // Close the menu after tapping a link
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
    });
  });
}

// Current year in footer
var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Shadow under the header once the page is scrolled
var header = document.getElementById('siteHeader');
if (header) {
  var onScroll = function () {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Gentle fade-in of cards as they scroll into view
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduceMotion) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Lightbox: tap a gallery photo to view it large, with previous/next arrows
var galleryLinks = Array.prototype.slice.call(document.querySelectorAll('.gallery-grid a'));
if (galleryLinks.length) {
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML =
    '<button class="lb-close" aria-label="Close">✕</button>' +
    '<button class="lb-prev" aria-label="Previous photo">‹</button>' +
    '<img alt="Hospital photo, enlarged">' +
    '<button class="lb-next" aria-label="Next photo">›</button>';
  document.body.appendChild(lightbox);

  var lbImg = lightbox.querySelector('img');
  var current = 0;

  var show = function (i) {
    current = (i + galleryLinks.length) % galleryLinks.length;
    lbImg.src = galleryLinks[current].getAttribute('href');
    lightbox.classList.add('open');
  };
  var close = function () { lightbox.classList.remove('open'); };

  galleryLinks.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
    });
  });

  lightbox.querySelector('.lb-close').addEventListener('click', close);
  lightbox.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  lightbox.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}
