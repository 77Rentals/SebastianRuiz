// Renders learn/data/issues.json. Text is always set with textContent (never innerHTML),
// and links are only shown for Anthropic's own sites, so nothing in the data can inject markup.
(function () {
  var ALLOWED_HOSTS = [
    'anthropic.com', 'www.anthropic.com', 'docs.anthropic.com', 'support.anthropic.com',
    'claude.com', 'www.claude.com', 'docs.claude.com', 'platform.claude.com', 'code.claude.com',
    'academy.claude.com', 'anthropic.skilljar.com', 'github.com'
  ];
  var LEVELS = { do: 'Do this', try: 'Worth trying', know: 'Good to know' };
  var weeksEl = document.getElementById('weeks');
  var issueEl = document.getElementById('issue');
  var data = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }
  function list(tag, cls, items) {
    var l = el(tag, cls);
    (items || []).forEach(function (t) { l.appendChild(el('li', null, t)); });
    return l;
  }
  function safeUrl(u) {
    try {
      var url = new URL(u);
      if (url.protocol !== 'https:') return null;
      if (ALLOWED_HOSTS.indexOf(url.hostname) === -1) return null;
      if (url.hostname === 'github.com' && url.pathname.indexOf('/anthropics/') !== 0) return null;
      return url.href;
    } catch (e) { return null; }
  }
  function niceDate(iso) {
    var d = new Date(iso + 'T12:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function doneKey(date, i) { return 'learn-done:' + date + ':' + i; }
  function isDone(date, i) { try { return localStorage.getItem(doneKey(date, i)) === '1'; } catch (e) { return false; } }
  function setDone(date, i, v) { try { v ? localStorage.setItem(doneKey(date, i), '1') : localStorage.removeItem(doneKey(date, i)); } catch (e) {} }

  function renderWeeks(current) {
    weeksEl.textContent = '';
    data.issues.forEach(function (iss, i) {
      var a = el('a', null, i === 0 ? 'This week' : niceDate(iss.date));
      a.href = '#' + iss.date;
      if (iss.date === current) a.setAttribute('aria-current', 'true');
      weeksEl.appendChild(a);
    });
  }

  function renderIssue(iss) {
    issueEl.textContent = '';
    issueEl.appendChild(el('p', 'issue-date', 'Week of ' + niceDate(iss.date)));
    issueEl.appendChild(el('h1', null, iss.title));
    if (iss.summary && iss.summary.length) issueEl.appendChild(list('ul', 'gist', iss.summary));

    var lessons = iss.lessons || [];
    var progress = el('p', 'progress');
    issueEl.appendChild(progress);
    function updateProgress() {
      var n = lessons.filter(function (_, i) { return isDone(iss.date, i); }).length;
      progress.textContent = lessons.length
        ? n + ' of ' + lessons.length + ' topics understood'
        : 'Nothing new worth learning this week.';
    }

    lessons.forEach(function (ls, i) {
      var level = LEVELS[ls.level] ? ls.level : 'know';
      var d = el('details', 'lesson');
      if (i === 0) d.open = true;
      if (isDone(iss.date, i)) d.classList.add('done');

      var s = el('summary');
      s.appendChild(el('h2', null, ls.title));
      s.appendChild(el('span', 'level ' + level, LEVELS[level]));
      var chev = el('span', 'chev', '+');
      chev.setAttribute('aria-hidden', 'true');
      s.appendChild(chev);
      d.appendChild(s);

      var b = el('div', 'body');
      if (ls.bullets && ls.bullets.length) b.appendChild(list('ul', 'points', ls.bullets));
      if (ls.why) b.appendChild(el('p', 'why', ls.why));
      if (ls.steps && ls.steps.length) {
        b.appendChild(el('h3', null, 'Try this'));
        b.appendChild(list('ol', 'steps', ls.steps));
      }
      if (ls.words && ls.words.length) {
        b.appendChild(el('h3', null, 'Words to know'));
        var dl = el('dl', 'words');
        ls.words.forEach(function (w) {
          var row = el('div');
          row.appendChild(el('dt', null, w.term));
          row.appendChild(el('dd', null, w.meaning));
          dl.appendChild(row);
        });
        b.appendChild(dl);
      }
      var srcs = (ls.sources || []).map(function (s) { return { label: s.label, url: safeUrl(s.url) }; })
        .filter(function (s) { return s.url; });
      if (srcs.length) {
        b.appendChild(el('h3', null, 'Read the original'));
        var ul = el('ul', 'sources');
        srcs.forEach(function (s) {
          var li = el('li');
          var a = el('a', null, s.label || s.url);
          a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
          li.appendChild(a); ul.appendChild(li);
        });
        b.appendChild(ul);
      }
      var btn = el('button', 'got-it');
      btn.type = 'button';
      function syncBtn() {
        var on = isDone(iss.date, i);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? 'Understood' : 'Mark as understood';
        d.classList.toggle('done', on);
      }
      btn.addEventListener('click', function () { setDone(iss.date, i, !isDone(iss.date, i)); syncBtn(); updateProgress(); });
      syncBtn();
      b.appendChild(btn);
      d.appendChild(b);
      issueEl.appendChild(d);
    });
    updateProgress();
    if (iss.skipped) issueEl.appendChild(el('p', 'skipped', iss.skipped));
  }

  function show() {
    if (!data || !data.issues || !data.issues.length) {
      issueEl.textContent = '';
      issueEl.appendChild(el('p', 'loading', 'No notes yet. The first issue arrives on Friday.'));
      return;
    }
    var want = decodeURIComponent(location.hash.slice(1));
    var iss = data.issues.filter(function (x) { return x.date === want; })[0] || data.issues[0];
    renderWeeks(iss.date);
    renderIssue(iss);
  }

  window.addEventListener('hashchange', function () { show(); window.scrollTo(0, 0); });

  fetch('data/issues.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) {
      j.issues = (j.issues || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      data = j; show();
    })
    .catch(function () {
      issueEl.textContent = '';
      issueEl.appendChild(el('p', 'error', "Couldn't load the notes. Check your connection and reload the page."));
    });
})();
