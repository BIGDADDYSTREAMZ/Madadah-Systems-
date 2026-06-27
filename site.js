(function () {
  'use strict';

  /* ─── Path helpers ─── */
  var depth = (location.pathname.match(/\//g) || []).length - 1;
  var inSubdir = depth > 1 || /\/(about|architecture|evidence)\//.test(location.pathname);
  var base = inSubdir ? '../' : '';

  /* ─── SVG icon library ─── */
  var ICONS = {
    check:    '<polyline points="20,6 9,17 4,12"/>',
    mail:     '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/>',
    download: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/>'
  };

  function svgIcon(name, size) {
    size = size || 14;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  /* ─── Header ─── */
  function renderHeader() {
    var path = location.pathname;
    function cls(segment) {
      if (segment === 'index' && (/\/index\.html$/.test(path) || /\/$/.test(path)) && !inSubdir) return ' class="active"';
      if (segment !== 'index' && path.indexOf('/' + segment + '/') !== -1) return ' class="active"';
      return '';
    }
    var homeHref  = inSubdir ? base + 'index.html' : 'index.html';
    var archHref  = base + 'architecture/index.html';
    var eviHref   = base + 'evidence/index.html';
    var aboutHref = base + 'about/index.html';
    var contactHref = inSubdir ? base + 'index.html#contact' : '#contact';

    var contactOnclick = inSubdir ? '' : ' onclick="event.preventDefault();document.getElementById(\'contact\').scrollIntoView({behavior:\'smooth\'});"';

    var html = '<header>' +
      '<a class="logo" href="' + homeHref + '" aria-label="MADADH home">MADADH</a>' +
      '<nav>' +
        '<a href="' + homeHref + '"' + cls('index') + '>Home</a>' +
        '<a href="' + archHref + '"' + cls('architecture') + '>Architecture</a>' +
        '<a href="' + eviHref + '"' + cls('evidence') + '>Evidence</a>' +
        '<a href="' + aboutHref + '"' + cls('about') + '>About</a>' +
        '<a href="' + contactHref + '" class="nav-contact"' + contactOnclick + '>Contact</a>' +
      '</nav>' +
      '</header>';

    document.body.insertAdjacentHTML('afterbegin', html);
  }

  /* ─── Footer ─── */
  function renderFooter() {
    var homeHref  = inSubdir ? base + 'index.html' : 'index.html';
    var archHref  = base + 'architecture/index.html';
    var eviHref   = base + 'evidence/index.html';
    var aboutHref = base + 'about/index.html';

    var html = '<footer>' +
      '<span class="footer-brand">MADADH &mdash; Deterministic Fail-Closed Control</span>' +
      '<div class="footer-nav">' +
        '<a href="' + homeHref + '">Home</a>' +
        '<a href="' + archHref + '">Architecture</a>' +
        '<a href="' + eviHref + '">Evidence</a>' +
        '<a href="' + aboutHref + '">About</a>' +
      '</div>' +
      '<span class="footer-right"><a href="mailto:contact@madadh.systems">contact@madadh.systems</a></span>' +
      '</footer>';

    document.body.insertAdjacentHTML('beforeend', html);
  }

  /* ─── IntersectionObserver for .reveal elements ─── */
  function initReveal() {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });
  }

  /* ─── Public API ─── */
  window.MadadhSite = {
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    initReveal:   initReveal,
    svgIcon:      svgIcon,
    ICONS:        ICONS,
    basePath:     base
  };

  /* Auto-init on DOMContentLoaded if data-auto attribute is present on the script tag */
  var currentScript = document.currentScript;
  if (currentScript && currentScript.hasAttribute('data-auto')) {
    document.addEventListener('DOMContentLoaded', function () {
      renderHeader();
      renderFooter();
      initReveal();
    });
  }
})();
