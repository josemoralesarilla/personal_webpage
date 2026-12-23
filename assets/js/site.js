(function () {
  'use strict';

  // Abstracts: collapsed by default, opened one at a time or all together.
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.toggle[aria-controls]'));

  function setOpen(button, open) {
    var panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) { return; }
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.classList.toggle('is-open', open);
  }

  toggles.forEach(function (button) {
    button.addEventListener('click', function () {
      setOpen(button, button.getAttribute('aria-expanded') !== 'true');
    });
  });

  var all = document.querySelector('[data-toggle-all]');
  if (all) {
    all.addEventListener('click', function () {
      var open = all.getAttribute('aria-pressed') !== 'true';
      toggles.forEach(function (button) { setOpen(button, open); });
      all.setAttribute('aria-pressed', open ? 'true' : 'false');
      all.textContent = open ? 'Hide all abstracts' : 'Show all abstracts';
    });
  }

  // Mark the section in view in the top navigation.
  var links = {};
  Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
    if (a.hash) { links[a.hash.slice(1)] = a; }
  });
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
        if (links[entry.target.id]) { links[entry.target.id].setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['about'].concat(Object.keys(links)).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { observer.observe(el); }
    });
  }
})();
