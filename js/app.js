(function () {
  'use strict';

  var Q = window.QUESTIONS.slice().sort(function (a, b) { return a.n - b.n; });
  var CATS = window.CATEGORIES;
  var byId = {};
  Q.forEach(function (q) { byId[q.id] = q; });
  var catById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });

  // poradie v rámci kategórií (tak ako v bočnom zozname)
  var ORDER = [];
  CATS.forEach(function (c) { Q.forEach(function (q) { if (q.cat === c.id) ORDER.push(q); }); });

  var app = document.getElementById('app');
  var timers = [];
  function clearTimers() { timers.forEach(function (t) { clearInterval(t); }); timers = []; }

  // ---------- storage ----------
  var KEY = 'msp-status-v1';
  var status = {};
  try { status = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { status = {}; }
  function setStatus(id, s) {
    if (status[id] === s) delete status[id]; else status[id] = s;
    try { localStorage.setItem(KEY, JSON.stringify(status)); } catch (e) {}
    refreshProgress(); renderSidebar();
  }
  function forceStatus(id, s) {
    status[id] = s;
    try { localStorage.setItem(KEY, JSON.stringify(status)); } catch (e) {}
  }

  // ---------- helpers ----------
  function h(tag, attrs, html) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    if (html != null) el.innerHTML = html;
    return el;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function stripTags(s) { return String(s).replace(/<[^>]+>/g, ''); }
  function words(q) { return (q.speech || []).map(stripTags).join(' ').split(/\s+/).filter(Boolean).length; }
  function stCls(id) { return status[id] || ''; }
  window.MSP = { byId: byId, link: function (id) { var q = byId[id]; return q ? '<a href="#/q/' + id + '">' + esc(q.q) + '</a>' : id; } };

  // ---------- progress / sidebar ----------
  function refreshProgress() {
    var ok = Q.filter(function (q) { return status[q.id] === 'ok'; }).length;
    document.getElementById('progBar').style.width = (Q.length ? ok / Q.length * 100 : 0) + '%';
    document.getElementById('progTxt').textContent = ok + '/' + Q.length;
  }
  var filter = 'all', search = '';
  function passes(q) {
    if (filter === 'ok' && status[q.id] !== 'ok') return false;
    if (filter === 'rep' && status[q.id] !== 'rep') return false;
    if (filter === 'todo' && (status[q.id] === 'ok' || status[q.id] === 'rep')) return false;
    if (search) {
      var s = (q.q + ' ' + stripTags(q.lead || '') + ' ' + (q.tags || '')).toLowerCase();
      if (norm(s).indexOf(norm(search)) < 0) return false;
    }
    return true;
  }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  var currentId = null;
  function renderSidebar() {
    var box = document.getElementById('qlist');
    var html = '';
    CATS.forEach(function (c) {
      var items = ORDER.filter(function (q) { return q.cat === c.id && passes(q); });
      if (!items.length) return;
      html += '<div class="cat-h"><i style="background:' + c.color + '"></i>' + esc(c.name) + '</div>';
      items.forEach(function (q) {
        html += '<a href="#/q/' + q.id + '" class="' + (q.id === currentId ? 'on' : '') + '"><span class="dot ' + stCls(q.id) + '"></span><span class="num">' + q.n + '.</span><span>' + esc(q.q) + '</span></a>';
      });
    });
    box.innerHTML = html || '<p class="muted small" style="padding:8px">Nič sa nenašlo.</p>';
  }
  document.getElementById('search').addEventListener('input', function (e) { search = e.target.value.trim(); renderSidebar(); });
  document.getElementById('filters').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filter = b.getAttribute('data-f');
    [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); });
    renderSidebar();
  });
  document.getElementById('menuBtn').addEventListener('click', function () { document.body.classList.toggle('menu-open'); });
  document.getElementById('scrim').addEventListener('click', function () { document.body.classList.remove('menu-open'); });
  document.getElementById('themeBtn').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme');
    if (!cur) cur = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var nx = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nx);
    try { localStorage.setItem('msp-theme', nx); } catch (e) {}
  });

  // ---------- views ----------
  function setNav(name) {
    document.querySelectorAll('.mainnav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === name); });
  }

  function viewHome() {
    setNav('home'); currentId = null; renderSidebar();
    var ok = 0, rep = 0, todo = 0;
    Q.forEach(function (q) { if (status[q.id] === 'ok') ok++; else if (status[q.id] === 'rep') rep++; else if (status[q.id] === 'todo') todo++; });
    var html = '<section class="hero"><h1>MSP – príprava na ústnu skúšku</h1>' +
      '<p>' + Q.length + ' otázok, ku každej: jadro v jednej vete, osnova na odkrývanie, odpoveď na ~1 minútu, interaktívna ukážka, mini-kvíz a doplňujúca otázka, ktorú môže skúšajúci položiť.</p></section>' +
      '<div class="stats"><div class="stat"><b>' + Q.length + '</b><span>otázok spolu</span></div>' +
      '<div class="stat ok"><b>' + ok + '</b><span>viem</span></div>' +
      '<div class="stat rep"><b>' + rep + '</b><span>treba zopakovať</span></div>' +
      '<div class="stat todo"><b>' + (Q.length - ok - rep) + '</b><span>neviem / neohodnotené</span></div></div>' +
      '<div class="modes">' +
      '<a class="mode" href="#/q/' + ORDER[0].id + '"><h3>Učiť sa po otázkach</h3><p>Začni prvou otázkou a choď šípkami ← → ďalej. Pri každej si sám ohodnoť, či ju vieš.</p></a>' +
      '<a class="mode" href="#/skuska"><h3>Skúška nanečisto</h3><p>Tri náhodné otázky ako na skúške, minúta na rozprávanie nahlas a potom si odškrtneš, čo si povedal (max. 10 b. za otázku).</p></a>' +
      '<a class="mode" href="#/karticky"><h3>Kartičky a kvíz</h3><p>Rýchle opakovanie: otázka → osnova. Alebo kvíz s výberom odpovede zo všetkých tém.</p></a>' +
      '</div>' +
      '<div class="card"><div class="sec-title">Ako sa to učiť, aby si vedel rozprávať minútu</div><ul class="tips">' +
      '<li><b>Najprv si skús spomenúť</b> – osnova je rozmazaná, odkrývaj ju bod po bode až keď si sám skúsil povedať, čo nasleduje.</li>' +
      '<li><b>Hovor nahlas</b> – pri každej otázke je stopky na 60 s. Rozprávaj podľa osnovy, nie naspamäť.</li>' +
      '<li><b>Štruktúra odpovede:</b> definícia → ako to funguje → príklad / čísla → výhody, nevýhody alebo kedy sa to používa.</li>' +
      '<li><b>Prepájaj témy</b> – skúšajúceho poteší, keď spomenieš súvislosť (napr. FPA → LOC → COCOMO, alebo V-model → úrovne testovania).</li>' +
      '<li><b>Interaktívne ukážky</b> si naozaj vyskúšaj (výpočet CC, FPA, COCOMO) – pri ústnej často padne „a ako by si to vypočítal?“.</li>' +
      '<li><b>Ohodnoť sa poctivo</b> – „Opakovať“ a „Neviem“ ti potom filter v ľavom paneli aj kartičky ukážu znova.</li>' +
      '</ul><p class="muted small" style="margin:10px 0 0">Formát skúšky podľa 1. prednášky: Moodle test max. 30 b. + 3 ústne otázky po max. 10 b.; obtiažnosť ústnych otázok závisí od účasti na prednáškach.</p></div>';
    CATS.forEach(function (c) {
      var items = ORDER.filter(function (q) { return q.cat === c.id; });
      if (!items.length) return;
      html += '<div class="cat-block"><h2><i style="background:' + c.color + '"></i>' + esc(c.name) + ' <span class="badge">' + items.length + '</span></h2><p>' + esc(c.desc) + '</p><div class="qgrid">';
      items.forEach(function (q) {
        html += '<a class="qtile" href="#/q/' + q.id + '"><span class="dot ' + stCls(q.id) + '"></span><span class="num">' + q.n + '.</span><span>' + esc(q.q) + '</span></a>';
      });
      html += '</div></div>';
    });
    app.innerHTML = html;
  }

  function viewQuestion(id) {
    var q = byId[id];
    if (!q) { app.innerHTML = '<div class="card"><h2>Otázka sa nenašla</h2><p><a href="#/">Späť na prehľad</a></p></div>'; return; }
    setNav(''); currentId = id; renderSidebar();
    var c = catById[q.cat];
    var idx = ORDER.indexOf(q);
    var prev = ORDER[idx - 1], next = ORDER[idx + 1];
    var w = words(q);
    var html = '';
    html += '<div class="q-head"><div class="meta"><span class="badge catchip" style="background:' + c.color + '">' + esc(c.name) + '</span>' +
      '<span class="badge">Otázka ' + q.n + ' / ' + Q.length + '</span>' + (q.src ? '<span class="badge">' + esc(q.src) + '</span>' : '') + '</div>' +
      '<h1>' + esc(q.q) + '</h1></div>';
    html += '<div class="lead">' + q.lead + '</div>';
    if (q.analogy) html += '<div class="analogy"><div class="ic">💡</div><p><b>Predstav si to takto:</b> ' + q.analogy + '</p></div>';

    html += '<div class="card"><div class="sec-title">Osnova odpovede <span class="badge">najprv si skús spomenúť</span></div><ol class="outline" id="outline">';
    q.outline.forEach(function (o) { html += '<li class="hid">' + o + '</li>'; });
    html += '</ol><div class="row"><button class="btn primary sm" id="revNext">Odkry ďalší bod</button><button class="btn sm" id="revAll">Odkry všetko</button><button class="btn sm" id="hideAll">Skry znova</button></div></div>';

    if (q.widget) html += '<div class="card"><div class="sec-title">Vyskúšaj si to</div><div class="widget" id="widget"></div></div>';

    html += '<div class="card"><div class="sec-title">Odpoveď na ~1 minútu <span class="badge">' + w + ' slov ≈ ' + Math.round(w / 130 * 60) + ' s</span></div>' +
      '<div class="timer" style="margin-bottom:14px"><button class="btn sm" id="tStart">▶ Precvič nahlas (60 s)</button><div class="tbar"><span id="tBar"></span></div><span class="tnum" id="tNum">60</span></div>' +
      '<div class="speech" id="speech">' + q.speech.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></div>';

    if (q.quiz && q.quiz.length) {
      html += '<div class="card"><div class="sec-title">Over sa</div><div id="quiz"></div></div>';
    }
    if (q.follow) {
      html += '<div class="card follow"><div class="sec-title">Doplňujúca otázka, ktorá môže padnúť</div><details><summary>' + q.follow.q + '</summary><div class="ans">' + q.follow.a + '</div></details></div>';
    }
    if (q.see && q.see.length) {
      html += '<div class="card"><div class="sec-title">Súvisí s</div><div class="related">' + q.see.filter(function (s) { return byId[s]; }).map(function (s) { return '<a href="#/q/' + s + '">' + byId[s].n + '. ' + esc(byId[s].q) + '</a>'; }).join('') + '</div></div>';
    }
    html += '<div class="card"><div class="sec-title">Vieš to?</div><div class="rate">' +
      '<button class="btn ok' + (status[id] === 'ok' ? ' on' : '') + '" data-s="ok">✓ Viem to</button>' +
      '<button class="btn warn' + (status[id] === 'rep' ? ' on' : '') + '" data-s="rep">↻ Treba zopakovať</button>' +
      '<button class="btn bad' + (status[id] === 'todo' ? ' on' : '') + '" data-s="todo">✗ Neviem</button></div></div>';
    html += '<div class="pager">' +
      (prev ? '<a href="#/q/' + prev.id + '"><small>← predchádzajúca</small>' + esc(prev.q) + '</a>' : '<span></span>') +
      (next ? '<a class="next" href="#/q/' + next.id + '"><small>ďalšia →</small>' + esc(next.q) + '</a>' : '<span></span>') + '</div>';
    app.innerHTML = html;

    // osnova
    var lis = app.querySelectorAll('#outline li');
    function revealNext() { for (var i = 0; i < lis.length; i++) if (lis[i].classList.contains('hid')) { lis[i].classList.remove('hid'); return; } }
    lis.forEach(function (li) { li.addEventListener('click', function () { li.classList.remove('hid'); }); });
    app.querySelector('#revNext').onclick = revealNext;
    app.querySelector('#revAll').onclick = function () { lis.forEach(function (li) { li.classList.remove('hid'); }); };
    app.querySelector('#hideAll').onclick = function () { lis.forEach(function (li) { li.classList.add('hid'); }); };

    // stopky
    var tBtn = app.querySelector('#tStart'), running = null;
    tBtn.onclick = function () {
      if (running) { clearInterval(running); running = null; tBtn.textContent = '▶ Precvič nahlas (60 s)'; app.querySelector('#speech').classList.remove('hidden-text'); return; }
      app.querySelector('#speech').classList.add('hidden-text');
      var t0 = Date.now(); tBtn.textContent = '■ Stop a ukáž odpoveď';
      running = setInterval(function () {
        var s = (Date.now() - t0) / 1000, left = Math.max(0, 60 - s);
        app.querySelector('#tBar').style.width = Math.min(100, s / 60 * 100) + '%';
        app.querySelector('#tNum').textContent = Math.ceil(left);
        if (left <= 0) { clearInterval(running); running = null; tBtn.textContent = '▶ Ešte raz'; app.querySelector('#speech').classList.remove('hidden-text'); }
      }, 100);
      timers.push(running);
    };

    // kvíz
    if (q.quiz && q.quiz.length) renderQuiz(app.querySelector('#quiz'), q.quiz);

    // widget
    if (q.widget && window.WIDGETS && window.WIDGETS[q.widget]) {
      try { window.WIDGETS[q.widget](app.querySelector('#widget'), q.wdata || {}, q); }
      catch (e) { app.querySelector('#widget').innerHTML = '<p class="muted">Ukážku sa nepodarilo načítať.</p>'; console.error(e); }
    }

    // hodnotenie
    app.querySelectorAll('.rate button').forEach(function (b) {
      b.onclick = function () {
        setStatus(id, b.getAttribute('data-s'));
        app.querySelectorAll('.rate button').forEach(function (x) { x.classList.toggle('on', status[id] === x.getAttribute('data-s')); });
      };
    });
    document.body.classList.remove('menu-open');
    window.scrollTo(0, 0);
  }

  function renderQuiz(box, items) {
    items.forEach(function (it) {
      var wrap = h('div', { class: 'quiz-q' });
      wrap.appendChild(h('div', { class: 'qq' }, it.q));
      var opts = h('div', { class: 'opts' });
      var order = shuffle(it.o.map(function (_, i) { return i; }));
      order.forEach(function (i) {
        var b = h('button', { class: 'opt' }, it.o[i]);
        b.onclick = function () {
          opts.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          b.classList.add(i === it.c ? 'right' : 'wrong');
          if (i !== it.c) opts.children[order.indexOf(it.c)].classList.add('right');
          if (it.e) wrap.appendChild(h('div', { class: 'explain' }, (i === it.c ? '✓ Správne. ' : '✗ Nie celkom. ') + it.e));
        };
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
      box.appendChild(wrap);
    });
  }

  // ---------- skúška nanečisto ----------
  var exam = null;
  function poolFrom(sel) {
    if (sel === 'weak') { var p = Q.filter(function (q) { return status[q.id] !== 'ok'; }); return p.length >= 3 ? p : Q; }
    if (sel && sel !== 'all') return Q.filter(function (q) { return q.cat === sel; });
    return Q;
  }
  function catOptions(withWeak) {
    return '<option value="all">Všetky otázky</option>' + (withWeak ? '<option value="weak">Len tie, ktoré ešte nevieš</option>' : '') +
      CATS.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('');
  }
  function viewExam() {
    setNav('skuska'); currentId = null; renderSidebar();
    if (!exam) {
      app.innerHTML = '<div class="q-head"><h1>Skúška nanečisto</h1></div>' +
        '<div class="card"><p>Dostaneš <b>3 náhodné otázky</b> ako na skutočnej ústnej skúške. Pri každej spusti stopky a <b>rozprávaj nahlas</b>. Potom si poctivo odškrtni body z osnovy, ktoré si povedal – z toho sa vypočíta skóre (max. 10 b. za otázku, spolu 30 b.).</p>' +
        '<div class="selectrow"><label>Z ktorých otázok: <select id="exPool">' + catOptions(true) + '</select></label>' +
        '<label>Čas na otázku: <select id="exTime"><option value="60">1 minúta</option><option value="90">1,5 minúty</option><option value="120" selected>2 minúty</option><option value="180">3 minúty</option></select></label></div>' +
        '<button class="btn primary" id="exGo">Vylosovať otázky</button></div>';
      app.querySelector('#exGo').onclick = function () {
        var pool = poolFrom(app.querySelector('#exPool').value);
        exam = { qs: shuffle(pool).slice(0, 3), i: 0, scores: [], time: +app.querySelector('#exTime').value, phase: 'ask' };
        viewExam();
      };
      return;
    }
    if (exam.i >= exam.qs.length) {
      var total = exam.scores.reduce(function (a, b) { return a + b; }, 0);
      var html = '<div class="q-head"><h1>Výsledok</h1></div><div class="card"><div class="score-big">' + total + ' / ' + (exam.qs.length * 10) + '</div>' +
        '<p class="muted">Hodnotenie si odškrtával sám – berie sa ako orientačné.</p><table style="width:100%;border-collapse:collapse">';
      exam.qs.forEach(function (q, i) {
        html += '<tr><td style="padding:8px 0;border-bottom:1px solid var(--line)"><a href="#/q/' + q.id + '">' + q.n + '. ' + esc(q.q) + '</a></td><td style="text-align:right;font-weight:700;border-bottom:1px solid var(--line)">' + exam.scores[i] + ' b.</td></tr>';
      });
      html += '</table><p class="small muted" style="margin-top:12px">Otázky s 8+ b. sa označili ako „viem“, 5–7 b. „zopakovať“, menej „neviem“.</p><div class="row"><button class="btn primary" id="exAgain">Nové losovanie</button><a class="btn" href="#/">Prehľad</a></div></div>';
      app.innerHTML = html;
      app.querySelector('#exAgain').onclick = function () { exam = null; viewExam(); };
      return;
    }
    var q = exam.qs[exam.i];
    var head = '<div class="q-head"><div class="meta"><span class="badge">Otázka ' + (exam.i + 1) + ' z ' + exam.qs.length + '</span><span class="badge catchip" style="background:' + catById[q.cat].color + '">' + esc(catById[q.cat].name) + '</span></div></div>';
    if (exam.phase === 'ask') {
      app.innerHTML = head + '<div class="card"><div class="exam-q">' + esc(q.q) + '</div>' +
        '<div class="row" style="align-items:center;gap:20px"><div class="bigtimer" id="bt">' + fmt(exam.time) + '</div>' +
        '<div class="row"><button class="btn primary" id="go">▶ Začni rozprávať</button><button class="btn" id="done">Hotovo, vyhodnotiť</button></div></div>' +
        '<div class="timer" style="margin-top:14px"><div class="tbar"><span id="bb"></span></div></div>' +
        '<p class="muted small" style="margin-top:12px">Tip: definícia → ako to funguje → príklad → výhody/nevýhody alebo súvislosti.</p></div>';
      var go = app.querySelector('#go'), t = null;
      go.onclick = function () {
        if (t) return;
        var t0 = Date.now(); go.disabled = true;
        t = setInterval(function () {
          var s = (Date.now() - t0) / 1000, left = Math.max(0, exam.time - s);
          var bt = app.querySelector('#bt'); if (!bt) { clearInterval(t); return; }
          bt.textContent = fmt(Math.ceil(left));
          app.querySelector('#bb').style.width = Math.min(100, s / exam.time * 100) + '%';
          if (left <= 0) { clearInterval(t); exam.phase = 'grade'; viewExam(); }
        }, 200);
        timers.push(t);
      };
      app.querySelector('#done').onclick = function () { clearInterval(t); exam.phase = 'grade'; viewExam(); };
    } else {
      var html2 = head + '<div class="card"><div class="exam-q">' + esc(q.q) + '</div><div class="sec-title">Čo si spomenul? Odškrtni.</div><ul class="check-list">';
      q.outline.forEach(function (o, i) { html2 += '<li><label><input type="checkbox" data-i="' + i + '"><span>' + o + '</span></label></li>'; });
      html2 += '</ul><div class="row" style="margin-top:12px"><b id="sc">0 / 10 b.</b><button class="btn primary" id="nx">' + (exam.i + 1 < exam.qs.length ? 'Ďalšia otázka →' : 'Zobraz výsledok') + '</button></div>' +
        '<details style="margin-top:14px"><summary class="muted" style="cursor:pointer">Ukáž vzorovú odpoveď</summary><div class="speech" style="margin-top:10px">' + q.speech.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></details></div>';
      app.innerHTML = html2;
      var boxes = app.querySelectorAll('.check-list input');
      function score() { var n = 0; boxes.forEach(function (b) { if (b.checked) n++; }); return Math.round(n / boxes.length * 10); }
      boxes.forEach(function (b) { b.onchange = function () { app.querySelector('#sc').textContent = score() + ' / 10 b.'; }; });
      app.querySelector('#nx').onclick = function () {
        var s = score(); exam.scores.push(s);
        forceStatus(q.id, s >= 8 ? 'ok' : s >= 5 ? 'rep' : 'todo');
        refreshProgress();
        exam.i++; exam.phase = 'ask'; viewExam();
      };
    }
    window.scrollTo(0, 0);
  }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }

  // ---------- kartičky ----------
  var deck = null;
  function viewCards() {
    setNav('karticky'); currentId = null; renderSidebar();
    if (!deck) {
      app.innerHTML = '<div class="q-head"><h1>Kartičky</h1></div><div class="card"><p>Na prednej strane je otázka. Povedz si odpoveď (aspoň v bodoch), potom kartičku otoč kliknutím alebo medzerníkom a porovnaj s osnovou. „Ešte nie“ ti kartičku o chvíľu vráti.</p>' +
        '<div class="selectrow"><label>Balíček: <select id="cdPool">' + catOptions(true) + '</select></label></div><button class="btn primary" id="cdGo">Začať</button></div>';
      app.querySelector('#cdGo').onclick = function () { deck = { list: shuffle(poolFrom(app.querySelector('#cdPool').value)), done: 0 }; viewCards(); };
      return;
    }
    if (!deck.list.length) {
      app.innerHTML = '<div class="q-head"><h1>Hotovo 🎉</h1></div><div class="card"><p>Prešiel si celý balíček (' + deck.done + ' kartičiek).</p><div class="row"><button class="btn primary" id="cdNew">Nový balíček</button><a class="btn" href="#/">Prehľad</a></div></div>';
      app.querySelector('#cdNew').onclick = function () { deck = null; viewCards(); };
      return;
    }
    var q = deck.list[0];
    app.innerHTML = '<div class="row" style="justify-content:space-between"><span class="badge">Zostáva ' + deck.list.length + '</span><span class="badge catchip" style="background:' + catById[q.cat].color + '">' + esc(catById[q.cat].name) + '</span></div>' +
      '<div class="flash" id="fl"><div class="flash-inner"><div class="flash-face flash-front"><span class="muted small">' + q.n + '.</span><h2>' + esc(q.q) + '</h2><p class="muted small">klikni alebo stlač medzerník pre otočenie</p></div>' +
      '<div class="flash-face flash-back"><div class="lead" style="font-size:16px;padding:12px 14px">' + q.lead + '</div><ol>' + q.outline.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ol>' +
      '<p class="small" style="margin-top:10px"><a href="#/q/' + q.id + '">Otvoriť celú otázku →</a></p></div></div></div>' +
      '<div class="row" style="justify-content:center"><button class="btn bad" id="cNo">✗ Ešte nie</button><button class="btn" id="cFlip">Otočiť</button><button class="btn ok" id="cYes">✓ Viem</button></div>';
    var fl = app.querySelector('#fl');
    fl.onclick = function (e) { if (e.target.closest('a')) return; fl.classList.toggle('flipped'); };
    app.querySelector('#cFlip').onclick = function () { fl.classList.toggle('flipped'); };
    app.querySelector('#cYes').onclick = function () { forceStatus(q.id, 'ok'); refreshProgress(); deck.list.shift(); deck.done++; viewCards(); };
    app.querySelector('#cNo').onclick = function () {
      forceStatus(q.id, 'rep'); refreshProgress();
      deck.list.shift(); deck.list.splice(Math.min(3, deck.list.length), 0, q); viewCards();
    };
  }

  // ---------- kvíz ----------
  var quiz = null;
  function viewQuiz() {
    setNav('kviz'); currentId = null; renderSidebar();
    if (!quiz) {
      var total = 0; Q.forEach(function (q) { total += (q.quiz || []).length; });
      app.innerHTML = '<div class="q-head"><h1>Kvíz</h1></div><div class="card"><p>Otázky s výberom odpovede zo všetkých tém (spolu ' + total + '). Dobré na rýchle overenie detailov – vzorce, pojmy, čísla.</p>' +
        '<div class="selectrow"><label>Téma: <select id="qzPool">' + catOptions(false) + '</select></label><label>Počet: <select id="qzN"><option>10</option><option selected>20</option><option value="999">všetky</option></select></label></div>' +
        '<button class="btn primary" id="qzGo">Začať kvíz</button></div>';
      app.querySelector('#qzGo').onclick = function () {
        var items = [];
        poolFrom(app.querySelector('#qzPool').value).forEach(function (q) { (q.quiz || []).forEach(function (it) { items.push({ it: it, q: q }); }); });
        quiz = { items: shuffle(items).slice(0, +app.querySelector('#qzN').value), i: 0, ok: 0, answered: false };
        viewQuiz();
      };
      return;
    }
    if (quiz.i >= quiz.items.length) {
      app.innerHTML = '<div class="q-head"><h1>Výsledok kvízu</h1></div><div class="card"><div class="score-big">' + quiz.ok + ' / ' + quiz.items.length + '</div><div class="row" style="margin-top:12px"><button class="btn primary" id="qzAgain">Znova</button><a class="btn" href="#/">Prehľad</a></div></div>';
      app.querySelector('#qzAgain').onclick = function () { quiz = null; viewQuiz(); };
      return;
    }
    var cur = quiz.items[quiz.i];
    app.innerHTML = '<div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="badge">' + (quiz.i + 1) + ' / ' + quiz.items.length + '</span><span class="badge">Skóre: ' + quiz.ok + '</span></div>' +
      '<div class="card"><div class="muted small" style="margin-bottom:6px">K otázke: <a href="#/q/' + cur.q.id + '">' + esc(cur.q.q) + '</a></div><div id="qz"></div><div class="row" style="margin-top:14px"><button class="btn primary" id="qzNext" disabled>Ďalej →</button></div></div>';
    var box = app.querySelector('#qz');
    renderQuiz(box, [cur.it]);
    box.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('right')) quiz.ok++;
        app.querySelector('#qzNext').disabled = false;
      });
    });
    app.querySelector('#qzNext').onclick = function () { quiz.i++; viewQuiz(); };
  }

  // ---------- router ----------
  function route() {
    clearTimers();
    var hsh = location.hash.replace(/^#\/?/, '');
    var parts = hsh.split('/');
    if (parts[0] === 'q' && parts[1]) viewQuestion(decodeURIComponent(parts[1]));
    else if (parts[0] === 'skuska') viewExam();
    else if (parts[0] === 'karticky') viewCards();
    else if (parts[0] === 'kviz') viewQuiz();
    else viewHome();
    app.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;
    var hsh = location.hash;
    if (hsh.indexOf('#/q/') === 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      var i = ORDER.indexOf(byId[currentId]); var t = ORDER[i + (e.key === 'ArrowRight' ? 1 : -1)];
      if (t) location.hash = '#/q/' + t.id;
    }
    if (hsh.indexOf('#/karticky') === 0 && e.key === ' ') { var fl = document.getElementById('fl'); if (fl) { e.preventDefault(); fl.classList.toggle('flipped'); } }
  });

  refreshProgress();
  renderSidebar();
  route();
})();
