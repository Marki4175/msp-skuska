// Kreslenie náčrtov k otázkam. Dáta sú v js/nacrty.js (window.NACRTY).
// Náčrt = pole častí, každá časť má typ "t" a voliteľný popis "cap".
(function () {
  'use strict';
  var uid = 0;

  function box(t, n, col, cls) {
    return '<div class="sk-box' + (cls ? ' ' + cls : '') + '"' + (col ? ' style="--c:' + col + '"' : '') + '>' +
      (t ? '<b>' + t + '</b>' : '') + (n ? '<span>' + n + '</span>' : '') + '</div>';
  }
  function marker(id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" class="sk-mk"/></marker></defs>';
  }
  var R = {};

  // reťaz krokov so šípkami
  R.flow = function (s) {
    var h = '<div class="sk-flow' + (s.dir === 'v' ? ' v' : '') + '">';
    s.items.forEach(function (it, i) {
      if (i) h += '<div class="sk-arr">' + ((s.arrows && s.arrows[i - 1]) || '→') + '</div>';
      h += box(it[0], it[1], it[2]);
    });
    h += '</div>';
    if (s.loop) h += '<div class="sk-loop">↺ ' + s.loop + '</div>';
    return h;
  };

  // kruh (cyklus so šípkami) alebo hviezda (stred + lúče)
  function circ(s, hub) {
    var n = s.items.length, cx = 200, cy = 150, rx = s.rx || 142, ry = s.ry || 104;
    var id = 'skm' + (++uid);
    var P = s.items.map(function (_, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), a: a };
    });
    var svg = '<svg class="sk-bg" viewBox="0 0 400 300" aria-hidden="true">' + marker(id);
    if (hub) {
      P.forEach(function (p) {
        svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" class="sk-ln"/>';
      });
    } else {
      var step = 2 * Math.PI / n, gap = step * (n <= 3 ? 0.27 : 0.3);
      P.forEach(function (p) {
        var a0 = p.a + gap, a1 = p.a + step - gap, d = '';
        for (var k = 0; k <= 18; k++) {
          var a = a0 + (a1 - a0) * k / 18;
          d += (k ? ' L' : 'M') + (cx + rx * Math.cos(a)).toFixed(1) + ' ' + (cy + ry * Math.sin(a)).toFixed(1);
        }
        svg += '<path d="' + d + '" class="sk-ln" marker-end="url(#' + id + ')"/>';
      });
    }
    svg += '</svg>';
    var h = '<div class="sk-circ' + (hub ? ' hub' : '') + '">' + svg;
    if (s.center) h += '<div class="sk-node sk-center" style="left:50%;top:50%">' + box(s.center, s.centerNote, null, 'c') + '</div>';
    P.forEach(function (p, i) {
      var it = s.items[i];
      h += '<div class="sk-node" style="left:' + (p.x / 4).toFixed(2) + '%;top:' + (p.y / 3).toFixed(2) + '%">' + box(it[0], it[1], it[2]) + '</div>';
    });
    return h + '</div>';
  }
  R.cycle = function (s) { return circ(s, false); };
  R.hub = function (s) { return circ(s, true); };

  // strom: koreň → deti (s lístkami)
  R.tree = function (s) {
    var h = '<div class="sk-tree"><div class="sk-root">' + box(s.root, s.rootNote, null, 'c') + '</div><ul>';
    s.kids.forEach(function (k) {
      h += '<li>' + box(k[0], k[2], k[3]);
      if (k[1] && k[1].length) h += '<div class="sk-leaves">' + k[1].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>';
      h += '</li>';
    });
    return h + '</ul></div>';
  };

  // schody (úrovne zrelosti); down = schody nadol
  R.steps = function (s) {
    var n = s.items.length;
    var h = '<div class="sk-steps' + (s.down ? ' down' : '') + '">';
    s.items.forEach(function (it, i) {
      h += '<div class="sk-step" style="--i:' + i + ';--j:' + (n - 1 - i) + '">' + box(it[0], it[1], it[2]) + '</div>';
    });
    return h + '</div>';
  };

  // vodopád – kaskáda
  R.cascade = function (s) {
    var h = '<div class="sk-cascade">';
    s.items.forEach(function (it, i) {
      h += '<div class="sk-crow" style="--i:' + i + '">' + box(it[0], it[1], it[2]) +
        (i < s.items.length - 1 ? '<i class="sk-cdown">↘</i>' + (s.back ? '<i class="sk-cback">↩</i>' : '') : '') + '</div>';
    });
    return h + '</div>';
  };

  // vnorené kruhy (zvonka dnu)
  R.rings = function (s) {
    var inner = '';
    for (var i = s.items.length - 1; i >= 0; i--) {
      var it = s.items[i];
      inner = '<div class="sk-ring" style="--d:' + i + '"><div class="sk-rl"><b>' + it[0] + '</b>' + (it[1] ? '<span>' + it[1] + '</span>' : '') + '</div>' + inner + '</div>';
    }
    return '<div class="sk-rings">' + inner + '</div>';
  };

  // dva stĺpce oproti sebe
  function col(c) {
    return '<div class="sk-col"' + (c[2] ? ' style="--c:' + c[2] + '"' : '') + '><div class="sk-colh">' + c[0] + '</div>' +
      (c[1] && c[1].length ? '<ul>' + c[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '</div>';
  }
  R.vs = function (s) { return '<div class="sk-vs">' + col(s.a) + '<div class="sk-mid">' + (s.mid || 'vs') + '</div>' + col(s.b) + '</div>'; };

  // kartičky vedľa seba
  R.cards = function (s) {
    return (s.title ? '<div class="sk-sub">' + s.title + '</div>' : '') +
      '<div class="sk-cards">' + s.items.map(function (it) { return box(it[0], it[1], it[2]); }).join('') + '</div>';
  };

  // vzorec + legenda
  R.formula = function (s) {
    var f = [].concat(s.f);
    return '<div class="sk-formula">' + f.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>' +
      (s.parts ? '<div class="sk-legend">' + s.parts.map(function (p) { return '<span><b>' + p[0] + '</b> ' + p[1] + '</span>'; }).join('') + '</div>' : '');
  };

  R.code = function (s) { return '<pre class="sk-code">' + s.code + '</pre>'; };

  // farebná stupnica
  R.scale = function (s) {
    return '<div class="sk-scale">' + s.items.map(function (it) {
      return '<div style="--c:' + it[2] + ';flex:' + (it[3] || 1) + '"><b>' + it[0] + '</b><span>' + it[1] + '</span></div>';
    }).join('') + '</div>';
  };

  // tabuľka / heat mapa (čísla 0–3 pri heat:true)
  R.table = function (s) {
    var h = '<div class="sk-tablewrap"><table class="sk-table' + (s.heat ? ' heat' : '') + '">';
    if (s.head) h += '<tr>' + s.head.map(function (x, i) { return '<th' + (s.hi === i ? ' class="hi"' : '') + '>' + x + '</th>'; }).join('') + '</tr>';
    s.rows.forEach(function (r) {
      h += '<tr>' + r.map(function (x, i) {
        var cls = s.hi === i ? 'hi' : '';
        if (s.heat && typeof x === 'number') return '<td class="hc ' + cls + '" style="--v:' + x + '"><i></i></td>';
        return (i === 0 ? '<th' : '<td') + (cls ? ' class="' + cls + '"' : '') + '>' + x + (i === 0 ? '</th>' : '</td>');
      }).join('') + '</tr>';
    });
    return h + '</table></div>';
  };

  // graf (uzly + hrany), súradnice vo viewBoxe w×h
  R.graph = function (s) {
    var W = s.w || 400, H = s.h || 220, r = s.r || 17, id = 'skm' + (++uid);
    var svg = '<svg class="sk-graph" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (s.max || W * 1.3) + 'px">' + marker(id);
    (s.edges || []).forEach(function (e) {
      var a = s.nodes[e[0]], b = s.nodes[e[1]], bend = e[2] || 0;
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      var qx = mx - dy / L * bend, qy = my + dx / L * bend;
      function cut(p, q, d) { var vx = q[0] - p[0], vy = q[1] - p[1], l = Math.hypot(vx, vy) || 1; return [p[0] + vx / l * d, p[1] + vy / l * d]; }
      var ra = a[3] === 'box' ? r + 8 : r, rb = b[3] === 'box' ? r + 10 : r + 2;
      var p0 = cut(a, [qx, qy], ra), p1 = cut(b, [qx, qy], rb);
      svg += '<path d="M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + '" class="sk-ln' + (e[3] ? ' ' + e[3] : '') + '" marker-end="url(#' + id + ')"/>';
    });
    Object.keys(s.nodes).forEach(function (k) {
      var n = s.nodes[k];
      if (n[3] === 'box') svg += '<rect x="' + (n[0] - 34) + '" y="' + (n[1] - 16) + '" width="68" height="32" rx="8" class="sk-nd' + (n[4] ? ' ' + n[4] : '') + '"/>';
      else svg += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="' + r + '" class="sk-nd' + (n[4] ? ' ' + n[4] : '') + '"/>';
      svg += '<text x="' + n[0] + '" y="' + (n[1] + 5) + '" class="sk-tx">' + n[2] + '</text>';
    });
    (s.labels || []).forEach(function (l) {
      svg += '<text x="' + l[0] + '" y="' + l[1] + '" class="sk-lb' + (l[3] ? ' ' + l[3] : '') + '"' + (l[4] ? ' text-anchor="' + l[4] + '"' : '') + '>' + l[2] + '</text>';
    });
    return '<div class="sk-graphwrap">' + svg + '</svg></div>';
  };

  // V-model
  R.vshape = function (s) {
    var h = '<div class="sk-v"><div class="sk-vhead"><span>' + (s.left || 'Špecifikácia ↓') + '</span><span>' + (s.right || 'Testovanie ↑') + '</span></div>';
    s.pairs.forEach(function (p, i) {
      h += '<div class="sk-vrow" style="--i:' + i + '">' + box(p[0]) + '<div class="sk-vline"><span>' + (p[2] || '') + '</span></div>' + box(p[1]) + '</div>';
    });
    return h + '<div class="sk-vrow sk-vbot">' + box(s.bottom, null, null, 'c') + '</div></div>';
  };

  // 4 kvadranty (TL, TR, BL, BR) + stred
  R.quad = function (s) {
    return '<div class="sk-quad">' + s.items.map(function (it) { return box(it[0], it[1], it[2]); }).join('') +
      (s.center ? '<div class="sk-qc">' + s.center + '</div>' : '') + '</div>';
  };

  // CRC karta
  R.crc = function (s) {
    return '<div class="sk-crc"><div class="sk-crch">' + s.name + '</div><div class="sk-crcb"><div><small>Zodpovednosti</small>' +
      s.resp.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div><div><small>Spolupracovníci</small>' +
      s.collab.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div></div></div>';
  };

  // retest vs. regresia – mriežka modulov
  R.modgrid = function (s) {
    function panel(kind) {
      var g = '';
      for (var i = 0; i < 12; i++) {
        var fixed = i === 5, on = kind === 'retest' ? fixed : !fixed;
        g += '<i class="' + (fixed ? 'fx ' : '') + (on ? 'on' : '') + '">' + (fixed ? '🔧' : '') + '</i>';
      }
      return '<div class="sk-mg' + (s.show === kind ? ' cur' : '') + '"><div class="sk-mgh">' + (kind === 'retest' ? 'Retest' : 'Regresný test') + '</div><div class="sk-mgg">' + g + '</div><div class="sk-mgn">' +
        (kind === 'retest' ? 'testujem len <b>opravené</b> miesto' : 'testujem <b>zvyšok</b> – nepokazila oprava niečo?') + '</div></div>';
    }
    return '<div class="sk-mgw">' + panel('retest') + panel('regres') + '</div>';
  };

  // radarový graf
  R.radar = function (s) {
    var n = s.axes.length, cx = 200, cy = 112, rr = 88;
    function pt(i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rr * v * Math.cos(a), cy + rr * v * Math.sin(a)]; }
    var svg = '<svg class="sk-graph" viewBox="0 0 400 205" style="max-width:460px">';
    [0.33, 0.66, 1].forEach(function (v) { svg += '<polygon class="sk-grid" points="' + s.axes.map(function (_, i) { return pt(i, v).join(','); }).join(' ') + '"/>'; });
    s.axes.forEach(function (a, i) {
      var p = pt(i, 1), q = pt(i, 1.18);
      svg += '<line class="sk-grid" x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '"/>';
      svg += '<text class="sk-lb" x="' + q[0].toFixed(0) + '" y="' + (q[1] + 4).toFixed(0) + '" text-anchor="middle">' + a + '</text>';
    });
    s.series.forEach(function (se, k) {
      svg += '<polygon class="sk-poly k' + k + '" points="' + se[1].map(function (v, i) { return pt(i, v).join(','); }).join(' ') + '"/>';
    });
    svg += '</svg>';
    return '<div class="sk-graphwrap">' + svg + '</div><div class="sk-legend">' + s.series.map(function (se, k) { return '<span><i class="sk-dot k' + k + '"></i>' + se[0] + '</span>'; }).join('') + '</div>';
  };

  window.renderNacrt = function (parts) {
    return [].concat(parts).map(function (p) {
      var f = R[p.t];
      var h = f ? f(p) : '';
      if (p.cap) h += '<div class="sk-cap">' + p.cap + '</div>';
      return '<div class="sk-part">' + h + '</div>';
    }).join('');
  };
})();
