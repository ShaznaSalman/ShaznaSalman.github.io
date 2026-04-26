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
})();
