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
      aqua: v("--accent", "#7bdcff"), green: v("--accent-2", "#ff6fae"),
      blue: v("--blue", "#9d8cff"), warm: v("--warm", "#ffb45e"),
      line: light ? "rgba(6,26,38,.10)" : "rgba(120,200,255,.07)",
      fill: light ? "rgba(10,165,200,.05)" : "rgba(123,220,255,.035)",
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
      bctx.strokeStyle = P.light ? "rgba(6,111,138,.22)" : "rgba(123,220,255,.16)";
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

  // ---------- handwritten maths ----------
  var HAND = '"Mynerve", "Segoe Print", "Bradley Hand", cursive';
  // lays out a formula from pieces: "text", {sup}, {sub} or {over, under}; returns its width (in ems)
  function formula(c, parts, x, y, paint) {
    function put(str, px, py, size) {
      c.font = size * 10 + "px " + HAND;       // measured at 10x, then scaled down, so widths stay exact
      var w = c.measureText(str).width / 10;
      if (paint) { c.save(); c.translate(px, py); c.scale(0.1, 0.1); c.fillText(str, 0, 0); c.restore(); }
      return w;
    }
    function width(str, size) { c.font = size * 10 + "px " + HAND; return c.measureText(str).width / 10; }
    var x0 = x;
    parts.forEach(function (p) {
      if (typeof p === "string") x += put(p, x, y, 1);
      else if (p.sup) x += put(p.sup, x, y - 0.42, 0.62) + 0.06;
      else if (p.sub) x += put(p.sub, x, y + 0.22, 0.62) + 0.06;
      else {
        var a = width(p.over, 0.85), b = width(p.under, 0.85), w = Math.max(a, b) + 0.2;
        put(p.over, x + (w - a) / 2, y - 0.52, 0.85);
        put(p.under, x + (w - b) / 2, y + 0.62, 0.85);
        if (paint) { c.beginPath(); c.moveTo(x, y - 0.26); c.quadraticCurveTo(x + w / 2, y - 0.34, x + w, y - 0.28); c.stroke(); }
        x += w + 0.1;
      }
    });
    return x - x0;
  }
  function line(c, pts) { c.beginPath(); pts.forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](p[0], p[1]); }); c.stroke(); }
  function axes(c, w, h) {
    line(c, [[0.3, 0.2], [0.36, h - 0.5], [w, h - 0.56]]);
    line(c, [[0.1, 0.5], [0.3, 0.2], [0.52, 0.48]]);
    line(c, [[w - 0.28, h - 0.78], [w, h - 0.56], [w - 0.26, h - 0.32]]);
  }
  function eq(parts, at, color, tilt, size) { return { parts: parts, h: 2.4, at: at, color: color, tilt: tilt, size: size || 1 }; }
  // at = preferred spot (fraction of the hero); the nearest free space is used
  var NOTES = [
    { w: 7.6, h: 4.6, at: [0.5, 0.2], color: "aqua", tilt: -0.03, size: 1, draw: function (c) { // survival curve
      axes(c, 7.4, 4.6);
      line(c, [[0.4, 0.8], [1.3, 0.82], [1.32, 1.4], [2.3, 1.42], [2.33, 2.2], [3.3, 2.2], [3.34, 2.85], [4.6, 2.88], [4.62, 3.3], [6.6, 3.34]]);
      formula(c, ["S(t)"], 2.7, 1.3, true); formula(c, ["t"], 6.9, 3.55, true);
    } },
    eq(["S(t) = Π(1 − ", { over: "d", under: "n" }, ")"], [0.52, 0.42], "aqua", -0.03),
    eq([{ over: "ω₁", under: "ω₂" }, " = ", { over: "N₂", under: "N₁" }], [0.68, 0.1], "warm", 0.04, 1.05), // gear ratio
    { w: 7, h: 4, at: [0.42, 0.72], color: "blue", tilt: 0.02, size: 1, draw: function (c) { // bell curve
      line(c, [[0.1, 3.1], [6.9, 3.04]]);
      c.beginPath(); c.moveTo(0.2, 2.95); c.bezierCurveTo(2.3, 2.9, 2.3, 0.3, 3.5, 0.3); c.bezierCurveTo(4.7, 0.3, 4.7, 2.9, 6.8, 2.92); c.stroke();
      c.setLineDash([0.2, 0.2]); line(c, [[3.5, 0.4], [3.5, 3.05]]); c.setLineDash([]);
      formula(c, ["μ"], 3.25, 3.9, true);
    } },
    eq(["a", { sup: "2" }, " + b", { sup: "2" }, " = c", { sup: "2" }], [0.6, 0.3], "green", 0.03),
    { w: 4.8, h: 3.9, at: [0.6, 0.12], color: "green", tilt: -0.02, size: 1, draw: function (c) { // right triangle
      line(c, [[0.8, 0.3], [0.84, 2.9], [4.2, 2.86], [0.78, 0.28]]);
      line(c, [[0.84, 2.5], [1.24, 2.5], [1.25, 2.88]]);
      formula(c, ["a"], 0.1, 1.9, true); formula(c, ["b"], 2.2, 3.75, true); formula(c, ["c"], 2.6, 1.4, true);
    } },
    eq(["σ", { sup: "2" }, " = ", { over: "Σ(x − μ)²", under: "n" }], [0.46, 0.84], "blue", -0.02),
    eq(["e", { sup: "iπ" }, " + 1 = 0"], [0.92, 0.08], "aqua", -0.05)
  ];

  function scribble(rect) {
    notes = [];
    ink.width = canvas.width; ink.height = canvas.height;
    if (W < 900) return; // no spare room on small screens
    var em = Math.max(15, Math.min(25, W / 76)), pad = em * 0.7, boxes = [];
    function block(l, t, r, b) { boxes.push([l - pad, t - pad, r + pad, b + pad]); }
    var hero = canvas.parentNode;
    hero.querySelectorAll(".hero-panel, .readout, .nf > *").forEach(function (el) {
      var r = el.getBoundingClientRect(); block(r.left - rect.left, r.top - rect.top, r.right - rect.left, r.bottom - rect.top);
    });
    // text lines: block only as wide as the words themselves
    hero.querySelectorAll(".hero-kicker, .hero-name .line").forEach(function (el) {
      var r = el.getBoundingClientRect(), range = document.createRange(), node = el;
      while (node.lastChild) node = node.lastChild;
      range.selectNodeContents(node);
      block(r.left - rect.left, r.top - rect.top, range.getBoundingClientRect().right - rect.left, r.bottom - rect.top);
    });
    traces.forEach(function (tr) {
      for (var i = 1; i < tr.pts.length; i++) {
        var a = tr.pts[i - 1], b = tr.pts[i], k = 0.45;
        boxes.push([Math.min(a[0], b[0]) - pad * k, Math.min(a[1], b[1]) - pad * k, Math.max(a[0], b[0]) + pad * k, Math.max(a[1], b[1]) + pad * k]);
      }
    });
    var discs = gears.map(function (g) { return [g.x, g.y, g.ro + pad]; }).concat([[dial.x, dial.y, dial.r + M * 2.8 + pad * 0.6]]);
    function free(x, y, w, h) {
      if (x < W * 0.36 || y < pad || x + w > W - pad || y + h > H - pad) return false;
      return !boxes.some(function (b) { return x < b[2] && x + w > b[0] && y < b[3] && y + h > b[1]; }) &&
        !discs.some(function (d) { return Math.hypot(d[0] - Math.max(x, Math.min(d[0], x + w)), d[1] - Math.max(y, Math.min(d[1], y + h))) < d[2]; });
    }
    NOTES.forEach(function (n) {
      var u = em * n.size, w = (n.w || formula(ictx, n.parts, 0, 0, false) + 0.3) * u, h = n.h * u;
      var best = null, bd = W * 0.22, step = em * 0.6;
      for (var y = 0; y < H - h; y += step) for (var x = W * 0.36; x < W - w; x += step) {
        var d = Math.hypot(x + w / 2 - n.at[0] * W, y + h / 2 - n.at[1] * H);
        if (d < bd && free(x, y, w, h)) { bd = d; best = [x, y]; }
      }
      if (!best) return;
      boxes.push([best[0] - em, best[1] - em, best[0] + w + em, best[1] + h + em]);
      ictx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ictx.translate(best[0] + w / 2, best[1] + h / 2); ictx.rotate(n.tilt); ictx.translate(-w / 2, -h / 2); ictx.scale(u, u);
      ictx.strokeStyle = ictx.fillStyle = P[n.color]; ictx.globalAlpha = P.light ? 0.75 : 0.6;
      ictx.lineWidth = 1.5 / u; ictx.lineCap = ictx.lineJoin = "round";
      if (n.draw) n.draw(ictx); else formula(ictx, n.parts, 0.1, 1.4, true);
      var m = em * 0.45;
      notes.push([best[0] - m, best[1] - m, w + 2 * m, h + 2 * m]);
    });
  }

  function polyLen(pts) { var L = 0; for (var i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function pointAt(pts, d) {
    for (var i = 1; i < pts.length; i++) {
      var sl = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d <= sl) { var f = d / sl; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; }
      d -= sl;
    }
    return pts[pts.length - 1];
  }

  function frame(now) {
    if (t0 === null) t0 = now || 0;
    var t = reduce ? 0 : ((now || 0) - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bg, 0, 0, W, H);

    // maths notes: each is written in from left to right, one after another
    notes.forEach(function (n, i) {
      var k = reduce ? 1 : Math.max(0, Math.min(1, (t - 0.8 - i * 0.45) / 1.1)), w = n[2] * k;
      if (w > 0.5) ctx.drawImage(ink, n[0] * dpr, n[1] * dpr, w * dpr, n[3] * dpr, n[0], n[1], w, n[3]);
    });

    // angles: main turns slowly; each child follows the meshing rule
    gears[0].angle = 0.12 * t;
    for (var i = 1; i < gears.length; i++) {
      var g = gears[i], p = g.parent;
      g.angle = -(p.n / g.n) * (p.angle - g.theta) + g.theta + Math.PI + Math.PI / g.n;
    }

    // dial: ticks + sweeping arc
    var d = dial;
    ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(-0.05 * t);
    ctx.strokeStyle = P.aqua; ctx.globalAlpha = 0.28; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, d.r, 0, TAU); ctx.stroke();
    ctx.beginPath();
    for (var k = 0; k < 120; k++) {
      var ta = k * TAU / 120, long = k % 10 === 0;
      ctx.moveTo(Math.cos(ta) * d.r, Math.sin(ta) * d.r);
      ctx.lineTo(Math.cos(ta) * (d.r + (long ? M * 1.6 : M * 0.7)), Math.sin(ta) * (d.r + (long ? M * 1.6 : M * 0.7)));
    }
    ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(d.x, d.y);
    var sweep = 0.4 * t;
    ctx.strokeStyle = P.green; ctx.lineWidth = 2; ctx.globalAlpha = 0.6;
    ctx.beginPath(); ctx.arc(0, 0, d.r + M * 2.6, sweep, sweep + 0.7); ctx.stroke();
    ctx.restore();

    // gears
    for (i = 0; i < gears.length; i++) {
      var gg = gears[i];
      ctx.save(); ctx.translate(gg.x, gg.y); ctx.rotate(gg.angle || 0);
      ctx.globalAlpha = 1; ctx.fillStyle = P.fill; ctx.fill(gg.outline);
      ctx.globalAlpha = P.alpha; ctx.strokeStyle = gg.color; ctx.lineWidth = i === 0 ? 1.5 : 1.2;
      ctx.stroke(gg.outline);
      ctx.globalAlpha = P.alpha * 0.6; ctx.lineWidth = 1;
      ctx.stroke(gg.detail);
      ctx.restore();
    }
    // centre bolt glow on the main shaft
    ctx.globalAlpha = 0.9; ctx.fillStyle = P.warm;
    ctx.beginPath(); ctx.arc(gears[0].x, gears[0].y, M * 0.6, 0, TAU); ctx.fill();

    // signal pulses on the traces
    for (i = 0; i < traces.length; i++) {
      var tr = traces[i], pos = ((t * 0.12 + tr.off) % 1) * tr.len, pt = pointAt(tr.pts, pos);
      ctx.globalAlpha = 0.9; ctx.fillStyle = tr.c;
      ctx.beginPath(); ctx.arc(pt[0], pt[1], 2.2, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.25;
      ctx.beginPath(); ctx.arc(pt[0], pt[1], 6, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;

    raf = (!reduce && visible && !document.hidden) ? requestAnimationFrame(frame) : null;
  }

  function start() { if (!raf) raf = requestAnimationFrame(frame); }
  function redraw() { palette(); build(); if (raf) { cancelAnimationFrame(raf); raf = null; } start(); }

  redraw();
  // positions depend on the real fonts, so lay out again once they arrive
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load('20px "Mynerve"', "aS1"), document.fonts.load('20px "Mynerve"', "ωΣ"), document.fonts.ready]).then(redraw, function () {});
  }
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(redraw, 150); });
  document.addEventListener("themechange", redraw);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) start(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); }).observe(canvas);
  }
})();
