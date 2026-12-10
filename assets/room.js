/* Signature piece: a pixel-art room above a rainy neon city, drawn in code (no image files).
   - Drawn at 340 x 210 and scaled up by CSS, so every pixel stays a crisp square.
   - Layers: city (behind the glass) -> rain and traffic -> room -> screens, steam, cat.
   - Runs at a few frames a second, pauses off-screen. Reduced motion -> still picture. */
(function () {
  "use strict";
  var canvas = document.querySelector(".room");
  if (!canvas || !canvas.getContext) return;
  var W = 340, H = 210;
  canvas.width = W; canvas.height = H;
  var out = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NIGHT = {
    sky: "#141a2b", sky2: "#1c2340", star: "#bfeaff", moon: "#f4e9d2", far: "#1d2747", mid: "#24355e", near: "#17203b",
    lit: ["#7bdcff", "#7bdcff", "#4fa3d9", "#e9f6ff", "#ff5fa2"], lit2: "#c22c86", rain: "#5b79a8",
    ceil: "#170f1d", wall: "#3a2a45", wall2: "#4d3b5f", frame: "#6b5b8c", edge: "#7bdcff", floor: "#20162a", plank: "#37264a", shine: "#2d3560",
    desk: "#9490b8", desk2: "#5d6393", desk3: "#3c3f68", dark: "#0c0a16", chair: "#463553", chair2: "#5f4a70", skin: "#ff9d4d", skin2: "#d8743a", hood: "#ffb774",
    cup: "#f3f1ff", leaf: "#1f4e6e", leaf2: "#2f739a", bloom: "#7bdcff", pot: "#6a4357", lamp: "#ffc98a", lamp2: "#ff8f7a", warm: "#694661", warm2: "#8a5763",
    cat: "#0c0a16", screen: "#0e1238", scr: ["#7bdcff", "#ff5fa2", "#ffb774", "#9d8cff"], books: ["#ff5fa2", "#7bdcff", "#ffb774", "#9d8cff", "#2f739a", "#c22c86"], metal: "#b9b3dc"
  };
  var DAY = {
    sky: "#c9ddf2", sky2: "#dfe9f7", star: "#dfe9f7", moon: "#ffffff", far: "#b4c8e4", mid: "#97afd6", near: "#7f97c4",
    lit: ["#e9f6ff", "#cfe6fa", "#f7fbff", "#e9f6ff", "#f5b6d3"], lit2: "#d58ab6", rain: "#a9bfde",
    ceil: "#bdb3d6", wall: "#cfc6e4", wall2: "#ddd6ee", frame: "#9c8fc0", edge: "#f7fbff", floor: "#a99cc6", plank: "#998bb9", shine: "#c3bfe0",
    desk: "#f3f0fb", desk2: "#b9b4d6", desk3: "#8f89b5", dark: "#4a4066", chair: "#6d5b84", chair2: "#85729d", skin: "#f58a3c", skin2: "#c9652a", hood: "#ffac66",
    cup: "#ffffff", leaf: "#3d7f86", leaf2: "#5aa39f", bloom: "#f5b6d3", pot: "#b2788d", lamp: "#ffe2bd", lamp2: "#ffc0a8", warm: "#f3d3cf", warm2: "#ffdcb5",
    cat: "#33294a", screen: "#2a2d5c", scr: NIGHT.scr, books: NIGHT.books, metal: "#8a80ad"
  };
  var C, c, city, room;
  // interaction state: what the pointer is over, and things set off by a click
  var hover = null, lampOff = false, books = [], gear = [0, 0], fx = { star: null, flash: 0, hearts: [], notes: [], spin: 0, angle: 0 };

  // ---------- pixel helpers: no anti-aliasing anywhere ----------
  function rect(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function rows(pts, fn) {
    var ys = pts.map(function (p) { return p[1]; }), y0 = Math.max(0, Math.floor(Math.min.apply(0, ys))), y1 = Math.min(H, Math.ceil(Math.max.apply(0, ys)));
    for (var y = y0; y < y1; y++) {
      var xs = [];
      pts.forEach(function (a, i) {
        var b = pts[(i + 1) % pts.length], m = y + 0.5;
        if ((a[1] <= m) !== (b[1] <= m)) xs.push(a[0] + (m - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
      });
      xs.sort(function (a, b) { return a - b; });
      for (var i = 0; i + 1 < xs.length; i += 2) fn(Math.round(xs[i]), y, Math.round(xs[i + 1]) - Math.round(xs[i]));
    }
  }
  function poly(pts, col) { c.fillStyle = col; rows(pts, function (x, y, w) { c.fillRect(x, y, w, 1); }); }
  function cut(pts) { rows(pts, function (x, y, w) { c.clearRect(x, y, w, 1); }); }
  // every other pixel, for soft light without gradients
  function dither(pts, col, step) {
    c.fillStyle = col;
    rows(pts, function (x, y, w) { for (var i = x; i < x + w; i++) if ((i + y * (step > 2 ? 2 : 1)) % step === 0) c.fillRect(i, y, 1, 1); });
  }
  function line(x0, y0, x1, y1, col, t) {
    var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    c.fillStyle = col;
    for (var i = 0; i <= n; i++) c.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t || 1, t || 1);
  }
  function outline(pts, col) { pts.forEach(function (p, i) { var q = pts[(i + 1) % pts.length]; line(p[0], p[1], q[0], q[1], col); }); }
  function disc(x, y, r, col) { c.fillStyle = col; for (var j = -r; j <= r; j++) { var w = Math.round(Math.sqrt(r * r + r * 0.6 - j * j)); if (w >= 0) c.fillRect(x - w, y + j, w * 2 + 1, 1); } }
  function art(x, y, map, key) { map.forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (key[row[i]]) rect(x + i, y + j, 1, 1, key[row[i]]); }); }
  function box(pts) {
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    return [Math.min.apply(0, xs), Math.min.apply(0, ys), Math.max.apply(0, xs), Math.max.apply(0, ys)];
  }
  var HEART = [".x.x.", "xxxxx", "xxxxx", ".xxx.", "..x.."], NOTE = ["..xx", "..x.", "..x.", "xxx.", "xx.."];
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  // walls in perspective: u runs from the back of the room (0) to the viewer (1), v from ceiling to floor
  function L(u, v) { var x = 84 * (1 - u), t = 38 * (1 - u), b = 132 + 78 * u; return [x, t + (b - t) * v]; }
  function R(u, v) { var x = 258 + 82 * u, t = 38 * (1 - u), b = 132 + 78 * u; return [x, t + (b - t) * v]; }
  function quad(F, u0, v0, u1, v1) { return [F(u0, v0), F(u1, v0), F(u1, v1), F(u0, v1)]; }

  // ---------- the city ----------
  var blinkers = [];
  function drawCity() {
    var r = rng(77), i;
    rect(0, 0, W, H, C.sky);
    rect(0, 78, W, H, C.sky2);
    for (i = 0; i < 70; i++) rect(r() * 260, r() * 80, 1, 1, C.star);
    disc(226, 58, 7, C.moon); disc(230, 58, 7, C.sky);
    blinkers = [];
    [[C.far, 12, 20, 62, 24, 0.5], [C.mid, 12, 20, 74, 30, 0.62], [C.near, 14, 22, 98, 22, 0.6]].forEach(function (l, k) {
      for (var x = -4; x < 262;) {
        var w = Math.round(l[1] + r() * (l[2] - l[1])), top = Math.round(l[3] + r() * l[4] - (r() > 0.8 ? 12 : 0)), pink = r() > 0.76;
        rect(x, top, w, H, l[0]);
        if (r() > 0.6) { rect(x + (w >> 1), top - 7, 1, 7, l[0]); blinkers.push([x + (w >> 1), top - 8, "#ff4d6d", r()]); }
        if (r() > 0.6) rect(x + 2, top - 2, w - 4, 2, l[0]);
        for (var wy = top + 3; wy < 150; wy += k ? 3 : 4) for (var wx = x + 2; wx < x + w - 2; wx += 2) {
          if (r() < l[5]) {
            var col = pink ? (r() > 0.4 ? C.lit2 : C.lit[4]) : C.lit[(r() * 4) | 0];
            rect(wx, wy, 1, k === 1 ? 1 : 2, k || r() > 0.72 ? col : C.mid);
            if (k && r() > 0.94) blinkers.push([wx, wy, l[0], r()]);
          }
        }
        x += w + (r() > 0.6 ? 2 : 0);
      }
    });
  }

  // ---------- the room ----------
  function drawRoom() {
    var i, r = rng(5);
    books = [];
    poly([[0, 0], [W, 0], [258, 38], [84, 38]], C.ceil);
    rect(84, 38, 174, 94, C.wall);
    poly([[84, 132], [258, 132], [W, H], [0, H]], C.floor);
    for (i = -8; i < 18; i++) line(171 + (i - 5) * 17.4, 132, 171 + (i - 5) * 34, H, C.plank);
    poly([L(0, 0), L(1, 0), L(1, 1), L(0, 1)], C.wall);
    poly([R(0, 0), R(1, 0), R(1, 1), R(0, 1)], C.wall2);
    // light from the window lying on the floor
    dither([[104, 134], [148, 134], [118, 190], [52, 190]], C.shine, 2);
    dither([[196, 134], [236, 134], [262, 186], [206, 186]], C.shine, 2);
    line(84, 38, 258, 38, C.frame); line(84, 38, 0, 0, C.frame); line(258, 38, 339, 0, C.frame); line(84, 132, 258, 132, C.ceil); line(258, 38, 258, 132, C.frame);

    // windows: three at the back, two along the left wall
    [[90, 52], [146, 52], [202, 50]].forEach(function (w) {
      rect(w[0] - 2, 44, w[1] + 4, 78, C.frame);
      c.clearRect(w[0], 46, w[1], 74);
      rect(w[0], 46, w[1], 1, C.edge); rect(w[0], 46, 1, 74, C.edge);
      line(w[0] + 5, 60, w[0] + 15, 50, C.frame);
    });
    [[0.08, 0.46], [0.53, 1.1]].forEach(function (w) {
      var q = quad(L, w[0], 0.09, w[1], 0.8), f = quad(L, w[0] - 0.03, 0.065, w[1] + 0.04, 0.825);
      poly(f, C.frame); cut(q); outline(q, C.edge);
    });

    // right wall: shelf of books, gear poster
    poly(quad(R, 0.1, 0.16, 0.48, 0.19), C.frame);
    [[0.34, 0.12], [0.55, 0.12]].forEach(function (s) {
      poly(quad(R, 0.1, s[0] - 0.17, 0.48, s[0]), C.ceil);
      for (var u = s[1]; u < 0.45;) {
        var w = 0.025 + r() * 0.03, h = 0.09 + r() * 0.055, bq = quad(R, u, s[0] - h, u + w, s[0]), bc = C.books[(r() * 6) | 0];
        poly(bq, bc); books.push({ pts: bq, col: bc, box: box(bq) });
        u += w + (r() > 0.8 ? 0.05 : 0.008);
      }
      poly(quad(R, 0.08, s[0], 0.5, s[0] + 0.025), C.desk);
    });
    poly(quad(R, 0.58, 0.14, 0.97, 0.5), C.near); outline(quad(R, 0.58, 0.14, 0.97, 0.5), C.frame);
    var g = R(0.78, 0.32), gx = Math.round(g[0]), gy = Math.round(g[1]);
    gear = [gx, gy];
    for (i = 0; i < 8; i++) { var a = i * Math.PI / 4 + 0.39; rect(gx + Math.cos(a) * 10 - 1, gy + Math.sin(a) * 10 - 1, 3, 3, C.edge); }
    disc(gx, gy, 9, C.edge); disc(gx, gy, 6, C.near); disc(gx, gy, 3, C.lit[4]); disc(gx, gy, 1, C.near);

    // lamp on a cabinet, warming the corner
    if (!lampOff) {
      dither([[300, 84], [322, 76], [W, 74], [W, 160], [280, 156], [280, 108]], C.warm, 2);
      poly([[308, 98], [324, 92], [W, 90], [W, 160], [290, 157], [290, 118]], C.warm);
      dither([[316, 108], [W, 100], [W, 156], [298, 155], [300, 124]], C.warm2, 2);
    }
    poly([[286, 157], [300, 151], [W, 151], [W, 166], [286, 166]], C.desk);
    rect(286, 163, 54, 47, C.desk2); rect(286, 163, 54, 1, C.edge); rect(286, 184, 54, 1, C.desk3); rect(308, 172, 12, 2, C.desk3); rect(308, 194, 12, 2, C.desk3);
    rect(312, 152, 24, 4, C.pot); rect(313, 122, 22, 30, lampOff ? C.chair2 : C.lamp); rect(331, 122, 4, 30, lampOff ? C.chair : C.lamp2); rect(311, 119, 26, 3, C.pot);
    for (i = 125; i < 152; i += 3) rect(313, i, 22, 1, lampOff ? C.chair : C.lamp2);

    // telescope at the left window
    line(64, 126, 52, 178, C.metal, 2); line(66, 126, 66, 184, C.desk2, 2); line(68, 126, 82, 176, C.metal, 2);
    poly([[36, 99], [42, 92], [86, 122], [81, 130]], C.desk); poly([[38, 100], [40, 96], [83, 126], [81, 130]], C.desk2);
    poly([[31, 98], [39, 87], [46, 92], [38, 103]], C.metal); line(32, 98, 39, 88, C.edge); poly([[82, 124], [86, 120], [92, 125], [89, 129]], C.dark);
    rect(62, 118, 8, 9, C.dark);

    // desk
    dither([[92, 146], [259, 146], [270, 176], [84, 176]], C.dark, 2);
    rect(102, 144, 5, 36, C.desk3); rect(242, 144, 5, 36, C.desk3); rect(107, 144, 2, 36, C.dark); rect(240, 144, 2, 36, C.dark);
    poly([[100, 131], [250, 131], [258, 141], [92, 141]], C.desk); rect(92, 141, 167, 5, C.desk2); rect(92, 141, 167, 1, C.edge);

    // monitors
    [[113, 97, 35, 25], [150, 94, 44, 28], [196, 97, 35, 25]].forEach(function (m) {
      rect(m[0] + (m[2] >> 1) - 2, m[1] + m[3], 4, 9, C.dark); rect(m[0] + (m[2] >> 1) - 7, 132, 14, 2, C.dark);
      rect(m[0] - 1, m[1] - 1, m[2] + 2, m[3] + 2, C.dark); rect(m[0], m[1], m[2], m[3], C.screen); rect(m[0] - 1, m[1] - 2, m[2] + 2, 1, C.edge);
    });
    // keyboard glow, mug, a stack of books
    rect(150, 137, 44, 2, C.dark); rect(152, 137, 40, 1, C.lit[4]);
    rect(116, 130, 7, 8, C.cup); rect(123, 132, 2, 4, C.cup); rect(121, 130, 2, 8, C.desk2); rect(117, 130, 5, 1, C.pot);
    rect(98, 135, 14, 2, C.books[0]); rect(99, 133, 12, 2, C.books[1]); rect(98, 131, 13, 2, C.books[2]);

    // plant, close to the viewer
    rect(8, 184, 26, 26, C.pot); rect(6, 182, 30, 4, C.frame);
    for (i = 0; i < 210; i++) { var an = r() * 6.28, d = Math.sqrt(r()) * 27, px = 20 + Math.cos(an) * d * 0.95, py = 158 + Math.sin(an) * d; rect(px, py, 3 + r() * 3, 2 + r() * 2, i < 120 ? C.leaf : r() > 0.6 ? C.leaf2 : C.leaf); }
    [[8, 146], [28, 138], [36, 160], [16, 166], [2, 168], [24, 178]].forEach(function (p) { rect(p[0] - 1, p[1], 3, 1, C.bloom); rect(p[0], p[1] - 1, 1, 3, C.bloom); });

    // whoever's on the night shift: hood up, headphones on
    rect(169, 172, 5, 14, C.metal); poly([[148, 190], [170, 183], [174, 183], [196, 190], [194, 193], [172, 187], [150, 193]], C.chair2); rect(170, 184, 4, 12, C.chair2);
    [[147, 192], [193, 192], [170, 196]].forEach(function (p) { rect(p[0], p[1], 4, 3, C.dark); });
    poly([[150, 146], [156, 133], [165, 129], [179, 129], [188, 133], [194, 146], [192, 160], [152, 160]], C.skin);
    poly([[179, 129], [188, 133], [194, 146], [192, 160], [184, 160], [185, 142]], C.skin2);
    line(150, 146, 156, 133, C.edge); line(149, 147, 149, 154, C.edge);
    disc(172, 121, 10, C.skin); poly([[172, 111], [179, 113], [183, 121], [181, 130], [175, 131], [178, 122]], C.skin2); poly([[164, 124], [172, 118], [180, 124], [178, 131], [166, 131]], C.hood); rect(171, 119, 1, 12, C.skin2);
    for (i = -10; i <= 10; i++) rect(172 + i, 121 - Math.round(Math.sqrt(144 - i * i)), 1, 2, C.dark);
    rect(159, 117, 4, 9, C.dark); rect(182, 117, 4, 9, C.dark); rect(159, 119, 1, 5, C.edge); rect(185, 119, 1, 5, C.lit[4]);
    poly([[154, 146], [158, 142], [186, 142], [190, 146], [189, 173], [155, 173]], C.chair); rect(156, 143, 1, 29, C.chair2); rect(158, 142, 28, 1, C.chair2); rect(162, 150, 20, 1, C.chair2); rect(162, 162, 20, 1, C.chair2);
    rect(146, 158, 8, 3, C.dark); rect(190, 158, 8, 3, C.dark);
  }

  var CAT = ["..x...x....", "..xx.xx....", "..xxxxx....", "..xgxgx....", "..xxxxx....", "...xxxx....", "..xxxxxx...", "..xxxxxxx..", "..xxxxxxx..", "..xxxxxxxx.", "..xxxxxxxx.", "..xx.xxxxx."];

  // ---------- what moves ----------
  function frame(t) {
    var i, r = rng(31);
    c = out;
    c.clearRect(0, 0, W, H);
    c.drawImage(city, 0, 0);
    blinkers.forEach(function (b) { if ((t * 0.07 + b[3] * 5) % 1 > 0.5) rect(b[0], b[1], 1, 1, b[2]); });
    // traffic in the sky
    var car = (t * 1.6) % 420 - 60, car2 = 300 - (t * 0.9) % 400;
    rect(car, 84, 11, 2, C.lit2); rect(car + 3, 82, 5, 2, C.lit[4]); rect(car + 11, 84, 2, 1, C.lit[3]); rect(car - 7, 85, 6, 1, C.lit[4]);
    rect(car2, 68, 6, 1, C.lit[0]); rect(car2 + 6, 68, 3, 1, C.lit2);
    // the moon glows when you look at it
    if (hover === "moon") { dither([[214, 46], [238, 46], [242, 58], [238, 70], [214, 70], [210, 58]], C.moon, 3); disc(226, 58, 7, C.moon); disc(230, 58, 7, C.sky); }
    // a shooting star, behind the glass
    if (fx.star) {
      var st = fx.star; st.x -= 4; st.y += 1.6; st.life--;
      line(st.x, st.y, st.x + 10, st.y - 4, C.star); rect(st.x - 1, st.y, 2, 2, C.lit[3]);
      if (st.life <= 0) fx.star = null;
    }
    var drops = hover === "window" ? 160 : 70;
    for (i = 0; i < drops; i++) rect((r() * 262 - t * 0.5 + 524) % 262, (r() * 150 + t * (5 + r() * 3)) % 150, 1, 4, C.rain);
    if (fx.flash > 0) {
      c.globalAlpha = fx.flash / 5; rect(0, 0, 262, 150, C.lit[3]); c.globalAlpha = 1;
      if (fx.flash > 2) { var lx = 150 + (fx.bolt || 0); line(lx, 46, lx - 5, 70, C.lit[3], 2); line(lx - 5, 70, lx + 3, 78, C.lit[3], 2); line(lx + 3, 78, lx - 4, 108, C.lit[3], 2); }
      fx.flash--;
    }
    c.drawImage(room, 0, 0);

    // screens: code on the sides, a survival curve in the middle
    [[115, 99, 31], [198, 99, 31]].forEach(function (m, k) {
      var fast = hover === (k ? "screenR" : "screenL");
      if (fast) { rect(m[0] - 3, m[1] - 3, 35, 1, C.edge); rect(m[0] - 3, m[1] + 23, 35, 1, C.edge); rect(m[0] - 3, m[1] - 3, 1, 27, C.edge); rect(m[0] + 32, m[1] - 3, 1, 27, C.edge); }
      for (var y = 0; y < 10; y++) { var q = rng(91 + (y + Math.floor(fast ? t : t / 7) + k * 40) * 13); q(); var ind = (q() * 4 | 0) * 2, len = 5 + q() * 12; rect(m[0] + ind, m[1] + y * 2, len, 1, C.scr[(q() * 4) | 0]); if (q() > 0.5) rect(m[0] + ind + len + 1, m[1] + y * 2, 3, 1, C.scr[0]); }
    });
    rect(153, 97, 1, 12, C.scr[3]); rect(153, 109, 38, 1, C.scr[3]);
    var drawn = hover === "screenM" ? (t * 3) % 48 : 12 + (t * 0.5) % 40;
    for (i = 0; i < 36; i++) if (i < drawn) rect(154 + i, 97 + Math.floor(i / 5) * 1.3, 1, 1, C.scr[1]);
    for (i = 0; i < 36; i++) if (i < drawn) rect(154 + i, 98 + Math.floor(i / 3.4), 1, 1, C.scr[0]);
    if (hover === "screenM") { rect(148, 91, 48, 1, C.edge); rect(148, 92, 1, 30, C.edge); rect(195, 92, 1, 30, C.edge); }
    // the hood sits in front of the middle screen, nodding along when you hover
    var bob = hover === "coder" && t % 4 < 2 ? 1 : 0;
    c.drawImage(room, 158, 108, 29, 26, 158, 108 + bob, 29, 26);
    if (!reduce && hover === "coder" && t % 6 === 0) fx.notes.push({ x: t % 12 < 6 ? 158 : 185, y: 114, life: 14 });
    // a book slides up off the shelf
    if (typeof hover === "number" && books[hover]) {
      var bk = books[hover];
      poly(bk.pts, C.ceil);
      poly(bk.pts.map(function (p) { return [p[0], p[1] - 5]; }), bk.col);
    }
    // the gear spins
    if (hover === "gear" || fx.spin > 0) {
      fx.angle += fx.spin > 0 ? 0.35 : 0.12; if (fx.spin > 0) fx.spin--;
      var gx = gear[0], gy = gear[1];
      disc(gx, gy, 12, C.near);
      for (i = 0; i < 8; i++) { var a = i * Math.PI / 4 + 0.39 + fx.angle; rect(gx + Math.cos(a) * 10 - 1, gy + Math.sin(a) * 10 - 1, 3, 3, C.edge); }
      disc(gx, gy, 9, C.edge); disc(gx, gy, 6, C.near); disc(gx, gy, 3, C.lit[4]); disc(gx, gy, 1, C.near);
    }
    // the lamp's glow breathes
    if (hover === "lamp" && !lampOff && t % 6 < 3) dither([[306, 112], [340, 104], [340, 162], [296, 160], [298, 120]], C.lamp, 3);
    // the plant's flowers twinkle
    if (hover === "plant") [[8, 146], [28, 138], [36, 160], [16, 166], [2, 168], [24, 178]].forEach(function (p, k) {
      if ((t + k) % 3 === 0) { rect(p[0] - 2, p[1], 5, 1, C.lit[3]); rect(p[0], p[1] - 2, 1, 5, C.lit[3]); }
    });

    // steam (lots more when you hover over the mug)
    var puffs = hover === "mug" ? 12 : 5, high = hover === "mug" ? 22 : 14;
    for (i = 0; i < puffs; i++) { var s = (t * 0.5 + i * 3) % high; if (s < high - 2) rect(119 + Math.round(Math.sin((s + i) * 0.8) * (hover === "mug" ? 2.5 : 1.4)), 128 - s, 1, 1, C.metal); }
    // the cat has found the warm spot by the lamp
    var pet = hover === "cat";
    art(292, 142, CAT, { x: C.cat, g: !pet && (t % 46) < 3 ? C.cat : "#ffd166" });
    var tail = Math.round(Math.sin(t * (pet ? 0.6 : 0.18)) * (pet ? 3 : 2));
    line(301, 152, 306, 151, C.cat, 2); line(306, 151, 307 + tail, 145, C.cat, 2);
    if (!reduce && pet && t % 5 === 0) fx.hearts.push({ x: 294 + (t % 3) * 2, y: 138, life: 16 });
    // hearts from the cat, notes from the headphones
    fx.hearts = fx.hearts.filter(function (h) { h.y -= 1; h.life--; art(Math.round(h.x + Math.sin(h.life * 0.6)), Math.round(h.y), HEART, { x: C.lit[4] }); return h.life > 0; });
    fx.notes = fx.notes.filter(function (n) { n.y -= 1.2; n.x += n.x < 172 ? -0.6 : 0.6; n.life--; art(Math.round(n.x), Math.round(n.y), NOTE, { x: C.scr[n.life % 4] }); return n.life > 0; });
  }

  function layer(draw) {
    var el = document.createElement("canvas");
    el.width = W; el.height = H; c = el.getContext("2d");
    draw();
    return el;
  }
  var visible = true, timer = null, t = 40;
  function build() {
    C = document.documentElement.getAttribute("data-theme") === "light" ? DAY : NIGHT;
    city = layer(drawCity); room = layer(drawRoom);
    frame(t);
  }
  function run() {
    clearInterval(timer); timer = null;
    if (!reduce && visible && !document.hidden) timer = setInterval(function () { frame(++t); }, 110);
  }
  build(); run();

  // ---------- hover and click ----------
  var SPOTS = [
    ["cat", [288, 136, 312, 157], "the cat · purr"],
    ["lamp", [308, 116, 340, 158], "lamp · click to switch"],
    ["mug", [113, 124, 128, 139], "a hot drink"],
    ["screenM", [148, 92, 196, 108], "survival curve"],
    ["coder", [148, 108, 198, 178], "lo-fi on · click"],
    ["screenL", [110, 94, 150, 124], "compiling…"],
    ["screenR", [194, 94, 234, 124], "code review"],
    ["gear", null, "gear · click to spin"],
    ["books", null, "pick a book"],
    ["moon", [214, 46, 238, 70], "make a wish"],
    ["scope", [28, 84, 94, 132], "spot a shooting star"],
    ["plant", [0, 128, 46, 210], "blooming"],
    ["window", [88, 44, 254, 122], "rain · click for thunder"],
    ["window", [0, 30, 84, 150], "rain · click for thunder"]
  ];
  function inBox(b, x, y) { return x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]; }
  function spotAt(x, y) {
    for (var i = 0; i < SPOTS.length; i++) {
      var sp = SPOTS[i];
      if (sp[0] === "gear") { if (Math.abs(x - gear[0]) < 14 && Math.abs(y - gear[1]) < 14) return { id: "gear", tip: sp[2] }; continue; }
      if (sp[0] === "books") { for (var k = 0; k < books.length; k++) if (inBox(books[k].box, x, y)) return { id: k, tip: sp[2] }; continue; }
      if (inBox(sp[1], x, y)) return { id: sp[0], tip: sp[2] };
    }
    return null;
  }
  function shootingStar() { if (!reduce && !fx.star) fx.star = { x: 150 + Math.random() * 100, y: 50 + Math.random() * 12, life: 16 }; }
  var hero = canvas.closest(".hero") || canvas.parentNode, tip = document.createElement("div");
  tip.className = "room-tip"; tip.setAttribute("aria-hidden", "true");
  document.body.appendChild(tip);
  // text and buttons win; empty space inside a wide heading does not
  function overText(e) {
    var el = e.target;
    if (!el.closest) return false;
    if (el.closest("a, button, input, .hero-panel, .readout")) return true;
    var blk = el.closest("h1, h2, p, dl, li");
    if (!blk) return false;
    var walk = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT), r = document.createRange(), n;
    while ((n = walk.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      r.selectNodeContents(n);
      if (Array.prototype.some.call(r.getClientRects(), function (q) { return e.clientX >= q.left - 4 && e.clientX <= q.right + 4 && e.clientY >= q.top && e.clientY <= q.bottom; })) return true;
    }
    return false;
  }
  function locate(e) {
    if (overText(e)) return null;
    var b = canvas.getBoundingClientRect();
    if (!b.width || e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) return null;
    return spotAt((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H);
  }
  function setHover(sp, e) {
    var id = sp ? sp.id : null;
    if (id === "moon" || id === "scope") shootingStar();
    if (id !== hover) { hover = id; if (!timer) frame(t); }
    hero.classList.toggle("room-hot", !!sp);
    if (sp && e) { tip.textContent = sp.tip; tip.style.left = e.clientX + "px"; tip.style.top = e.clientY + "px"; tip.classList.add("on"); }
    else tip.classList.remove("on");
  }
  hero.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") setHover(locate(e), e); });
  hero.addEventListener("pointerleave", function () { setHover(null); });
  hero.addEventListener("click", function (e) {
    var sp = locate(e);
    if (!sp) return;
    if (reduce && sp.id !== "lamp") return;
    if (sp.id === "lamp") { lampOff = !lampOff; room = layer(drawRoom); }
    else if (sp.id === "window") { fx.flash = 5; fx.bolt = Math.round(Math.random() * 80 - 40); }
    else if (sp.id === "gear") fx.spin = 30;
    else if (sp.id === "cat") for (var i = 0; i < 4; i++) fx.hearts.push({ x: 290 + i * 4, y: 140 + i * 3, life: 14 + i * 3 });
    else if (sp.id === "coder") for (var j = 0; j < 4; j++) fx.notes.push({ x: j % 2 ? 186 : 157, y: 116 + j * 3, life: 12 + j * 3 });
    else if (sp.id === "moon" || sp.id === "scope") { fx.star = null; shootingStar(); }
    if (e.pointerType !== "mouse") { hover = sp.id; setTimeout(function () { if (hover === sp.id) { hover = null; if (!timer) frame(t); } }, 1600); }
    frame(t);
  });
  document.addEventListener("themechange", build);
  document.addEventListener("visibilitychange", run);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; run(); }).observe(canvas);
})();
