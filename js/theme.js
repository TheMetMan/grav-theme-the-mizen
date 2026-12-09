(function () {
  'use strict';

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) { return; }

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Reset the mobile menu when the window grows to the desktop layout.
  const desktop = window.matchMedia('(min-width: 48rem)');

  function onChange(event) { if (event.matches) { setOpen(false); } }
  if (desktop.addEventListener) {
    desktop.addEventListener('change', onChange);
  } else if (desktop.addListener) {
    desktop.addListener(onChange);
  }
})();
// This is for the gallery twig to allow keyboard arrows to move through the gallery
document.addEventListener('keydown', function (event) {
  var rel = event.key === 'ArrowLeft' ? 'prev' : event.key === 'ArrowRight' ? 'next' : null;
  var link = rel && document.querySelector('.viewer a[rel="' + rel + '"]');
  if (link) { link.click(); }
});
// and captions
(function () {
  'use strict';

  var figure = document.querySelector('.viewer__figure');
  if (!figure) { return; }

  var startX = 0;
  var startY = 0;

  figure.addEventListener('touchstart', function (event) {
    var touch = event.changedTouches[0];
    startX = touch.clientX;
    startY = touch.clientY;
  }, { passive: true });

  figure.addEventListener('touchend', function (event) {
    var touch = event.changedTouches[0];
    var dx = touch.clientX - startX;
    var dy = touch.clientY - startY;

    // Ignore short or mostly vertical movements.
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) { return; }

    var link = document.querySelector('.viewer a[rel="' + (dx < 0 ? 'next' : 'prev') + '"]');
    if (link) { link.click(); }
  }, { passive: true });
})();
