document.addEventListener('DOMContentLoaded', function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');

  // loader de inicio: anillo de fotos que gira y da paso a la pantalla principal
  var loader = document.getElementById('intro-loader');
  if (loader) {
    if (reduceMotion) {
      loader.style.display = 'none';
    } else {
      document.documentElement.style.overflow = 'hidden';
      var cleanup = function () {
        loader.style.display = 'none';
        document.documentElement.style.overflow = '';
      };
      loader.addEventListener('animationend', function (e) {
        if (e.target === loader) cleanup();
      });
      setTimeout(cleanup, 3200); // red de seguridad
    }
  }

  function setFinal(el) {
    if (el.classList.contains('count')) setCountFinal(el);
    el.querySelectorAll('.count').forEach(setCountFinal);
  }

  function setCountFinal(el) {
    var target = parseFloat((el.getAttribute('data-target') || '0').replace(',', '.'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    el.textContent = target.toFixed(decimals).replace('.', ',') + suffix;
  }

  function animateCount(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    var target = parseFloat((el.getAttribute('data-target') || '0').replace(',', '.'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1200;
    var start = null;
    function fmt(v) { return v.toFixed(decimals).replace('.', ',') + suffix; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); setFinal(el); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          var counts = entry.target.classList.contains('count') ? [entry.target] : entry.target.querySelectorAll('.count');
          counts.forEach(animateCount);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });

    // red de seguridad: si algo falla (bloqueador de scripts, error silencioso), nunca dejar contenido invisible
    setTimeout(function () {
      items.forEach(function (el) {
        if (!el.classList.contains('visible')) { el.classList.add('visible'); setFinal(el); }
      });
    }, 2500);
  }

  // acordeones de Investigación: fade-in animado del contenido al abrir
  document.querySelectorAll('details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        var inner = d.querySelector('.inner');
        if (inner) {
          inner.classList.remove('fade-in');
          void inner.offsetWidth;
          inner.classList.add('fade-in');
        }
      }
    });
  });
});
