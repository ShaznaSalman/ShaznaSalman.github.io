/* Signature piece: a precision gear train, drawn like a blueprint.
   - Gears mesh for real: each turns opposite to its neighbour at a speed set
     by the tooth ratio, and teeth line up with gaps.
   - Static parts (grid, traces) are drawn once; each frame only rotates the
     cached gear outlines and moves a few signal pulses.
   - Handwritten maths fills the empty space and writes itself in once.
   - Pauses when off-screen / tab hidden. Reduced motion → still frame. */
(function () {
  "use strict";
  var canvas = document.querySelector(".machine");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, M = 6;
  var bg = document.createElement("canvas"), bctx = bg.getContext("2d");
  var ink = document.createElement("canvas"), ictx = ink.getContext("2d"), notes = [];
  var gears = [], traces = [], dial = null, P = {};
  var visible = true, raf = null, t0 = null, TAU = Math.PI * 2;

  function palette() {
    var cs = getComputedStyle(document.documentElement);
    function v(n, d) { return cs.getPropertyValue(n).trim() || d; }
    var light = document.documentElement.getAttribute("data-theme") === "light";
    P = {
      light: light,
      aqua: v("--accent", "#3ce0ff"), green: v("--accent-2", "#2bf5b0"),
      blue: v("--blue", "#4d7dff"), warm: v("--warm", "#ffb45e"),
      line: light ? "rgba(6,26,38,.10)" : "rgba(120,200,255,.07)",
      fill: light ? "rgba(10,165,200,.05)" : "rgba(60,224,255,.035)",
      alpha: light ? 0.6 : 0.62
    };
  }

  // ---------- gear geometry (centred at 0,0, unrotated) ----------
  function gearPath(n, m) {
    var r = m * n / 2, ro = r + m, ri = r - 1.25 * m, step = TAU / n, p = new Path2D();
    for (var k = 0; k < n; k++) {
      var a = k * step;
      var a0 = a - step * 0.5, a1 = a - step * 0.22, a2 = a - step * 0.13, a3 = a + step * 0.13, a4 = a + step * 0.22;
      if (k === 0) p.moveTo(Math.cos(a0) * ri, Math.sin(a0) * ri);
      p.arc(0, 0, ri, a0, a1);
      p.lineTo(Math.cos(a2) * ro, Math.sin(a2) * ro);
      p.arc(0, 0, ro, a2, a3);
      p.lineTo(Math.cos(a4) * ri, Math.sin(a4) * ri);
      p.arc(0, 0, ri, a4, a + step * 0.5);
    }
    p.closePath();
    // inner detail: rim, hub, bore, lightening holes or spokes
    var detail = new Path2D();
    var rim = ri - m * 1.1;
    if (rim > m * 3) detail.arc(0, 0, rim, 0, TAU);
    var hub = Math.max(m * 1.6, r * 0.22);
    detail.moveTo(hub, 0); detail.arc(0, 0, hub, 0, TAU);
    detail.moveTo(hub * 0.42, 0); detail.arc(0, 0, hub * 0.42, 0, TAU);
    // keyway notch on the bore
    detail.rect(-m * 0.3, -hub * 0.42 - m * 0.5, m * 0.6, m * 0.6);
    if (n >= 22) {
      var holes = n >= 34 ? 6 : 5, hr = (rim - hub) * 0.32, hc = (rim + hub) / 2;
      for (var h = 0; h < holes; h++) {
        var ha = h * TAU / holes;
        detail.moveTo(Math.cos(ha) * hc + hr, Math.sin(ha) * hc);
        detail.arc(Math.cos(ha) * hc, Math.sin(ha) * hc, hr, 0, TAU);
      }
    } else if (rim > hub + m) {
      for (var s = 0; s < 4; s++) {
        var sa = s * TAU / 4;
        detail.moveTo(Math.cos(sa) * hub, Math.sin(sa) * hub);
        detail.lineTo(Math.cos(sa) * rim, Math.sin(sa) * rim);
      }
    }
    return { outline: p, detail: detail, r: r, ro: ro };
  }

  function addGear(n, color, parent, theta) {
    var g = gearPath(n, M);
    g.n = n; g.color = color; g.parent = parent; g.theta = theta;
    if (parent) {
      var d = parent.r + g.r;
      g.x = parent.x + Math.cos(theta) * d;
      g.y = parent.y + Math.sin(theta) * d;
    }
    // skip gears that would collide with a non-neighbour
    for (var i = 0; i < gears.length; i++) {
      var o = gears[i];
      if (o === parent) continue;
      if (Math.hypot(o.x - g.x, o.y - g.y) < o.ro + g.ro + M * 1.5) return null;
    }
    gears.push(g);
    return g;
  }

  function build() {
    var rect = canvas.getBoundingClientRect();
    W = Math.max(1, rect.width); H = Math.max(1, rect.height);
    canvas.width = bg.width = Math.round(W * dpr);
    canvas.height = bg.height = Math.round(H * dpr);
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bctx.clearRect(0, 0, W, H);
    var narrow = W < 760;

    M = Math.max(3, Math.min(H / 118, W / (narrow ? 80 : 175)));
    gears = [];
    var main = gearPath(40, M);
    main.n = 40; main.color = P.aqua; main.x = W * (narrow ? 0.88 : 0.78); main.y = H * (narrow ? 0.28 : 0.4);
    gears.push(main);

    var a = addGear(18, P.blue, main, -0.55);
    var b = addGear(20, P.green, main, 2.75);
    addGear(14, P.aqua, main, 0.75);
    if (a) { var c = addGear(12, P.warm, a, -1.75); if (c) addGear(22, P.blue, c, -0.25); addGear(30, P.aqua, a, 0.35); }
    if (b) addGear(12, P.aqua, b, 2.1);

    // measuring dial around the main gear
    dial = { x: main.x, y: main.y, r: main.ro + M * 3.2 };

    // blueprint dot grid
    bctx.fillStyle = P.line;
    var gap = 26;
    for (var gx = gap / 2; gx < W; gx += gap) for (var gy = gap / 2; gy < H; gy += gap) bctx.fillRect(gx, gy, 1.5, 1.5);

    // centre-line crosshairs through the main shaft
    bctx.strokeStyle = P.line; bctx.lineWidth = 1; bctx.setLineDash([6, 6]);
    bctx.beginPath(); bctx.moveTo(main.x - dial.r * 1.4, main.y); bctx.lineTo(W, main.y);
    bctx.moveTo(main.x, 0); bctx.lineTo(main.x, H); bctx.stroke(); bctx.setLineDash([]);

    // circuit traces from gear shafts, with 45° bends
    traces = [];
    gears.forEach(function (g, i) {
      if (i % 2) return;
      var dir = g.x > W * 0.7 ? 1 : -1;
      var pts = [[g.x, g.y]], x = g.x, y = g.y;
      var leg1 = g.ro + M * 4 + (i * 13) % 40;
      y += (i % 4 === 0 ? 1 : -1) * leg1; pts.push([x, y]);
      var diag = 30 + (i * 17) % 50;
      x += dir * diag; y += (i % 4 === 0 ? 1 : -1) * diag; pts.push([x, y]);
      pts.push([dir > 0 ? W + 10 : Math.max(W * 0.4, x - 260), y]);
      traces.push({ pts: pts, len: polyLen(pts), c: i % 3 === 0 ? P.green : P.aqua, off: (i * 0.37) % 1 });
    });
    traces.forEach(function (tr) {
      bctx.strokeStyle = P.light ? "rgba(6,111,138,.22)" : "rgba(60,224,255,.16)";
      bctx.lineWidth = 1;
      bctx.beginPath(); bctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
      for (var k = 1; k < tr.pts.length; k++) bctx.lineTo(tr.pts[k][0], tr.pts[k][1]);
      bctx.stroke();
      var e = tr.pts[tr.pts.length - 1];
      bctx.fillStyle = tr.c; bctx.globalAlpha = 0.5;
      bctx.fillRect(e[0] - 2, e[1] - 2, 4, 4); bctx.globalAlpha = 1;
    });
    scribble(rect);
  }
})();
