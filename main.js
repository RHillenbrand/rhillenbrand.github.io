(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Scroll reveals
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Moving band: duplicate content for a seamless loop, add a pause control
  var band = document.querySelector('.band');
  if (!band) return;
  var track = band.querySelector('.band-track');
  var list = band.querySelector('.band-list');
  var toggle = band.querySelector('.band-toggle');

  function setupLoop() {
    if (track.querySelector('.band-copy')) return;
    var copy = list.cloneNode(true);
    copy.classList.add('band-copy');
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach(function (a) { a.setAttribute('tabindex', '-1'); });
    track.appendChild(copy);
  }

  if (!reduce.matches) {
    setupLoop();
    toggle.hidden = false;
  }
  toggle.addEventListener('click', function () {
    var paused = band.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
  });
  reduce.addEventListener('change', function () {
    if (reduce.matches) {
      toggle.hidden = true;
      var copy = track.querySelector('.band-copy');
      if (copy) copy.remove();
    } else {
      setupLoop();
      toggle.hidden = false;
    }
  });
})();
