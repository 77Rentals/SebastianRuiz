(function () {
  'use strict';

  var KEY = 'sr_lang';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  function each(sel, fn, scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn);
  }

  /* ---------- Language ---------- */
  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function initialLang() {
    var q = /[?&]lang=(en|es)\b/.exec(location.search);
    if (q) return q[1];
    var s = stored();
    if (s === 'en' || s === 'es') return s;
    return (navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  function applyLang(lang, remember) {
    root.setAttribute('lang', lang);

    each('[data-en]', function (el) {
      var val = el.getAttribute('data-' + lang);
      if (val !== null) el.innerHTML = val;
    });
    each('[data-en-list]', function (el) {
      try {
        el.innerHTML = JSON.parse(el.getAttribute('data-' + lang + '-list'))
          .map(function (i) { return '<li>' + i + '</li>'; }).join('');
      } catch (e) { /* keep what is there */ }
    });
    each('[data-href-en]', function (el) {
      el.setAttribute('href', el.getAttribute('data-href-' + lang) || el.getAttribute('data-href-en'));
    });
    each('[data-content-en]', function (el) {
      el.setAttribute('content', el.getAttribute('data-content-' + lang));
    });
    each('[data-aria-en]', function (el) {
      el.setAttribute('aria-label', el.getAttribute('data-aria-' + lang));
    });
    each('[data-alt-en]', function (el) {
      el.setAttribute('alt', el.getAttribute('data-alt-' + lang));
    });
    each('.lang span', function (opt) {
      opt.classList.toggle('on', opt.getAttribute('data-lang') === lang);
    });

    if (remember) {
      try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    }
  }

  var hasParam = /[?&]lang=(en|es)\b/.test(location.search);
  applyLang(initialLang(), hasParam);

  each('.lang', function (btn) {
    btn.addEventListener('click', function () {
      applyLang(root.getAttribute('lang') === 'en' ? 'es' : 'en', true);
    });
  });

  /* ---------- Header ---------- */
  var top = document.querySelector('.top');
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');

  function setMenu(open) {
    if (!menu || !burger) return;
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    each('a', function (a) { a.addEventListener('click', function () { setMenu(false); }); }, menu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
  }
  if (top) {
    var onScroll = function () { top.classList.toggle('is-stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Systems: tabs + stepping through a run ---------- */
  var sys = document.querySelector('.sys');
  if (sys) {
    var tabs = Array.prototype.slice.call(sys.querySelectorAll('.sys-tab'));
    var panels = Array.prototype.slice.call(sys.querySelectorAll('.sys-panel'));
    var timer = null;
    var inView = !('IntersectionObserver' in window);
    var STEP_MS = reduce ? 0 : 560;

    var run = function (panel) {
      clearTimeout(timer);
      var steps = Array.prototype.slice.call(panel.querySelectorAll('.step'));
      var i = 0;
      panel.classList.remove('is-done', 'is-waiting');
      steps.forEach(function (s) { s.classList.remove('is-on', 'is-waiting', 'is-ok'); });

      var next = function () {
        if (i >= steps.length) { panel.classList.add('is-done'); return; }
        var s = steps[i];
        s.classList.add('is-on');
        if (s.querySelector('.approve') && !s.classList.contains('is-ok')) {
          s.classList.add('is-waiting');
          panel.classList.add('is-waiting');
          return;
        }
        i += 1;
        timer = setTimeout(next, STEP_MS);
      };

      panel._approve = function (step) {
        if (!step.classList.contains('is-waiting')) return;
        step.classList.remove('is-waiting');
        step.classList.add('is-ok');
        panel.classList.remove('is-waiting');
        i += 1;
        timer = setTimeout(next, STEP_MS);
      };
      timer = setTimeout(next, reduce ? 0 : 250);
    };

    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) {
        var on = p.id === tab.getAttribute('aria-controls');
        p.hidden = !on;
        if (on && inView) run(p);
      });
      if (focus) tab.focus();
      if (tab.scrollIntoView && window.matchMedia('(max-width: 940px)').matches && focus !== null) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    };

    tabs.forEach(function (tab, n) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1
          : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
        else if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
        else if (d) { e.preventDefault(); select(tabs[(n + d + tabs.length) % tabs.length], true); }
      });
    });

    sys.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.approve, .again') : null;
      if (!btn) return;
      var panel = btn.closest('.sys-panel');
      if (btn.classList.contains('again')) run(panel);
      else if (panel._approve) panel._approve(btn.closest('.step'));
    });

    select(tabs[0], null);

    if (!inView) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          inView = true;
          io.disconnect();
          panels.forEach(function (p) { if (!p.hidden) run(p); });
        });
      }, { threshold: 0.12 });
      io.observe(sys);
    }
  }

  /* Collapsing the system panels moves everything below them, so land on the
     requested section again once the layout is final. */
  if (location.hash.length > 1) {
    var target = null;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* bad hash */ }
    if (target) {
      var prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      target.scrollIntoView();
      root.style.scrollBehavior = prev;
    }
  }

  /* ---------- Agent roster filter ---------- */
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var team = btn.getAttribute('data-team');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      each('.agent', function (a) {
        a.hidden = team !== 'all' && a.getAttribute('data-team') !== team;
      });
    });
  });
})();
