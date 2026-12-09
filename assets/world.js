/* The living picture's Builder: he stands by the workshop door, strolls past the school, the tower and the barn to the
   campfire, stops, waves with his far arm (a near arm raised in side view crosses his face; mascot LESSONS "Arms that look
   right"), turns round and walks home. 34 s loop. Planted feet: the walk is the about-page gait (heel-to-toe roll, the swing
   foot leaving and landing at ground speed); an integer number of strides, so every stop lands on the standing pose exactly.
   Canonical source: brand/world/world.js; build.mjs copies it into the site. Needs builder-lite.js.
   Review: ?worldT=20 freezes him at second 20. */
(function () {
  var B = window.BuilderLite, g = document.getElementById('w-builder');
  if (!B || !g) return;
  var X0 = +g.getAttribute('data-x0'), GY = +g.getAttribute('data-y'), K = +g.getAttribute('data-k'), X1 = +g.getAttribute('data-x1');
  var who = B.create(g);
  var CYC = 80, A = 20, N = X1 ? Math.max(1, Math.round((X1 - X0) / (CYC * K))) : 19, TC = .68, TW = N * TC, DIST = N * CYC * K;   // strides of 80 units, .68 s each, as many whole ones as reach the stop the scene asks for (data-x1)
  var T1 = 3, T2 = T1 + TW, T3 = T2 + 4.4, T4 = T3 + TW, LOOP = T4 + 1.2;   // door, walk out, campfire, walk home, door
  var STAND1 = { a: 7, f: 30 }, STAND2 = { a: -5, f: 26 }, UP = { a: 158, f: 18 };

  // --- the about-page walk (brand/mascot/lite/about-frame.js): foot offsets from the hip, [x, y, pitch]
  var FL = 11, RA = .16, RB = .58, RHS = -16, RTO = 38;
  function herm(x0, x1, m0, m1, u) { var u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * x0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * x1 + (u3 - u2) * m1; }
  function stanceRoll(u) {
    var hx = A - 2 * A * u, th;
    if (u < RA) return [hx, 0, RHS * (1 - B.ease(u / RA))];
    if (u < RB) return [hx, 0, 0];
    th = RTO * B.ease((u - RB) / (1 - RB)) * Math.PI / 180;
    return [hx + FL - FL * Math.cos(th), -FL * Math.sin(th), th * 180 / Math.PI];
  }
  function footRoll(q) {
    q = q - Math.floor(q);
    if (q < .5) return stanceRoll(q / .5);
    var w = (q - .5) / .5, A0 = stanceRoll(1), m = -2 * A, lift = 9;
    var y = herm(A0[1], 0, -lift * 1.6, lift * 1.4, w) - lift * Math.pow(Math.sin(Math.PI * w), 1.4);
    return [herm(A0[0], A, m, m, w), Math.min(y, 0), w < .55 ? RHS + (RTO - RHS) * (1 - B.ease(w / .55)) : RHS];
  }
  function footOff(q) { q = q - Math.floor(q); if (q < .5) return [A - 80 * q, 0]; var s = (q - .5) / .5; return [-A + 2 * A * B.ease(s), -9 * Math.sin(Math.PI * s)]; }
  function foot(q, rw) { var a = footOff(q), b = footRoll(q); return [B.lerp(a[0], b[0], rw), B.lerp(a[1], b[1], rw), b[2] * rw]; }

  // where he is: x of the group (world units), facing (+1 right), strides walked p, walk weight rw, wave weight
  function where(t) {
    if (t < T1) return { x: X0, dir: 1, p: 0, w: 0, wave: 0 };
    if (t < T2) { var p = (t - T1) / TC; return { x: X0, dir: 1, p: p, w: ramp(p), wave: 0 }; }
    if (t < T3) return { x: X0, dir: 1, p: N, w: 0, wave: B.win(t, T2 + .9, T2 + 1.5, T2 + 3.1, T2 + 3.7) };
    if (t < T4) { var q = (t - T3) / TC; return { x: X0 + DIST, dir: -1, p: q, w: ramp(q), wave: 0 }; }
    return { x: X0, dir: 1, p: 0, w: 0, wave: 0 };
  }
  function ramp(p) { return Math.min(B.ease(p / .5), 1 - B.ease((p - (N - .5)) / .5)); }   // start and stop over half a stride

  function draw(t) {
    t = ((t % LOOP) + LOOP) % LOOP;
    var s = where(t), rw = s.w, p = s.p, hu = p * CYC, br = Math.sin(t * 2 * Math.PI / 4) * (1 - rw);
    g.setAttribute('transform', 'translate(' + (Math.round(s.x * 10) / 10) + ' ' + GY + ') scale(' + (s.dir * K) + ' ' + K + ')');
    var fA = foot(p, rw), fB = foot(p + .5, rw), bob = 1.5 * Math.cos(4 * Math.PI * p) * rw;
    var up = s.wave;
    var hip = [hu, -65 + bob + .6 * br], sh = [hip[0] + 3 + rw - 1.5 * up, hip[1] - 50 + .4 * Math.cos(4 * Math.PI * p) * rw + 1.1 * br];
    var head = [sh[0] + 6 - 1.5 * up, sh[1] - 11 - .65 * bob - .4 * br];
    var tc = Math.cos(2 * Math.PI * p) * rw;
    var A1 = B.mixA(STAND1, B.swing(p + .5, 22, 4), rw), A2 = B.mixA(STAND2, B.swing(p, 22, 4), rw);
    if (up > 0) {
      A2 = B.mixA(STAND2, UP, up, 40, .8);
      var ow = B.ease((up - .6) / .4), wv = (t - T2 - 1.5) * 2 * Math.PI * 1.4;   // the hand waves only once the arm is up, fading in and out with it
      A2 = { a: A2.a + 6 * ow * Math.sin(wv), f: A2.f + 22 * ow * (.5 + .5 * Math.sin(wv)), w: 0 };
    }
    who.pose({ hip: hip, sh: sh, head: head, tilt: 3 - 7 * up + 2 * Math.sin(4 * Math.PI * p) * rw,
      hf: [hip[0] + 2.2 * tc, hip[1]], hb: [hip[0] - 2.2 * tc, hip[1]], s1: [sh[0] - 1.5 * tc, sh[1]], s2: [sh[0] + 1.5 * tc, sh[1]],
      ff: [hu + fA[0], fA[1]], fb: [hu + fB[0], fB[1]], ffa: fA[2], fba: fB[2], A1: A1, A2: A2, bow: [-1, 0], shadow: 30, ground: 1.5 });
  }
  draw.T = { T1: T1, T2: T2, T3: T3, T4: T4, LOOP: LOOP, N: N, K: K, X0: X0, stop: X0 + DIST };   // for the walk bench (brand/world/test/walk-bench.mjs)
  B.scenes.world = draw;
  var m = /[?&]worldT=([\d.]+)/.exec(location.search);
  if (m) { draw(parseFloat(m[1])); return; }
  B.play(g.ownerSVGElement, draw, { loop: LOOP, still: 1.5 });
})();
