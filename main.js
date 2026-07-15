// Mobile menu toggle + close menu after tapping a link
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

links.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Header shadow once the page is scrolled
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// Scroll-reveal: sections fade up as they enter the viewport.
// Classes are added here so that without JavaScript nothing is ever hidden.
const revealTargets = document.querySelectorAll(
  '.section .eyebrow, .section h2, .about-grid > *, .book-grid > *, ' +
  '.contact-grid > *, .card'
);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    // small stagger between neighbouring cards
    el.style.transitionDelay = `${(i % 3) * 0.08}s`;
    observer.observe(el);
  });
}
