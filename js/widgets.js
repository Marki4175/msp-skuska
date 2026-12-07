/* Interaktívne ukážky (widgety). Každý widget: function (container, data, question). */
(function () {
  'use strict';
  var W = {};
  var uid = 0;
  function nid() { return 'w' + (++uid); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fx(n, d) { d = d == null ? 2 : d; return Number(n).toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function f0(n) { return Math.round(n).toLocaleString('sk-SK'); }
  function arrowDefs(id, color) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + (color || 'currentColor') + '"/></marker></defs>';
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var ACC = 'var(--accent)';

  /* ---------------- Cyklomatická zložitosť ---------------- */
  var CC_SHAPES = {
    seq: {
      name: 'Sekvencia', code: 'a = 1;\nb = a + 2;',
      nodes: [[160, 40, '1'], [160, 150, '2']],
      edges: [[0, 1]],
      txt: 'Dva príkazy za sebou: 2 uzly, 1 hrana. Program má jedinú cestu – stačí <b>1 test</b>.'
    },
    if: {
      name: 'Vetvenie (if-then-else)', code: 'if (x > 0)\n  y = 1;\nelse\n  y = -1;\nprint(y);',
      nodes: [[160, 30, 'if'], [80, 115, 'then'], [240, 115, 'else'], [160, 200, 'spoj']],
      edges: [[0, 1], [0, 2], [1, 3], [2, 3]],
      txt: 'Podmienka sa rozdelí na dve vetvy a tie sa opäť spoja: 4 uzly, 4 hrany. Existujú <b>2 nezávislé cesty</b> (then / else) → minimálne 2 testy.'
    },
    while: {
      name: 'Cyklus (while)', code: 'while (i < n)\n  i++;\nprint(i);',
      nodes: [[160, 35, 'while'], [160, 125, 'telo'], [160, 210, 'koniec']],
      edges: [[0, 1], [1, 0, 'back'], [0, 2, 'exit']],
      txt: 'Podmienka cyklu, telo a výstup: 3 uzly, 3 hrany (do tela, späť na podmienku, von z cyklu). <b>2 nezávislé cesty</b>: cyklus sa nevykoná vôbec / vykoná sa.'
    }
  };
  function ccSvg(shape, hl) {
    var id = nid();
    var s = '<svg viewBox="0 0 320 245" width="320" role="img" aria-label="Graf toku riadenia">' + arrowDefs(id, 'var(--muted)');
    var R = 22;
    shape.edges.forEach(function (e, i) {
      var a = shape.nodes[e[0]], b = shape.nodes[e[1]];
      var col = hl === 'e' ? ACC : 'var(--muted)', sw = hl === 'e' ? 3 : 1.6;
      if (e[2] === 'back') {
        s += '<path d="M' + (a[0] + R - 4) + ',' + (a[1] - 12) + ' C ' + (a[0] + 90) + ',' + (a[1] - 10) + ' ' + (b[0] + 90) + ',' + (b[1] + 10) + ' ' + (b[0] + R - 2) + ',' + (b[1] + 8) + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" marker-end="url(#' + id + ')"/>';
      } else if (e[2] === 'exit') {
        s += '<path d="M' + (a[0] - R + 2) + ',' + (a[1] + 6) + ' C ' + (a[0] - 95) + ',' + (a[1] + 30) + ' ' + (b[0] - 95) + ',' + (b[1] - 30) + ' ' + (b[0] - R + 3) + ',' + (b[1] - 8) + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" marker-end="url(#' + id + ')"/>';
      } else {
        var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
        s += '<line x1="' + (a[0] + dx / L * R) + '" y1="' + (a[1] + dy / L * R) + '" x2="' + (b[0] - dx / L * (R + 2)) + '" y2="' + (b[1] - dy / L * (R + 2)) + '" stroke="' + col + '" stroke-width="' + sw + '" marker-end="url(#' + id + ')"/>';
      }
    });
    shape.nodes.forEach(function (n) {
      var on = hl === 'n';
      s += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="' + R + '" fill="' + (on ? ACC : 'var(--panel)') + '" stroke="' + ACC + '" stroke-width="2"/>' +
        '<text x="' + n[0] + '" y="' + (n[1] + 4.5) + '" text-anchor="middle" font-size="12" font-weight="600" style="fill:' + (on ? '#fff' : 'var(--text)') + '">' + n[2] + '</text>';
    });
    return s + '</svg>';
  }
  var CC_RISK = [[1, 4, 'Jednoduchý komponent', 'nízke'], [5, 10, 'Dobre štruktúrovaný, stabilný komponent', 'nízke'], [11, 20, 'Zložitejší komponent', 'stredné'], [21, 50, 'Zložitý, alarmujúci komponent', 'vysoké'], [51, 1e9, 'Chybový, extrémne problematický, netestovateľný', 'veľmi vysoké']];
  function riskTable(v) {
    return '<table><tr><th>CC</th><th>Typ komponentu</th><th>Riziko</th></tr>' + CC_RISK.map(function (r) {
      return '<tr class="' + (v >= r[0] && v <= r[1] ? 'hl' : '') + '"><td>' + r[0] + (r[1] > 1e8 ? '+' : '–' + r[1]) + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>';
    }).join('') + '</table>';
  }
  W.cc = function (el, d) {
    var tab = d.tab || 'if', hl = '';
    function draw() {
      var tabs = ['seq', 'if', 'while', 'code'];
      var names = { seq: 'Sekvencia', if: 'Vetvenie', while: 'Cyklus', code: 'Spočítaj z kódu' };
      var html = '<div class="wtabs">' + tabs.map(function (t) { return '<button data-t="' + t + '" class="' + (t === tab ? 'on' : '') + '">' + names[t] + '</button>'; }).join('') + '</div>';
      if (tab !== 'code') {
        var sh = CC_SHAPES[tab], e = sh.edges.length, n = sh.nodes.length, v = e - n + 2;
        html += '<div class="split"><div>' + ccSvg(sh, hl) + '</div><div><div class="formula" style="white-space:pre">' + esc(sh.code) + '</div>' +
          '<div class="row" style="margin:8px 0"><button class="btn sm" data-h="e">Zvýrazni hrany (e = ' + e + ')</button><button class="btn sm" data-h="n">Zvýrazni uzly (n = ' + n + ')</button></div>' +
          '<div class="formula">V(G) = e − n + 2p = <b>' + e + ' − ' + n + ' + 2·1 = ' + v + '</b></div><div class="note">' + sh.txt + '</div></div></div>';
      } else {
        html += '<p class="small muted">Napíš alebo uprav kód. Pre jeden súvislý graf platí aj zjednodušenie <b>V(G) = počet rozhodnutí + 1</b> (if, for, while, case, catch, &&, ||, ?).</p>' +
          '<textarea id="ccCode" spellcheck="false">' + esc(d.code || 'int find(int[] a, int x) {\n  for (int i = 0; i < a.length; i++) {\n    if (a[i] == x && x > 0) {\n      return i;\n    }\n  }\n  return -1;\n}') + '</textarea><div id="ccOut"></div>';
      }
      el.innerHTML = html;
      el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { tab = b.getAttribute('data-t'); hl = ''; draw(); }; });
      el.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { hl = hl === b.getAttribute('data-h') ? '' : b.getAttribute('data-h'); draw(); }; });
      var ta = el.querySelector('#ccCode');
      if (ta) { ta.oninput = calc; calc(); }
      function calc() {
        var src = ta.value.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:\\.|[^"\\])*"/g, '""');
        var pats = [['if', /\bif\b/g], ['for', /\bfor\b/g], ['while', /\bwhile\b/g], ['case', /\bcase\b/g], ['catch', /\bcatch\b/g], ['&&', /&&/g], ['||', /\|\|/g], ['?:', /\?(?!\?)/g]];
        var tot = 0, parts = [];
        pats.forEach(function (p) { var m = src.match(p[1]); var k = m ? m.length : 0; if (k) { tot += k; parts.push(p[0] + ' ×' + k); } });
        var v = tot + 1;
        el.querySelector('#ccOut').innerHTML = '<div class="formula">rozhodnutia: ' + (parts.join(', ') || 'žiadne') + ' → V(G) = ' + tot + ' + 1 = <b>' + v + '</b></div>' + riskTable(v) +
          '<p class="small muted" style="margin-top:8px">McCabe odporúča, aby modul nemal CC viac ako 10. CC je aditívna: zložitosť viacerých grafov spolu = súčet ich zložitostí.</p>';
      }
    }
    draw();
  };

  /* ---------------- LOC ---------------- */
  W.loc = function (el, d) {
    var samples = {
      'Príklad z prednášky': 'for (i=0; i<100; ++i) printf("hello"); /* How many LOC is this? */',
      'Funkcia v C': '/* súčet poľa */\nint sum(int *a, int n)\n{\n    int s = 0;            // akumulátor\n\n    for (int i = 0; i < n; i++)\n        s += a[i];\n    return s;\n}',
      'Všetko na jednom riadku': 'int sum(int *a,int n){int s=0;for(int i=0;i<n;i++)s+=a[i];return s;}'
    };
    var keys = Object.keys(samples);
    el.innerHTML = '<div class="wtabs">' + keys.map(function (k, i) { return '<button data-k="' + i + '" class="' + (i === 0 ? 'on' : '') + '">' + k + '</button>'; }).join('') + '</div>' +
      '<textarea id="locSrc" spellcheck="false"></textarea><div class="kpis"><div class="kpi"><b id="lp">0</b><span>LOC-phy (fyzické riadky)</span></div><div class="kpi"><b id="ll">0</b><span>LOC-log (logické príkazy)</span></div><div class="kpi"><b id="lc">0</b><span>LOC-com (riadky s komentárom)</span></div><div class="kpi"><b id="lb">0</b><span>prázdne riadky</span></div></div>' +
      '<div class="note">Rovnaký program môže mať úplne iné LOC podľa toho, <b>ako</b> počítame a <b>ako</b> je naformátovaný. Preto treba vždy povedať, ktorú variantu LOC používame. (Logické príkazy sa tu počítajú zjednodušene: bodkočiarky mimo hlavičky <code>for</code> + riadiace príkazy.)</div>';
    var ta = el.querySelector('#locSrc');
    function calc() {
      var lines = ta.value.split('\n');
      var phy = 0, com = 0, blank = 0, inBlock = false;
      lines.forEach(function (l) {
        var t = l.trim();
        if (!t) { blank++; return; }
        var hasCom = inBlock || /\/\/|\/\*/.test(t);
        if (/\/\*/.test(t) && !/\*\//.test(t)) inBlock = true;
        if (inBlock && /\*\//.test(t)) inBlock = false;
        if (hasCom) com++;
        var code = t.replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, '').trim();
        if (code && !/^\/\*/.test(code)) phy++; else if (code) phy++;
      });
      var src = ta.value.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/"(?:\\.|[^"\\])*"/g, '""');
      var noFor = src.replace(/\bfor\s*\(([^()]|\([^()]*\))*\)/g, function (m) { return 'for(' + m.replace(/;/g, '').slice(4); });
      var semis = (noFor.match(/;/g) || []).length;
      var ctrl = (src.match(/\b(for|while|if|switch|do)\b/g) || []).length;
      el.querySelector('#lp').textContent = lines.filter(function (l) { return l.trim(); }).length;
      el.querySelector('#ll').textContent = semis + ctrl;
      el.querySelector('#lc').textContent = com;
      el.querySelector('#lb').textContent = blank;
    }
    function load(i) { ta.value = samples[keys[i]]; calc(); el.querySelectorAll('[data-k]').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-k') === i); }); }
    el.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { load(+b.getAttribute('data-k')); }; });
    ta.oninput = calc;
    load(0);
  };

  /* ---------------- Fan-in / Fan-out ---------------- */
  W.fan = function (el) {
    var N = { M: [260, 32, 'Main', 40], A: [100, 120, 'Auth', 120], R: [420, 120, 'Report', 90], B: [260, 175, 'Manager', 300], U: [95, 280, 'Util', 60], L: [260, 300, 'Log', 30], D: [425, 280, 'DB', 80] };
    var E = [['M', 'A'], ['M', 'R'], ['M', 'B'], ['A', 'B'], ['R', 'B'], ['A', 'U'], ['B', 'U'], ['B', 'L'], ['B', 'D'], ['R', 'D'], ['U', 'L']];
    var sel = 'B', id = nid(), idIn = nid(), idOut = nid();
    function fin(k) { return E.filter(function (e) { return e[1] === k; }).length; }
    function fout(k) { return E.filter(function (e) { return e[0] === k; }).length; }
    function draw() {
      var s = '<svg viewBox="0 0 520 330" width="520" role="img" aria-label="Graf volaní modulov">' + arrowDefs(id, 'var(--muted)').replace('</defs>', '') +
        '<marker id="' + idIn + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#16a34a"/></marker>' +
        '<marker id="' + idOut + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ea580c"/></marker></defs>';
      var RX = 38, RY = 18;
      E.forEach(function (e) {
        var a = N[e[0]], b = N[e[1]];
        var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
        var t1 = 1 / Math.sqrt(Math.pow(dx / L / RX, 2) + Math.pow(dy / L / RY, 2));
        var col = 'var(--line)', m = id, w = 1.6;
        if (e[1] === sel) { col = '#16a34a'; m = idIn; w = 3; }
        if (e[0] === sel) { col = '#ea580c'; m = idOut; w = 3; }
        if (col === 'var(--line)') col = 'var(--muted)';
        s += '<line x1="' + (a[0] + dx / L * t1) + '" y1="' + (a[1] + dy / L * t1) + '" x2="' + (b[0] - dx / L * (t1 + 3)) + '" y2="' + (b[1] - dy / L * (t1 + 3)) + '" stroke="' + col + '" stroke-width="' + w + '" marker-end="url(#' + m + ')" opacity="' + (w > 2 ? 1 : .45) + '"/>';
      });
      Object.keys(N).forEach(function (k) {
        var n = N[k], on = k === sel;
        s += '<g data-n="' + k + '" style="cursor:pointer"><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="' + RX + '" ry="' + RY + '" fill="' + (on ? ACC : 'var(--panel)') + '" stroke="' + ACC + '" stroke-width="2"/>' +
          '<text x="' + n[0] + '" y="' + (n[1] + 4.5) + '" text-anchor="middle" font-size="13" font-weight="600" style="fill:' + (on ? '#fff' : 'var(--text)') + '">' + n[2] + '</text></g>';
      });
      s += '</svg>';
      var fi = fin(sel), fo = fout(sel), len = N[sel][3];
      var rows = Object.keys(N).map(function (k) {
        var a = fin(k), b = fout(k), hk = N[k][3] * Math.pow(a * b, 2);
        return '<tr class="' + (k === sel ? 'hl' : '') + '"><td>' + N[k][2] + '</td><td class="n">' + a + '</td><td class="n">' + b + '</td><td class="n">' + N[k][3] + '</td><td class="n">' + f0(hk) + '</td></tr>';
      }).join('');
      el.innerHTML = '<p class="small muted">Klikni na modul. <span style="color:#16a34a;font-weight:600">Zelené</span> šípky = kto ho volá (fan-in), <span style="color:#ea580c;font-weight:600">oranžové</span> = koho volá on (fan-out).</p>' + s +
        '<div class="formula">' + N[sel][2] + ': fan-in = <b>' + fi + '</b>, fan-out = <b>' + fo + '</b> → Henry–Kafura = dĺžka × (fan-in × fan-out)² = ' + len + ' × (' + fi + '×' + fo + ')² = <b>' + f0(len * Math.pow(fi * fo, 2)) + '</b></div>' +
        '<table><tr><th>Modul</th><th class="n">fan-in</th><th class="n">fan-out</th><th class="n">dĺžka (LOC)</th><th class="n">HK zložitosť</th></tr>' + rows + '</table>' +
        '<div class="note"><b>Manager</b> má veľký fan-in aj fan-out – všetci ho volajú a on volá všetkých. Podľa prednášky to naznačuje <b>zlý návrh / zlú dekompozíciu</b> – je to kandidát na prepracovanie. Naopak <b>Log</b> s veľkým fan-in a nulovým fan-out je typický malý pomocný modul v spodnej vrstve – to je v poriadku.</div>';
      el.querySelectorAll('[data-n]').forEach(function (g) { g.onclick = function () { sel = g.getAttribute('data-n'); draw(); }; });
    }
    draw();
  };

  /* ---------------- FPA + COCOMO pipeline ---------------- */
  var FP_TYPES = [['Vstupy (EI)', [3, 4, 6]], ['Výstupy (EO)', [4, 5, 7]], ['Dopyty (EQ)', [3, 4, 6]], ['Interné súbory (ILF)', [7, 10, 15]], ['Externé rozhrania (EIF)', [5, 7, 10]]];
  var GSC = ['Dátová komunikácia', 'Distribuované spracovanie', 'Výkon', 'Zaťaženie konfigurácie', 'Frekvencia transakcií', 'Online zadávanie dát', 'Efektivita pre koncového používateľa', 'Online aktualizácia', 'Zložité spracovanie', 'Znovupoužiteľnosť', 'Jednoduchosť inštalácie', 'Jednoduchosť prevádzky', 'Viac pracovísk (sites)', 'Uľahčenie zmien'];
  var LANGS = [['Assembler', 320], ['C', 128], ['COBOL', 105], ['Fortran', 105], ['Pascal', 90], ['Ada', 70], ['Objektové jazyky', 30], ['4GL jazyky', 20], ['Generátory kódu', 15], ['Tabuľkové procesory', 6], ['Grafické jazyky (ikony)', 4]];
  var CB = { organic: [2.4, 1.05, 2.5, 0.38, 'Organický'], semi: [3.0, 1.12, 2.5, 0.35, 'Polo-oddelený (semi-detached)'], emb: [3.6, 1.20, 2.5, 0.32, 'Vnorený (embedded)'] };
  var CI = { organic: [3.2, 1.05], semi: [3.0, 1.12], emb: [2.8, 1.20] };
  W.fpa = function (el) {
    var cnt = [[3, 2, 1], [2, 2, 1], [2, 1, 0], [1, 1, 0], [1, 0, 0]];
    var gsc = GSC.map(function () { return 3; });
    var lang = 6, mode = 'organic';
    var html = '<div class="steps-nav"><button class="on" disabled>1. UFP</button><button disabled>2. VAF</button><button disabled>3. AFP → LOC</button><button disabled>4. COCOMO</button></div>';
    html += '<h4>1. Spočítaj neupravené funkčné body (UFP)</h4><p class="small muted">Koľko máš funkcií každého typu a akej zložitosti? Počet × váha.</p><div style="overflow-x:auto"><table><tr><th>Typ</th><th>jednoduché</th><th>priemerné</th><th>zložité</th><th class="n">spolu</th></tr>';
    FP_TYPES.forEach(function (t, i) {
      html += '<tr><td>' + t[0] + '</td>' + [0, 1, 2].map(function (j) { return '<td><input type="number" min="0" value="' + cnt[i][j] + '" data-c="' + i + ',' + j + '"> × ' + t[1][j] + '</td>'; }).join('') + '<td class="n" id="fpr' + i + '"></td></tr>';
    });
    html += '<tr class="hl"><td colspan="4"><b>UFP</b></td><td class="n"><b id="ufp"></b></td></tr></table></div>';
    html += '<h4 style="margin-top:18px">2. Faktor úpravy (VAF) – 14 všeobecných charakteristík systému, každá 0–5</h4><div id="gsc"></div><div class="formula">VAF = 0,65 + ΣF / 100 = 0,65 + <span id="sf"></span>/100 = <b id="vaf"></b> <span class="muted">(rozsah 0,65 – 1,35)</span></div>';
    html += '<h4 style="margin-top:18px">3. Upravené funkčné body a riadky kódu</h4><div class="formula">AFP = UFP × VAF = <b id="afp"></b></div>' +
      '<label class="small">Programovací jazyk: <select id="lang">' + LANGS.map(function (l, i) { return '<option value="' + i + '"' + (i === lang ? ' selected' : '') + '>' + l[0] + ' (' + l[1] + ' LOC/FP)</option>'; }).join('') + '</select></label>' +
      '<div class="formula">LOC = AFP × LOC/FP = <b id="loc"></b> → KLOC = <b id="kloc"></b></div>';
    html += '<h4 style="margin-top:18px">4. Basic COCOMO</h4><label class="small">Typ projektu: <select id="mode">' + Object.keys(CB).map(function (k) { return '<option value="' + k + '">' + CB[k][4] + '</option>'; }).join('') + '</select></label>' +
      '<div class="kpis"><div class="kpi"><b id="E"></b><span>úsilie E [osobo-mesiace]</span></div><div class="kpi"><b id="D"></b><span>trvanie D [mesiace]</span></div><div class="kpi"><b id="P"></b><span>ľudia P = E / D</span></div></div><div class="formula" id="cform"></div>' +
      '<details style="margin-top:10px"><summary class="small" style="cursor:pointer">Experimentálne pravidlá z prednášky pre tento počet FP</summary><div id="rules" class="small" style="margin-top:8px"></div></details>';
    el.innerHTML = html;
    var g = el.querySelector('#gsc');
    GSC.forEach(function (name, i) {
      var r = document.createElement('div'); r.className = 'slider-row';
      r.innerHTML = '<span>' + (i + 1) + '. ' + name + '</span><input type="range" min="0" max="5" step="1" value="' + gsc[i] + '"><output>' + gsc[i] + '</output>';
      r.querySelector('input').oninput = function (e) { gsc[i] = +e.target.value; r.querySelector('output').textContent = gsc[i]; calc(); };
      g.appendChild(r);
    });
    el.querySelectorAll('[data-c]').forEach(function (inp) {
      inp.oninput = function () { var p = inp.getAttribute('data-c').split(','); cnt[+p[0]][+p[1]] = Math.max(0, +inp.value || 0); calc(); };
    });
    el.querySelector('#lang').onchange = function (e) { lang = +e.target.value; calc(); };
    el.querySelector('#mode').onchange = function (e) { mode = e.target.value; calc(); };
    function calc() {
      var ufp = 0;
      FP_TYPES.forEach(function (t, i) { var r = 0; for (var j = 0; j < 3; j++) r += cnt[i][j] * t[1][j]; el.querySelector('#fpr' + i).textContent = r; ufp += r; });
      var sf = gsc.reduce(function (a, b) { return a + b; }, 0), vaf = 0.65 + sf / 100, afp = ufp * vaf;
      var loc = afp * LANGS[lang][1], kloc = loc / 1000, c = CB[mode];
      var E = c[0] * Math.pow(kloc, c[1]), D = c[2] * Math.pow(E, c[3]), P = D ? E / D : 0;
      el.querySelector('#ufp').textContent = ufp;
      el.querySelector('#sf').textContent = sf;
      el.querySelector('#vaf').textContent = fx(vaf);
      el.querySelector('#afp').textContent = fx(ufp) + ' × ' + fx(vaf) + ' = ' + fx(afp, 1);
      el.querySelector('#loc').textContent = f0(loc);
      el.querySelector('#kloc').textContent = fx(kloc);
      el.querySelector('#E').textContent = fx(E, 1);
      el.querySelector('#D').textContent = fx(D, 1);
      el.querySelector('#P').textContent = fx(P, 1);
      el.querySelector('#cform').innerHTML = 'E = ' + c[0] + ' × ' + fx(kloc) + '<sup>' + c[1] + '</sup> = ' + fx(E, 1) + ' &nbsp;|&nbsp; D = ' + c[2] + ' × ' + fx(E, 1) + '<sup>' + c[3] + '</sup> = ' + fx(D, 1) + ' &nbsp;|&nbsp; P = ' + fx(P, 1);
      el.querySelector('#rules').innerHTML = '<table><tr><td>Strán dokumentácie ≈ FP<sup>1,15</sup></td><td class="n">' + f0(Math.pow(afp, 1.15)) + '</td></tr>' +
        '<tr><td>Počet testov ≈ FP<sup>1,12</sup></td><td class="n">' + f0(Math.pow(afp, 1.12)) + '</td></tr>' +
        '<tr><td>Čas vývoja [mesiace] ≈ FP<sup>0,4</sup></td><td class="n">' + fx(Math.pow(afp, 0.4), 1) + '</td></tr>' +
        '<tr><td>Vývojárov ≈ FP / 150</td><td class="n">' + fx(afp / 150, 1) + '</td></tr>' +
        '<tr><td>Ľudí na údržbu ≈ FP / 500</td><td class="n">' + fx(afp / 500, 1) + '</td></tr>' +
        '<tr><td>„Apetít zákazníka“ – FP o 12 mesiacov ≈ FP × 1,01<sup>12</sup></td><td class="n">' + fx(afp * Math.pow(1.01, 12), 1) + '</td></tr></table>';
    }
    calc();
  };

  /* ---------------- COCOMO 81 ---------------- */
  var DRIVERS = [
    ['Produkt', 'RELY – požadovaná spoľahlivosť', [0.75, 0.88, 1.00, 1.15, 1.40, null]],
    ['Produkt', 'DATA – veľkosť databázy', [null, 0.94, 1.00, 1.08, 1.16, null]],
    ['Produkt', 'CPLX – zložitosť produktu', [0.70, 0.85, 1.00, 1.15, 1.30, 1.65]],
    ['Hardvér', 'TIME – obmedzenie času behu', [null, null, 1.00, 1.11, 1.30, 1.66]],
    ['Hardvér', 'STOR – obmedzenie pamäte', [null, null, 1.00, 1.06, 1.21, 1.56]],
    ['Hardvér', 'VIRT – nestálosť virtuálneho stroja', [null, 0.87, 1.00, 1.15, 1.30, null]],
    ['Hardvér', 'TURN – požadovaný čas odozvy (turnaround)', [null, 0.87, 1.00, 1.07, 1.15, null]],
    ['Personál', 'ACAP – schopnosti analytikov', [1.46, 1.19, 1.00, 0.86, 0.71, null]],
    ['Personál', 'AEXP – skúsenosti s aplikáciou', [1.29, 1.13, 1.00, 0.91, 0.82, null]],
    ['Personál', 'PCAP – schopnosti programátorov', [1.42, 1.17, 1.00, 0.86, 0.70, null]],
    ['Personál', 'VEXP – skúsenosti s virtuálnym strojom', [1.21, 1.10, 1.00, 0.90, null, null]],
    ['Personál', 'LEXP – skúsenosti s jazykom', [1.14, 1.07, 1.00, 0.95, null, null]],
    ['Projekt', 'MODP – moderné SW praktiky/metódy', [1.24, 1.10, 1.00, 0.91, 0.82, null]],
    ['Projekt', 'TOOL – použitie SW nástrojov', [1.24, 1.10, 1.00, 0.91, 0.83, null]],
    ['Projekt', 'SCED – požadovaný harmonogram', [1.23, 1.08, 1.00, 1.04, 1.10, null]]
  ];
  var RATINGS = ['veľmi nízke', 'nízke', 'nominálne', 'vysoké', 'veľmi vysoké', 'extra vysoké'];
  var PHASES = [['Plánovanie a požiadavky', 6, 'pridáva sa navyše k vývoju'], ['Návrh systému (produktu)', 16], ['Detailný návrh', 26], ['Kódovanie a test modulov', 42], ['Integrácia a testovanie', 16]];
  W.cocomo = function (el, d) {
    var tab = d.mode || 'basic', kloc = d.kloc || 32, mode = 'organic';
    var drv = DRIVERS.map(function () { return 2; });
    function draw() {
      var names = { basic: 'Basic', inter: 'Intermediate', detailed: 'Detailed' };
      var html = '<div class="wtabs">' + Object.keys(names).map(function (t) { return '<button data-t="' + t + '" class="' + (t === tab ? 'on' : '') + '">' + names[t] + ' COCOMO</button>'; }).join('') + '</div>';
      html += '<div class="slider-row"><span>Veľkosť: <b id="kv">' + kloc + '</b> KLOC</span><input type="range" id="kl" min="1" max="400" value="' + kloc + '"><output>' + kloc + '</output></div>' +
        '<label class="small">Typ projektu: <select id="md">' + Object.keys(CB).map(function (k) { return '<option value="' + k + '"' + (k === mode ? ' selected' : '') + '>' + CB[k][4] + '</option>'; }).join('') + '</select></label>';
      if (tab === 'inter' || tab === 'detailed') {
        html += '<details ' + (tab === 'inter' ? 'open' : '') + ' style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">15 nákladových faktorov (cost drivers) → EAF</summary><div style="overflow-x:auto;margin-top:8px"><table>';
        var last = '';
        DRIVERS.forEach(function (dr, i) {
          if (dr[0] !== last) { html += '<tr><th colspan="2">' + dr[0] + '</th></tr>'; last = dr[0]; }
          html += '<tr><td>' + dr[1] + '</td><td><select data-d="' + i + '">' + dr[2].map(function (v, j) { return v == null ? '' : '<option value="' + j + '"' + (j === drv[i] ? ' selected' : '') + '>' + RATINGS[j] + ' (' + fx(v) + ')</option>'; }).join('') + '</select></td></tr>';
        });
        html += '</table></div></details>';
      }
      html += '<div id="out"></div>';
      el.innerHTML = html;
      el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { tab = b.getAttribute('data-t'); draw(); }; });
      el.querySelector('#kl').oninput = function (e) { kloc = +e.target.value; el.querySelector('#kv').textContent = kloc; e.target.nextElementSibling.textContent = kloc; calc(); };
      el.querySelector('#md').onchange = function (e) { mode = e.target.value; calc(); };
      el.querySelectorAll('[data-d]').forEach(function (s) { s.onchange = function () { drv[+s.getAttribute('data-d')] = +s.value; calc(); }; });
      calc();
    }
    function calc() {
      var c = CB[mode], out = '';
      var eaf = 1; DRIVERS.forEach(function (dr, i) { eaf *= dr[2][drv[i]]; });
      var E, formula;
      if (tab === 'basic') {
        E = c[0] * Math.pow(kloc, c[1]);
        formula = 'E = a<sub>b</sub> × KLOC<sup>b<sub>b</sub></sup> = ' + c[0] + ' × ' + kloc + '<sup>' + c[1] + '</sup> = <b>' + fx(E, 1) + '</b> osobo-mesiacov';
      } else {
        var ci = CI[mode];
        E = ci[0] * Math.pow(kloc, ci[1]) * eaf;
        formula = 'E = a<sub>i</sub> × KLOC<sup>b<sub>i</sub></sup> × EAF = ' + ci[0] + ' × ' + kloc + '<sup>' + ci[1] + '</sup> × ' + fx(eaf, 3) + ' = <b>' + fx(E, 1) + '</b> osobo-mesiacov';
      }
      var D = c[2] * Math.pow(E, c[3]), P = E / D;
      out += '<div class="formula">' + formula + '</div><div class="formula">D = c<sub>b</sub> × E<sup>d<sub>b</sub></sup> = ' + c[2] + ' × ' + fx(E, 1) + '<sup>' + c[3] + '</sup> = <b>' + fx(D, 1) + '</b> mesiacov &nbsp;→&nbsp; P = E / D = <b>' + fx(P, 1) + '</b> ľudí</div>';
      out += '<div class="kpis"><div class="kpi"><b>' + fx(E, 1) + '</b><span>úsilie [osobo-mesiace]</span></div><div class="kpi"><b>' + fx(D, 1) + '</b><span>trvanie [mesiace]</span></div><div class="kpi"><b>' + fx(P, 1) + '</b><span>priemerný počet ľudí</span></div>' + (tab !== 'basic' ? '<div class="kpi"><b>' + fx(eaf, 3) + '</b><span>EAF (súčin 15 faktorov)</span></div>' : '') + '</div>';
      if (tab === 'basic') {
        out += '<table><tr><th>Typ projektu</th><th class="n">a<sub>b</sub></th><th class="n">b<sub>b</sub></th><th class="n">c<sub>b</sub></th><th class="n">d<sub>b</sub></th><th class="n">E pri ' + kloc + ' KLOC</th></tr>' + Object.keys(CB).map(function (k) {
          var x = CB[k]; return '<tr class="' + (k === mode ? 'hl' : '') + '"><td>' + x[4] + '</td><td class="n">' + x[0] + '</td><td class="n">' + x[1] + '</td><td class="n">' + x[2] + '</td><td class="n">' + x[3] + '</td><td class="n">' + fx(x[0] * Math.pow(kloc, x[1]), 1) + '</td></tr>';
        }).join('') + '</table><div class="note">Všimni si, že exponent b &gt; 1: dvojnásobne veľký projekt stojí <b>viac než dvojnásobok</b> úsilia (diseconomy of scale). Embedded projekt je pri rovnakej veľkosti najdrahší.</div>';
      } else if (tab === 'inter') {
        out += '<div class="note">Zmeň napr. <b>ACAP</b> (schopnosti analytikov) z nominálnych na veľmi nízke – úsilie stúpne o 46 %. Typické EAF je medzi 0,9 a 1,4. Koeficienty a<sub>i</sub> sú iné ako v Basic: 3,2 / 3,0 / 2,8.</div>';
      } else {
        var tot = 0;
        out += '<h4 style="margin-top:14px">Rozdelenie úsilia podľa fáz (orientačne, organický projekt)</h4>';
        PHASES.forEach(function (p, i) {
          var pe = E * p[1] / 100; if (i > 0) tot += pe;
          out += '<div class="slider-row"><span>' + (i + 1) + '. ' + p[0] + (p[2] ? ' <small class="muted">(' + p[2] + ')</small>' : '') + '</span><div style="height:12px;border-radius:6px;background:var(--panel-2)"><div style="height:100%;width:' + p[1] * 2.2 + '%;background:var(--accent);border-radius:6px"></div></div><output>' + p[1] + ' %</output></div>';
        });
        out += '<div class="note">Detailed COCOMO berie všetko z Intermediate, ale <b>vplyv nákladových faktorov hodnotí zvlášť pre každú fázu</b> (napr. schopnosti analytikov ovplyvnia najmä požiadavky a návrh, menej kódovanie). Projekt sa navyše odhaduje po úrovniach <b>modul → podsystém → systém</b>.</div>';
      }
      el.querySelector('#out').innerHTML = out;
    }
    draw();
  };

  /* ---------------- COCOMO II ---------------- */
  W.cocomo2 = function (el) {
    var SF = [['PREC – precedentnosť (podobné projekty už robili)', [6.20, 4.96, 3.72, 2.48, 1.24, 0]], ['FLEX – flexibilita vývoja', [5.07, 4.05, 3.04, 2.03, 1.01, 0]], ['RESL – riešenie architektúry/rizík', [7.07, 5.65, 4.24, 2.83, 1.41, 0]], ['TEAM – súdržnosť tímu', [5.48, 4.38, 3.29, 2.19, 1.10, 0]], ['PMAT – zrelosť procesu (CMM úroveň)', [7.80, 6.24, 4.68, 3.12, 1.56, 0]]];
    var sel = SF.map(function () { return 2; }), size = 50, eaf = 1;
    var html = '<p class="small muted">Model Post-architecture: úsilie PM = A × Veľkosť<sup>E</sup> × ΠEM, kde exponent E = B + 0,01 × ΣSF (A = 2,94, B = 0,91). Faktory škály menia <b>exponent</b> – teda to, ako rýchlo rastie úsilie s veľkosťou.</p>' +
      '<div class="slider-row"><span>Veľkosť: <b id="sz">50</b> KSLOC</span><input type="range" id="szr" min="2" max="500" value="50"><output id="szo">50</output></div>' +
      '<div class="slider-row"><span>EAF (súčin násobiteľov úsilia)</span><input type="range" id="eafr" min="0.5" max="2" step="0.05" value="1"><output id="eafo">1,00</output></div><table>';
    SF.forEach(function (s, i) { html += '<tr><td>' + s[0] + '</td><td><select data-s="' + i + '">' + s[1].map(function (v, j) { return '<option value="' + j + '"' + (j === 2 ? ' selected' : '') + '>' + RATINGS[j] + ' (' + fx(v) + ')</option>'; }).join('') + '</select></td></tr>'; });
    html += '</table><div id="o2"></div>';
    el.innerHTML = html;
    el.querySelector('#szr').oninput = function (e) { size = +e.target.value; el.querySelector('#sz').textContent = size; el.querySelector('#szo').textContent = size; calc(); };
    el.querySelector('#eafr').oninput = function (e) { eaf = +e.target.value; el.querySelector('#eafo').textContent = fx(eaf); calc(); };
    el.querySelectorAll('[data-s]').forEach(function (s) { s.onchange = function () { sel[+s.getAttribute('data-s')] = +s.value; calc(); }; });
    function calc() {
      var sum = 0; SF.forEach(function (s, i) { sum += s[1][sel[i]]; });
      var E = 0.91 + 0.01 * sum, PM = 2.94 * Math.pow(size, E) * eaf, F = 0.28 + 0.2 * (E - 0.91), T = 3.67 * Math.pow(PM, F);
      el.querySelector('#o2').innerHTML = '<div class="formula">E = 0,91 + 0,01 × ' + fx(sum) + ' = <b>' + fx(E, 3) + '</b> &nbsp;|&nbsp; PM = 2,94 × ' + size + '<sup>' + fx(E, 3) + '</sup> × ' + fx(eaf) + ' = <b>' + fx(PM, 1) + '</b></div>' +
        '<div class="kpis"><div class="kpi"><b>' + fx(E, 3) + '</b><span>exponent E</span></div><div class="kpi"><b>' + fx(PM, 1) + '</b><span>úsilie [osobo-mesiace]</span></div><div class="kpi"><b>' + fx(T, 1) + '</b><span>trvanie [mesiace]</span></div><div class="kpi"><b>' + fx(PM / T, 1) + '</b><span>priemerne ľudí</span></div></div>' +
        '<div class="note">Skús nastaviť všetky faktory na „extra vysoké“ (skúsený, súdržný tím, zrelý proces) – exponent klesne až na 0,91 a projekt má dokonca <b>úspory z rozsahu</b>. Pri „veľmi nízkych“ hodnotách je exponent ≈ 1,23.</div>';
    }
    calc();
  };

  /* ---------------- Generický tok krokov ---------------- */
  W.flow = function (el, d) {
    var steps = d.steps, sel = -1, layout = d.layout || 'chain';
    function draw() {
      var html = '';
      if (layout === 'cycle') {
        var n = steps.length, cx = 230, cy = 150, R = 110, id = nid();
        html += '<svg viewBox="0 0 460 300" width="460" role="img">' + arrowDefs(id, 'var(--muted)');
        for (var i = 0; i < n; i++) {
          var a1 = -Math.PI / 2 + i * 2 * Math.PI / n + 0.32, a2 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n - 0.32;
          html += '<path d="M' + (cx + R * Math.cos(a1)) + ',' + (cy + R * Math.sin(a1)) + ' A' + R + ',' + R + ' 0 0 1 ' + (cx + R * Math.cos(a2)) + ',' + (cy + R * Math.sin(a2)) + '" fill="none" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#' + id + ')"/>';
        }
        steps.forEach(function (s, i) {
          var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), on = i === sel;
          var w = Math.max(84, s[0].length * 7.4 + 18);
          html += '<g data-i="' + i + '" style="cursor:pointer"><rect x="' + (x - w / 2) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="17" fill="' + (on ? ACC : 'var(--panel)') + '" stroke="' + ACC + '" stroke-width="2"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="600" style="fill:' + (on ? '#fff' : 'var(--text)') + '">' + esc(s[0]) + '</text></g>';
        });
        if (d.center) html += '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--muted)">' + esc(d.center) + '</text>';
        html += '</svg>';
      } else {
        html += '<div class="flow ' + (layout === 'vertical' ? 'vertical' : '') + '">';
        steps.forEach(function (s, i) {
          if (i) html += '<span class="arr">' + (layout === 'vertical' ? '↓' : '→') + '</span>';
          html += '<button class="st ' + (i === sel ? 'on' : '') + '" data-i="' + i + '">' + esc(s[0]) + (s[2] ? '<small>' + esc(s[2]) + '</small>' : '') + '</button>';
        });
        html += '</div>';
      }
      if (d.loop) html += '<div class="loopnote">↺ ' + d.loop + '</div>';
      html += '<div class="note">' + (sel < 0 ? (d.hint || 'Klikni na krok a zobrazí sa, čo sa v ňom robí.') : '<b>' + esc(steps[sel][0]) + ':</b> ' + steps[sel][1]) + '</div>';
      html += '<div class="row" style="margin-top:8px"><button class="btn sm" id="fprev">← predchádzajúci</button><button class="btn sm" id="fnext">ďalší krok →</button></div>';
      el.innerHTML = html;
      el.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { sel = +b.getAttribute('data-i'); draw(); }; });
      el.querySelector('#fnext').onclick = function () { sel = (sel + 1) % steps.length; draw(); };
      el.querySelector('#fprev').onclick = function () { sel = sel <= 0 ? steps.length - 1 : sel - 1; draw(); };
    }
    draw();
  };

  /* ---------------- V-model ---------------- */
  W.vmodel = function (el, d) {
    var L = [['Požiadavky zákazníka', 'Čo zákazník potrebuje – prípady použitia, biznis ciele.'], ['Systémová špecifikácia', 'Čo má systém robiť ako celok, vrátane nefunkčných požiadaviek.'], ['Architektonický návrh', 'Rozdelenie na podsystémy/moduly a ich rozhrania.'], ['Detailný návrh modulov', 'Vnútro modulov – algoritmy, dátové štruktúry.']];
    var R = [['Akceptačné testovanie', 'Zákazník overí, či systém spĺňa jeho potreby (validácia, „black box“, reálne dáta).'], ['Systémové testovanie', 'Celý systém v jeho prostredí, bez mockov a stubov; aj nefunkčné vlastnosti.'], ['Integračné testovanie', 'Spolupráca modulov a ich rozhrania.'], ['Testovanie modulov (unit)', 'Každý modul zvlášť, ostatné moduly sa nahrádzajú mockmi.']];
    var sel = d.sel != null ? d.sel : -1;
    function draw() {
      var s = '<svg viewBox="0 0 760 330" width="760" role="img" aria-label="V-model">';
      var BW = 172;
      var pos = function (side, i) { return side === 'L' ? [10 + i * 50, 20 + i * 66] : [750 - BW - i * 50, 20 + i * 66]; };
      for (var i = 0; i < 4; i++) {
        var pl = pos('L', i), pr = pos('R', i), on = i === sel;
        s += '<line x1="' + (pl[0] + BW) + '" y1="' + (pl[1] + 22) + '" x2="' + pr[0] + '" y2="' + (pr[1] + 22) + '" stroke="' + (on ? ACC : 'var(--line)') + '" stroke-width="' + (on ? 2.5 : 1.3) + '" stroke-dasharray="6 5"/>';
        if (on) s += '<text x="380" y="' + (pl[1] + 16) + '" text-anchor="middle" font-size="12" font-weight="600" style="fill:var(--accent)">overuje</text>';
        [['L', L, pl], ['R', R, pr]].forEach(function (x) {
          s += '<g data-i="' + i + '" style="cursor:pointer"><rect x="' + x[2][0] + '" y="' + x[2][1] + '" width="' + BW + '" height="44" rx="9" fill="' + (on ? ACC : 'var(--panel)') + '" stroke="' + ACC + '" stroke-width="1.8"/><text x="' + (x[2][0] + BW / 2) + '" y="' + (x[2][1] + 27) + '" text-anchor="middle" font-size="13" font-weight="600" style="fill:' + (on ? '#fff' : 'var(--text)') + '">' + x[1][i][0] + '</text></g>';
        });
      }
      s += '<rect x="305" y="282" width="150" height="40" rx="9" fill="var(--panel-2)" stroke="var(--muted)"/><text x="380" y="307" text-anchor="middle" font-size="13" font-weight="700">Implementácia</text>';
      s += '<text x="18" y="318" font-size="12" style="fill:var(--muted)">← dekompozícia (špecifikácia)</text><text x="742" y="318" text-anchor="end" font-size="12" style="fill:var(--muted)">integrácia (testovanie) →</text></svg>';
      var note = sel < 0 ? 'Klikni na ľubovoľnú úroveň. Každej fáze na ľavej strane zodpovedá testovacia fáza na pravej strane – a testy sa <b>plánujú už počas špecifikácie</b>.' :
        '<b>' + L[sel][0] + '</b> – ' + L[sel][1] + '<br><b>↔ ' + R[sel][0] + '</b> – ' + R[sel][1];
      el.innerHTML = s + '<div class="note">' + note + '</div>';
      el.querySelectorAll('[data-i]').forEach(function (g) { g.onclick = function () { sel = +g.getAttribute('data-i'); draw(); }; });
    }
    draw();
  };

  /* ---------------- Špirála ---------------- */
  W.spiral = function (el) {
    var Qd = [['1. Ciele, alternatívy, obmedzenia', 'Urči ciele tohto kola (funkcie, výkon…), možné alternatívy riešenia a obmedzenia (cena, čas, technológia).'], ['2. Analýza rizík', 'Vyhodnoť alternatívy, identifikuj riziká a rieš ich – typicky <b>prototypom</b>, simuláciou, benchmarkom. Toto je srdce špirály.'], ['3. Vývoj a overenie', 'Vytvor a over produkt ďalšej úrovne: koncept → požiadavky → návrh → kód a testy (v poslednom kole to vyzerá ako malý vodopád).'], ['4. Plánovanie ďalšieho kola', 'Revízia so zákazníkom/stakeholdermi, rozhodnutie či pokračovať a plán ďalšej iterácie.']];
    var rounds = ['Koncept prevádzky', 'Požiadavky na softvér', 'Návrh produktu', 'Detailný návrh, kód, testy, nasadenie'];
    var sel = 1, r = 0;
    function draw() {
      var cx = 230, cy = 170, s = '<svg viewBox="0 0 460 340" width="460" role="img" aria-label="Špirálový model">';
      var fills = ['rgba(79,70,229,.10)', 'rgba(220,38,38,.10)', 'rgba(22,163,74,.10)', 'rgba(217,119,6,.10)'];
      // kvadranty: 1 vľavo hore, 2 vpravo hore, 3 vpravo dole, 4 vľavo dole
      var boxes = [[10, 10], [235, 10], [235, 175], [10, 175]];
      boxes.forEach(function (b, i) {
        s += '<g data-q="' + i + '" style="cursor:pointer"><rect x="' + b[0] + '" y="' + b[1] + '" width="215" height="155" rx="10" fill="' + (i === sel ? 'rgba(79,70,229,.22)' : fills[i]) + '" stroke="' + (i === sel ? ACC : 'transparent') + '" stroke-width="2"/>' +
          '<text x="' + (b[0] + (i % 3 === 0 ? 10 : 205)) + '" y="' + (b[1] + (i < 2 ? 22 : 145)) + '" text-anchor="' + (i % 3 === 0 ? 'start' : 'end') + '" font-size="12.5" font-weight="700">' + Qd[i][0] + '</text></g>';
      });
      var path = '', a, rad;
      for (var t = 0; t <= 4 * 2 * Math.PI * ((r + 1) / 4); t += 0.05) {
        rad = 12 + t * 4.6; a = Math.PI - t;
        path += (path ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy - rad * Math.sin(a)).toFixed(1);
      }
      s += '<path d="' + path + '" fill="none" stroke="' + ACC + '" stroke-width="2.4" stroke-linecap="round"/>';
      s += '<line x1="' + cx + '" y1="10" x2="' + cx + '" y2="330" stroke="var(--muted)" stroke-dasharray="3 4"/><line x1="10" y1="' + cy + '" x2="450" y2="' + cy + '" stroke="var(--muted)" stroke-dasharray="3 4"/>';
      s += '</svg>';
      el.innerHTML = s + '<div class="note"><b>' + Qd[sel][0] + '</b> – ' + Qd[sel][1] + '</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn sm" id="rnd">Ďalšie kolo špirály ↻</button><span class="small">Kolo ' + (r + 1) + ': výstup <b>' + rounds[r] + '</b>. Polomer = kumulatívne náklady, uhol = postup.</span></div>';
      el.querySelectorAll('[data-q]').forEach(function (g) { g.onclick = function () { sel = +g.getAttribute('data-q'); draw(); }; });
      el.querySelector('#rnd').onclick = function () { r = (r + 1) % 4; draw(); };
    }
    draw();
  };

  /* ---------------- Unified Process ---------------- */
  W.up = function (el) {
    var P = [['Inception', 'Začatie', 'Vízia, biznis prípad, hlavné prípady použitia, hrubý odhad a riziká. Míľnik: <b>Lifecycle Objectives</b> – oplatí sa projekt robiť?'], ['Elaboration', 'Rozpracovanie', 'Väčšina požiadaviek, <b>overená spustiteľná architektúra</b>, riešenie najväčších rizík, plán. Míľnik: <b>Lifecycle Architecture</b>.'], ['Construction', 'Konštrukcia', 'Iteratívna implementácia zvyšných funkcií, testovanie, beta verzie. Míľnik: <b>Initial Operational Capability</b>.'], ['Transition', 'Odovzdanie', 'Nasadenie u používateľov, beta testy, školenia, opravy. Míľnik: <b>Product Release</b>.']];
    var D = [['Biznis modelovanie', [3, 2, 1, 0]], ['Požiadavky', [3, 4, 1, 0]], ['Analýza a návrh', [1, 4, 2, 0]], ['Implementácia', [0, 2, 4, 1]], ['Testovanie', [0, 1, 3, 2]], ['Nasadenie', [0, 0, 1, 4]], ['Konfigurácia a zmeny', [1, 1, 2, 2]], ['Projektový manažment', [2, 2, 2, 2]], ['Prostredie', [2, 2, 1, 1]]];
    var sel = 1;
    function draw() {
      var html = '<div style="overflow-x:auto"><table><tr><th>Disciplína \\ Fáza</th>' + P.map(function (p, i) { return '<th style="cursor:pointer;' + (i === sel ? 'color:var(--accent)' : '') + '" data-p="' + i + '">' + p[0] + '<br><span class="muted" style="font-weight:400">' + p[1] + '</span></th>'; }).join('') + '</tr>';
      D.forEach(function (d) {
        html += '<tr><td>' + d[0] + '</td>' + d[1].map(function (v, i) { return '<td data-p="' + i + '" style="cursor:pointer"><div style="height:16px;border-radius:5px;background:var(--accent);opacity:' + (v === 0 ? 0.06 : 0.18 + v * 0.2) + ';outline:' + (i === sel ? '2px solid var(--accent)' : 'none') + '"></div></td>'; }).join('') + '</tr>';
      });
      html += '</table></div><div class="note"><b>' + P[sel][0] + ' (' + P[sel][1] + '):</b> ' + P[sel][2] + '</div><p class="small muted" style="margin-top:8px">Tabuľka je zjednodušený „hump chart“: sýtosť = koľko práce danej disciplíny pripadá na fázu. Každá fáza sa skladá z jednej alebo viacerých <b>iterácií</b>, v ktorých prebehnú všetky disciplíny.</p>';
      el.innerHTML = html;
      el.querySelectorAll('[data-p]').forEach(function (c) { c.onclick = function () { sel = +c.getAttribute('data-p'); draw(); }; });
    }
    draw();
  };

  /* ---------------- Úrovne (CMMI, TMM, CIM…) ---------------- */
  W.levels = function (el, d) {
    var lv = d.levels, sel = d.sel != null ? d.sel : 0;
    function draw() {
      var n = lv.length;
      var html = '<div class="levels ' + (d.down ? 'down' : '') + '">' + lv.map(function (l, i) {
        var hgt = d.down ? (40 + i * (170 / Math.max(1, n - 1))) : (55 + i * (170 / Math.max(1, n - 1)));
        return '<button data-i="' + i + '" class="' + (i === sel ? 'on' : '') + '" style="height:' + hgt + 'px"><b>' + l.k + '</b>' + esc(l.name) + '</button>';
      }).join('') + '</div>';
      var l = lv[sel];
      html += '<div class="note"><b>' + l.k + ' – ' + esc(l.name) + ':</b> ' + l.d + (l.items ? '<div class="chips">' + l.items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') + '</div>';
      html += '<div class="row" style="margin-top:8px"><button class="btn sm" id="lp">← nižšie</button><button class="btn sm" id="ln">vyššie →</button></div>';
      el.innerHTML = html;
      el.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { sel = +b.getAttribute('data-i'); draw(); }; });
      el.querySelector('#lp').onclick = function () { sel = Math.max(0, sel - 1); draw(); };
      el.querySelector('#ln').onclick = function () { sel = Math.min(n - 1, sel + 1); draw(); };
    }
    draw();
  };

  /* ---------------- Triedenie (klasifikačná hra) ---------------- */
  W.sorter = function (el, d) {
    var items, i, ok, log;
    function start() { items = shuffle(d.items); i = 0; ok = 0; log = []; draw(); }
    function draw() {
      var html = '<p class="small muted">' + (d.prompt || 'Kam patrí tvrdenie? Klikni na správnu kategóriu.') + '</p>';
      if (i < items.length) {
        html += '<div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="badge">' + (i + 1) + ' / ' + items.length + '</span><span class="badge">správne: ' + ok + '</span></div>';
        html += '<div class="sorter-item">' + items[i][0] + '</div><div class="sorter-cats">' + d.cats.map(function (c, j) { return '<button class="btn" data-c="' + j + '">' + esc(c) + '</button>'; }).join('') + '</div>';
      } else {
        html += '<div class="kpis"><div class="kpi ' + (ok === items.length ? 'good' : '') + '"><b>' + ok + ' / ' + items.length + '</b><span>správne zaradených</span></div></div><button class="btn primary sm" id="again">Skúsiť znova</button>';
      }
      html += '<div class="sorter-log">' + log.slice().reverse().map(function (x) { return '<div class="' + (x[1] ? 'r' : 'w') + '">' + (x[1] ? '✓ ' : '✗ ') + x[0] + ' → <b>' + esc(d.cats[x[2]]) + '</b>' + (x[3] ? ' <span class="muted">– ' + x[3] + '</span>' : '') + '</div>'; }).join('') + '</div>';
      el.innerHTML = html;
      el.querySelectorAll('[data-c]').forEach(function (b) {
        b.onclick = function () {
          var it = items[i], c = +b.getAttribute('data-c'), good = c === it[1];
          if (good) ok++;
          log.push([it[0], good, it[1], it[2]]); i++; draw();
        };
      });
      var ag = el.querySelector('#again'); if (ag) ag.onclick = start;
    }
    start();
  };

  /* ---------------- Vnorené kruhy (povedomie, ITIL V3) ---------------- */
  function sector(cx, cy, r1, r2, a1, a2) {
    var p = function (r, a) { return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); };
    var large = a2 - a1 > Math.PI ? 1 : 0;
    return 'M' + p(r2, a1) + ' A' + r2 + ',' + r2 + ' 0 ' + large + ' 1 ' + p(r2, a2) + ' L' + p(r1, a2) + ' A' + r1 + ',' + r1 + ' 0 ' + large + ' 0 ' + p(r1, a1) + ' Z';
  }
  W.rings = function (el, d) {
    var rings = d.rings, sel = d.sel || '0';
    function draw() {
      var cx = 170, cy = 170, n = rings.length, step = 150 / n;
      var s = '<svg viewBox="0 0 340 340" width="340" role="img">';
      for (var i = n - 1; i >= 0; i--) {
        var r2 = step * (i + 1) + 10, r1 = i === 0 ? 0 : step * i + 10, ring = rings[i];
        if (ring.seg) {
          var k = ring.seg.length;
          ring.seg.forEach(function (sg, j) {
            var a1 = -Math.PI / 2 + j * 2 * Math.PI / k + 0.03, a2 = -Math.PI / 2 + (j + 1) * 2 * Math.PI / k - 0.03, key = i + '.' + j, on = sel === key;
            var am = (a1 + a2) / 2, rm = (r1 + r2) / 2;
            s += '<g data-k="' + key + '" style="cursor:pointer"><path d="' + sector(cx, cy, r1 + 1, r2 - 1, a1, a2) + '" fill="' + (on ? ACC : 'var(--panel-2)') + '" stroke="' + ACC + '" stroke-width="1.5"/>' +
              '<text x="' + (cx + rm * Math.cos(am)) + '" y="' + (cy + rm * Math.sin(am) + 4) + '" text-anchor="middle" font-size="12" font-weight="600" style="fill:' + (on ? '#fff' : 'var(--text)') + '">' + esc(sg.t) + '</text></g>';
          });
        } else {
          var on = sel === String(i);
          s += '<g data-k="' + i + '" style="cursor:pointer"><circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="' + (on ? ACC : (i % 2 ? 'var(--panel)' : 'var(--panel-2)')) + '" stroke="' + ACC + '" stroke-width="1.5"/>' +
            '<text x="' + cx + '" y="' + (i === 0 ? cy + 4 : cy - r2 + step / 2 + 6) + '" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:' + (on ? '#fff' : 'var(--text)') + '">' + esc(ring.t) + '</text></g>';
        }
      }
      s += '</svg>';
      var info;
      if (sel.indexOf('.') > 0) { var p = sel.split('.'); info = rings[+p[0]].seg[+p[1]]; } else info = rings[+sel];
      el.innerHTML = '<div class="split" style="align-items:center"><div>' + s + '</div><div class="note"><b>' + esc(info.t) + '</b>' + (info.s ? '<br><i>' + info.s + '</i>' : '') + '<p style="margin:8px 0 0">' + info.d + '</p></div></div>';
      el.querySelectorAll('[data-k]').forEach(function (g) { g.onclick = function (e) { e.stopPropagation(); sel = g.getAttribute('data-k'); draw(); }; });
    }
    draw();
  };

  /* ---------------- Radar (hodnotenie tímu) ---------------- */
  W.radar = function (el) {
    var C = ['Odborný rast', 'Povedomie o tíme', 'Tímová spolupráca', 'Komunikácia', 'Dodržiavanie termínov', 'Kvalita výstupov'];
    var me = [4, 2, 3, 3, 4, 3], team = [3, 4, 4, 3, 2, 4];
    function draw() {
      var cx = 170, cy = 165, R = 120, n = C.length;
      var pt = function (i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * v / 5 * Math.cos(a), cy + R * v / 5 * Math.sin(a)]; };
      var s = '<svg viewBox="0 0 340 330" width="340" role="img" aria-label="Radarový graf">';
      for (var g = 1; g <= 5; g++) s += '<polygon points="' + C.map(function (_, i) { return pt(i, g).join(','); }).join(' ') + '" fill="none" stroke="var(--line)"/>';
      C.forEach(function (c, i) { var p = pt(i, 5), q = pt(i, 6.1); s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="var(--line)"/><text x="' + q[0] + '" y="' + (q[1] + 4) + '" text-anchor="middle" font-size="11.5">' + c + '</text>'; });
      s += '<polygon points="' + team.map(function (v, i) { return pt(i, v).join(','); }).join(' ') + '" fill="rgba(22,163,74,.18)" stroke="#16a34a" stroke-width="2"/>';
      s += '<polygon points="' + me.map(function (v, i) { return pt(i, v).join(','); }).join(' ') + '" fill="rgba(79,70,229,.2)" stroke="' + ACC + '" stroke-width="2"/></svg>';
      var rows = C.map(function (c, i) {
        return '<div class="slider-row"><span>' + c + '</span><div class="row" style="gap:6px;flex-wrap:nowrap"><input type="range" min="0" max="5" value="' + me[i] + '" data-m="' + i + '" title="jednotlivec"><input type="range" min="0" max="5" value="' + team[i] + '" data-t="' + i + '" title="tím" style="accent-color:#16a34a"></div><output>' + me[i] + '/' + team[i] + '</output></div>';
      }).join('');
      el.innerHTML = '<div class="split" style="align-items:center"><div>' + s + '<p class="small" style="text-align:center"><span style="color:var(--accent);font-weight:700">■ jednotlivec</span> &nbsp; <span style="color:#16a34a;font-weight:700">■ priemer tímu</span></p></div><div>' + rows + '</div></div>' +
        '<div class="note">Radarový (pavučinový) graf ukáže na prvý pohľad <b>silné a slabé stránky</b>. Tu je jednotlivec odborne silný, ale slabší v povedomí o tíme – na retrospektíve by si mohol stanoviť cieľ viac sledovať, čo robia a potrebujú ostatní.</div>';
      el.querySelectorAll('[data-m]').forEach(function (r) { r.oninput = function () { me[+r.getAttribute('data-m')] = +r.value; draw(); }; });
      el.querySelectorAll('[data-t]').forEach(function (r) { r.oninput = function () { team[+r.getAttribute('data-t')] = +r.value; draw(); }; });
    }
    draw();
  };

  /* ---------------- Mapa manažmentu (fáza × aspekt) ---------------- */
  var MM = {
    cols: ['Špecifikácia a skorý návrh', 'Návrh a implementácia', 'Testovanie'],
    rows: [
      ['Činnosti', [['analýza domény, RE, špecifikácia, FPA → odhad, začiatok návrhu', 'manazment-specifikacie'], ['systémový a modulový návrh, kódovanie, integrácia', 'manazment-navrhu'], ['test modulov, integračný, systémový, akceptačný', 'manazment-testovania']]],
      ['Kvalita (QA)', [['validácia požiadaviek, review, inšpekcie, korekcie', 'qa-specifikacia'], ['verifikácia, review, inšpekcie, simulácia', 'qa-navrh'], ['kvalita modulu → rozhraní → konfigurácie → biznis hodnota', 'qa-testovanie']]],
      ['Dokumentácia', [['CRC, formálne metódy, text, tabuľky, UML, user stories', 'dokumentacia-poziadaviek'], ['+ diagram tried, nasadenia, zdrojový kód', 'dokumentacia-navrhu'], ['testovacie reporty podľa šablón, test evaluation report', 'dokumentacia-testov']]],
      ['Zmeny a evolúcia', [['korekcie, evolúcia podľa sebahodnotenia a spätnej väzby', 'zmeny-evolucia'], ['+ verzionovanie, release engineering', 'zmeny-evolucia'], ['retest, regresný test, back-to-back testy', 'regresny-test']]],
      ['Ľudia', [['tím + zákazník, soft skills, RE roly', 'vyvojovy-tim'], ['platený tím, zákazník „zadarmo“, hard skills, kóder', 'zakaznik'], ['reportér, detektív, diagnostik, tester…', 'vyvojovy-tim']]],
      ['SW/HW zdroje', [['administrácia, vývoj, úložisko, servis', 'manazment-hw'], ['+ správa verzií, databázy', 'manazment-hw'], ['vývoj a beh testov, úložisko', 'manazment-hw']]],
      ['Peniaze', [['platy, čas zákazníka, SW/HW, vedľajšie náklady', 'manazment-financii'], ['to isté počas vývoja', 'manazment-financii'], ['to isté počas testovania', 'manazment-financii']]]
    ]
  };
  W.mgmt = function (el, d, q) {
    var html = '<p class="small muted">Prednášky 7 a 8 opakujú tú istú schému: v <b>každej fáze</b> manažér rieši činnosti, kvalitu, dokumentáciu, zmeny a tri druhy zdrojov – ľudí, SW/HW a peniaze. Zvýraznené je to, kam patrí táto otázka.</p><div class="mm"><table><tr><th></th>' + MM.cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>';
    MM.rows.forEach(function (r, ri) {
      html += '<tr><th>' + r[0] + '</th>' + r[1].map(function (c, ci) {
        var on = (d.hl || []).some(function (x) { return x[0] === ri && x[1] === ci; });
        return '<td style="' + (on ? 'background:var(--accent-2);outline:2px solid var(--accent)' : '') + '">' + c[0] + (window.MSP && window.MSP.byId[c[1]] && c[1] !== q.id ? '<br><a href="#/q/' + c[1] + '">→ otázka</a>' : '') + '</td>';
      }).join('') + '</tr>';
    });
    el.innerHTML = html + '</table></div>';
  };

  /* ---------------- AMEISE-lite ---------------- */
  W.ameise = function (el) {
    var opt = { rs: true, rd: false, rc: false, mt: true, st: true }, n = 4;
    var ACT = { rs: ['Review špecifikácie', 15], rd: ['Review návrhu', 20], rc: ['Review kódu', 30], mt: ['Test modulov', 40], st: ['Systémový test', 40] };
    var KLOC = 9.8, BUDGET = 225000, DEAD = 190, RATE = 220;
    function sim() {
      var act = 0, fix = 0, found = {};
      Object.keys(opt).forEach(function (k) { if (opt[k]) act += ACT[k][1]; });
      var s = 6, fs;
      if (opt.rs) { fs = s * 0.6; s -= fs; fix += fs * KLOC * 0.1; found.rs = fs; }
      var dd = s * 1.5 + 8;
      if (opt.rd) { fs = dd * 0.6; dd -= fs; fix += fs * KLOC * 0.2; found.rd = fs; }
      var c = dd * 1.3 + 18;
      if (opt.rc) { fs = c * 0.6; c -= fs; fix += fs * KLOC * 0.4; found.rc = fs; }
      if (opt.mt) { fs = c * 0.5; c -= fs; fix += fs * KLOC * 0.8; found.mt = fs; }
      if (opt.st) { fs = c * 0.4; c -= fs; fix += fs * KLOC * 1.6; found.st = fs; }
      var eff = (500 + act + fix) * (1 + 0.05 * (n - 1));
      return { err: c, eff: eff, cost: eff * RATE, dur: eff / n, fix: fix, act: act, found: found };
    }
    function draw() {
      var r = sim();
      var okE = r.err <= 12, okC = r.cost <= BUDGET, okD = r.dur <= DEAD;
      var verdict = okE && okC && okD ? '✓ Zákazník produkt <b>prijal</b> – v termíne, v rozpočte a s požadovanou kvalitou.' :
        !okE ? '✗ Zákazník produkt <b>odmietol</b> – akceptačný test našiel priveľa chýb (' + fx(r.err, 1) + ' / KLOC, limit 12).' :
          '⚠ Kvalita je v poriadku, ale ' + (!okC ? 'si prekročil rozpočet' : '') + (!okC && !okD ? ' a ' : '') + (!okD ? 'si nestihol termín' : '') + '.';
      var html = '<p class="small muted">Zjednodušená hračka inšpirovaná AMEISE (nie skutočný model). Zadanie ako v cvičení: systém ~200 AFP ≈ 9 800 LOC, rozpočet 225 000 €, termín ~9 mesiacov (≈ 190 pracovných dní), max. 12 chýb na 1 000 riadkov kódu.</p>';
      html += '<div class="slider-row"><span>Veľkosť tímu: <b>' + n + '</b> vývojárov</span><input type="range" id="am-n" min="2" max="7" value="' + n + '"><output>' + n + '</output></div>';
      Object.keys(ACT).forEach(function (k) {
        html += '<label class="toggle-row"><input type="checkbox" data-o="' + k + '"' + (opt[k] ? ' checked' : '') + '>' + ACT[k][0] + '<small>+' + ACT[k][1] + ' osobo-dní' + (r.found[k] ? ', nájde ' + fx(r.found[k] * KLOC, 0) + ' chýb' : '') + '</small></label>';
      });
      html += '<div class="kpis"><div class="kpi ' + (okE ? 'good' : 'badk') + '"><b>' + fx(r.err, 1) + '</b><span>chýb / KLOC (limit 12)</span></div>' +
        '<div class="kpi ' + (okC ? 'good' : 'badk') + '"><b>' + f0(r.cost / 1000) + ' k€</b><span>náklady (rozpočet 225 k€)</span></div>' +
        '<div class="kpi ' + (okD ? 'good' : 'badk') + '"><b>' + f0(r.dur) + ' dní</b><span>trvanie (termín 190)</span></div>' +
        '<div class="kpi"><b>' + f0(r.fix) + '</b><span>osobo-dní na opravy chýb</span></div></div>';
      html += '<div class="note">' + verdict + '<br><span class="small muted">Chyby sa šíria: chyba v špecifikácii spôsobí viac chýb v návrhu a kóde. Oprava chyby nájdenej v review stojí zlomok toho, čo oprava rovnakej chyby nájdenej až pri systémovom teste. Väčší tím skráti čas, ale pridá réžiu komunikácie.</span></div>';
      el.innerHTML = html;
      el.querySelector('#am-n').oninput = function (e) { n = +e.target.value; draw(); };
      el.querySelectorAll('[data-o]').forEach(function (c) { c.onchange = function () { opt[c.getAttribute('data-o')] = c.checked; draw(); }; });
    }
    draw();
  };

  /* ---------------- Metrika ako funkcia ---------------- */
  W.metricfn = function (el) {
    var cands = [
      ['Počet riadkov kódu (LOC)', [true, true, true], 'Definovaná pre každý program, nikdy záporná a LOC zjednotenia dvoch súborov (ak majú spoločné riadky, počítajú sa raz) ≤ súčet.'],
      ['Teplota servera v °C', [true, false, true], 'Môže byť záporná → porušuje m(x) ≥ 0. Navyše to nie je vlastnosť softvéru.'],
      ['Počet tried / CC modulu', [true, true, true], 'Spĺňa všetky tri podmienky. CC je dokonca aditívna (rovnosť).'],
      ['„Krása kódu“ podľa nálady hodnotiteľa', [false, true, false], 'Nie je jednoznačne definovaná pre každé x – rôzni ľudia dajú rôzne čísla, takže to nie je funkcia (zobrazenie).']
    ];
    var props = ['m(x) je definované pre každé x', 'm(x) ≥ 0', 'm(x₁ ∪ x₂) ≤ m(x₁) + m(x₂)'];
    var sel = 0;
    function draw() {
      var c = cands[sel];
      el.innerHTML = '<div class="formula">m : X → R⁺ &nbsp; (empirický objekt → nezáporné racionálne číslo)</div><div class="wtabs">' + cands.map(function (x, i) { return '<button data-i="' + i + '" class="' + (i === sel ? 'on' : '') + '">' + x[0] + '</button>'; }).join('') + '</div>' +
        '<table>' + props.map(function (p, i) { return '<tr><td>' + p + '</td><td style="font-weight:700;color:' + (c[1][i] ? 'var(--ok)' : 'var(--bad)') + '">' + (c[1][i] ? '✓ spĺňa' : '✗ nespĺňa') + '</td></tr>'; }).join('') + '</table><div class="note">' + c[2] + '</div>';
      el.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { sel = +b.getAttribute('data-i'); draw(); }; });
    }
    draw();
  };

  window.WIDGETS = W;
})();
