(function () {
  var btn = document.getElementById('menuBtn');
  var side = document.getElementById('sideNav');
  if (btn && side) {
    btn.addEventListener('click', function () {
      var open = side.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var q = document.getElementById('q');
  var hits = document.getElementById('hits');
  if (!q || !hits || !window.LT_SEARCH) return;

  var base = q.getAttribute('data-base') || '';
  var emptyMsg = q.getAttribute('data-empty') || 'No matching topics.';

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function render(term) {
    var t = term.trim().toLowerCase();
    if (!t) {
      hits.classList.remove('open');
      hits.innerHTML = '';
      return;
    }
    var parts = t.split(/\s+/).filter(Boolean);
    var out = [];
    for (var i = 0; i < window.LT_SEARCH.length; i++) {
      var item = window.LT_SEARCH[i];
      var hay = (item.title + ' ' + item.body).toLowerCase();
      var ok = true;
      for (var j = 0; j < parts.length; j++) {
        if (hay.indexOf(parts[j]) === -1) { ok = false; break; }
      }
      if (!ok) continue;
      var score = item.title.toLowerCase().indexOf(parts[0]) !== -1 ? 2 : 1;
      var pos = item.body.toLowerCase().indexOf(parts[0]);
      var snip = pos >= 0
        ? item.body.slice(Math.max(0, pos - 36), pos + 90).trim()
        : item.body.slice(0, 110).trim();
      out.push({ score: score, title: item.title, url: item.url, snip: snip });
    }
    out.sort(function (a, b) { return b.score - a.score; });
    out = out.slice(0, 10);
    if (!out.length) {
      hits.innerHTML = '<div class="hit-empty">' + esc(emptyMsg) + '</div>';
    } else {
      hits.innerHTML = out.map(function (r) {
        return '<a href="' + base + r.url + '"><div class="hit-title">' + esc(r.title) +
               '</div><div class="hit-snip">' + esc(r.snip) + '</div></a>';
      }).join('');
    }
    hits.classList.add('open');
  }

  q.addEventListener('input', function () { render(q.value); });
  q.addEventListener('focus', function () { if (q.value.trim()) render(q.value); });
  document.addEventListener('click', function (e) {
    if (!hits.contains(e.target) && e.target !== q) hits.classList.remove('open');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hits.classList.remove('open');
    if (e.key === '/' && document.activeElement !== q && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      q.focus();
    }
  });
})();
