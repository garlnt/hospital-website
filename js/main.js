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
