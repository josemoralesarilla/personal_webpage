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

  // A paper's "Related ..." link goes to the Media section and marks the matching pieces.
  var note = document.querySelector('[data-related-note]');

  function clearRelated() {
    Array.prototype.forEach.call(document.querySelectorAll('.is-related'), function (el) {
      el.classList.remove('is-related');
    });
    if (note) { note.hidden = true; }
  }

  Array.prototype.forEach.call(document.querySelectorAll('a[data-related]'), function (link) {
    link.addEventListener('click', function (event) {
      var topic = link.getAttribute('data-related');
      var items = Array.prototype.slice.call(document.querySelectorAll('[data-topic="' + topic + '"]'));
      if (!items.length) { return; }
      event.preventDefault();
      clearRelated();
      items.forEach(function (el) {
        el.classList.add('is-related');
        var hidden = el.closest('details');
        if (hidden) { hidden.open = true; }
      });
      if (note) {
        note.querySelector('cite').textContent = link.getAttribute('data-related-title');
        note.hidden = false;
      }
      var top = Math.min.apply(null, items.map(function (el) {
        return el.getBoundingClientRect().top + window.pageYOffset;
      }));
      if (window.history && history.pushState) { history.pushState(null, '', '#media-' + topic); }
      // Keep the section heading in view when the first marked piece sits near it.
      var section = document.getElementById('opinion');
      var limit = section ? section.getBoundingClientRect().top + window.pageYOffset - 92 : 0;
      window.scrollTo(0, Math.max(limit, top - Math.round(window.innerHeight * 0.3)));
    });
  });

  var clear = document.querySelector('[data-related-clear]');
  if (clear) { clear.addEventListener('click', clearRelated); }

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
