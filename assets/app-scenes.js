/* Outdoor-line product pages: one small wordless Builder scene each, tied to the app.
     wilderness   he drives a tent peg in with three taps and the guy line goes taut
     shortless    he knocks out the prop and a barrier arm drops across a feed that was scrolling
     scrollometer he walks a tape measure out to a flag (distance, in feet)
   Markup: <svg class="app-stage" data-scene="wilderness" viewBox="0 0 360 120" aria-hidden="true" style="display:none"></svg>. Needs builder-lite.js.
   Canonical source: brand/mascot/lite/app-scenes.js. Each plays once when it scrolls into view and then holds. Reduced motion / ?eyes=1: the final still.
   Harness: BuilderLite.scenes.wilderness(t) etc. */
(function () {
  if (!window.BuilderLite) return;
  var B = window.BuilderLite, K = .62, W = 360, H = 120, GY = 108, gy = GY / K, INK = '#1A1A1A';
  var CYC = 80, A = 20, WALKHZ = 1.5, CLOSE = .5;

  function footOff(q) {
    q = q - Math.floor(q);
    if (q < .5) return [A - 80 * q, 0];
    var s = (q - .5) / .5; return [-A + 2 * A * B.ease(s), -9 * Math.sin(Math.PI * s)];
  }
  // The walk from the stickman workshop (brand/mascot/workshop, rounds 2, 5 and 7), as ported to about-frame.js: heel-to-toe roll, the swing
  // foot leaving and landing at ground speed, pelvis and shoulders turning against each other, a head that rides steadier than the body.
  // footRoll returns [x, y, pitch]; walk() blends it out over the last half stride (rw) so the stop is the plain gait it always was.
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
  function foot(q, rw) { var a = footOff(q), b = footRoll(q); return [B.lerp(a[0], b[0], rw), B.lerp(a[1], b[1], rw), b[2] * rw]; }
  function dip(x, rw) { x = x - Math.floor(x); return x < .5 ? 0 : 1.2 * rw * Math.sin(Math.PI * (x - .5) / .5); }
  // the roots of the legs and arms while walking (opt-in twist in the rig): pelvis turns with the forward leg, shoulders against it
  function twist(w, hp, sh) {
    if (!w) return {};
    return { hf: [hp[0] + 2.2 * w.tc, hp[1] + w.df], hb: [hp[0] - 2.2 * w.tc, hp[1] + w.db], s1: [sh[0] - 2.8 * w.tc, sh[1]], s2: [sh[0] + 2.8 * w.tc, sh[1]], ffa: w.pa, fba: w.pb };
  }
  // The walk-off (2026-11-24): when a scene is finished he turns round and walks off the way he came in (left), carrying the hammer.
  // off() is a pure function of time like everything here: wo.w is a walk() record in his own (unflipped) frame, wo.sx the turn (1 to -1),
  // wo.gone once he is off the picture. fig() applies the turn about his standing spot. Reduced motion draws s.still (the finished pose), never this.
  var TURN = .35;
  function offN(u1) { return Math.ceil((u1 + 30 / K) / CYC); }
  function off(t, TD, u1) {
    var s = t - TD; if (s < 0) return null;
    var N = offN(u1), s2 = s - TURN, w = null;
    if (s2 >= 0 && s2 < N / WALKHZ) { w = walk(s2, u1, u1 + N * CYC, N); w.oa *= B.ease(s2 / .3); }   // arms swing up from hanging
    return { w: w, sx: Math.cos(Math.PI * B.ease(s / TURN)), gone: s2 >= N / WALKHZ || (!!w && (2 * u1 - w.hu) * K < -34) };
  }
  function fig(f, wo, u1) {
    var sx = wo ? wo.sx : 1;
    f.g.setAttribute('transform', 'translate(' + (K * u1 * (1 - sx)).toFixed(2) + ' 0) scale(' + (K * sx).toFixed(4) + ' ' + K + ')');
    f.g.setAttribute('visibility', wo && wo.gone ? 'hidden' : 'visible');
  }
  function pose(who, P, w) { var k = twist(w, P.hip, P.sh); for (var n in k) P[n] = k[n]; return who.pose(P); }
  // generic stage: ground line, figure group (not mirrored: he faces right), hammer prop
  function stage(svg) {
    svg.style.visibility = 'visible';
    B.el('rect', { x: 0, y: 0, width: W, height: H, fill: 'none' }, svg);
    B.el('line', { x1: 0, x2: W, y1: GY + 1.5, y2: GY + 1.5, stroke: INK, 'stroke-opacity': .14, 'stroke-width': 1.5 }, svg);
    return svg;
  }
  function figure(svg) {
    var g = B.el('g', { transform: 'scale(' + K + ')' }, svg), who = B.create(g);
    var hammer = B.el('g', {}, g), hh = B.el('line', { stroke: '#7A5A2E', 'stroke-width': 4, 'stroke-linecap': 'round' }, hammer), hd = B.el('rect', { x: -3.5, y: -10, width: 7, height: 20, rx: 2, fill: '#555' }, hammer);
    function put(r) {
      var ang = Math.atan2(r.h1[1] - r.e1[1], r.h1[0] - r.e1[0]), hx = r.h1[0], hy = r.h1[1], ex = hx + 19 * Math.cos(ang), ey = hy + 19 * Math.sin(ang);
      hh.setAttribute('x1', hx); hh.setAttribute('y1', hy); hh.setAttribute('x2', ex); hh.setAttribute('y2', ey);
      hd.setAttribute('transform', 'translate(' + ex + ' ' + ey + ') rotate(' + (ang * 180 / Math.PI) + ')');
    }
    return { g: g, who: who, put: put };
  }
  // the walk-in: returns hip/feet/arms for t < tw, or null after
  function walk(t, x0u, x1u, N) {
    var tw = N / WALKHZ; if (t >= tw) return null;
    var p = t * WALKHZ, hu = B.lerp(x0u, x1u, t / tw), rw = 1 - B.ease((p - (N - .5)) / .5), oA = foot(p, rw), oB = foot(p + .5, rw);   // the last half stride settles back to the plain gait for the stop
    return { hu: hu, fa: [hu + oA[0], gy + oA[1]], fb: [hu + oB[0], gy + oB[1]], bob: 1.5 * Math.cos(4 * Math.PI * p), oa: oA[0] / A, p: p, tw: tw,
      pa: oA[2], pb: oB[2], tc: Math.cos(2 * Math.PI * p) * rw, df: dip(p, rw), db: dip(p + .5, rw) };
  }
  // arm as angle + reach about the shoulder; keys = [[time, name]...], P = pose table; 'hit' eases in, the segment after it eases out
  function armAt(t, KEYS, P) {
    var i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
    var k0 = KEYS[i], k1 = KEYS[i + 1], u = Math.min(Math.max((t - k0[0]) / (k1[0] - k0[0]), 0), 1), e;
    e = k1[1] === 'hit' ? u * u : (k0[1] === 'hit' ? 1 - (1 - u) * (1 - u) : B.ease(u));
    return { a: B.lerp(P[k0[1]][0], P[k1[1]][0], e), r: B.lerp(P[k0[1]][1], P[k1[1]][1], e) };
  }
  function hitAim(sh, tap) { return [Math.atan2(tap[1] - sh[1], tap[0] - sh[0]), Math.min(Math.hypot(tap[0] - sh[0], tap[1] - sh[1]) - 17, 66)]; }
  function spikeNear(t, c, w) { return Math.abs(t - c) < w ? 1 - Math.abs(t - c) / w : 0; }
  function polar(sh, a, r) { return [sh[0] + r * Math.cos(a), sh[1] + r * Math.sin(a)]; }

  // ------------------------------------------------------------------ Wilderness: tent peg
  function wilderness(svg) {
    stage(svg);
    var TIP = [300, 50], L = [248, GY], R = [352, GY], E = [270.5, 82], PEGX = 196, HITS = [4.6, 5.35, 6.1];
    var tent = B.el('g', {}, svg);
    B.el('path', { d: 'M' + L + ' L' + TIP + ' L' + R + ' Z', fill: '#D9822B', stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, tent);
    B.el('path', { d: 'M293 ' + GY + ' L300 74 L307 ' + GY + ' Z', fill: '#7A4A18' }, tent);
    B.el('line', { x1: 300, y1: 50, x2: 300, y2: 40, stroke: INK, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, tent);
    var rope = B.el('path', { fill: 'none', stroke: '#7A5A2E', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
    var peg = B.el('g', {}, svg);
    B.el('rect', { x: -2.6, y: -2, width: 5.2, height: 30, rx: 1, fill: '#A9743A', stroke: INK, 'stroke-width': 1.2 }, peg);
    B.el('rect', { x: -4.4, y: -4, width: 8.8, height: 4, rx: 1.2, fill: '#8C5F2D', stroke: INK, 'stroke-width': 1.2 }, peg);
    var spark = B.el('path', { d: 'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z', fill: '#F5B800', opacity: 0 }, svg);
    var TD = 9.0, f = figure(svg), HX = 172, N = 5, u1 = HX / K, u0 = u1 - N * CYC, TS = N / WALKHZ + CLOSE;
    var KEYS = [[0, 'rest'], [TS, 'rest'], [4.2, 'wind'], [HITS[0], 'hit'], [4.85, 'reb'], [5.1, 'wind'], [HITS[1], 'hit'], [5.6, 'reb'], [5.85, 'wind'], [HITS[2], 'hit'], [6.35, 'reb'], [6.9, 'rest'], [99, 'rest']];
    function draw(t) {
      var sinks = 0; HITS.forEach(function (c) { sinks += B.ease((t - c) / .08); });
      var pegH = 22 - 6.5 * sinks, sag = Math.max(18 - 6.2 * sinks, 0) + (t > HITS[2] + .1 ? 0 : 0);
      var shiver = t > HITS[2] ? Math.exp(-(t - HITS[2]) * 6) * Math.sin((t - HITS[2]) * 40) * 1.2 : 0;
      peg.setAttribute('transform', 'translate(' + PEGX + ' ' + (GY - pegH) + ')');
      var tip = [PEGX, GY - pegH - 1];
      rope.setAttribute('d', 'M' + tip[0] + ' ' + tip[1] + ' Q' + ((tip[0] + E[0]) / 2) + ' ' + ((tip[1] + E[1]) / 2 + sag) + ' ' + (E[0] + shiver) + ' ' + E[1]);
      tent.setAttribute('transform', 'translate(' + (shiver * .6) + ' 0)');
      var wo = off(t, TD, u1), w = wo ? wo.w : walk(t, u0, u1, N), hip, fa, fb, drop = 0, lean = 0, near = 0, hit = 0, tilt = 0, oa = 0, bob = 0, h1, h2;
      var work = B.win(t, 3.9, 4.3, 6.5, 7.0);
      HITS.forEach(function (c) { hit = Math.max(hit, spikeNear(t, c, .07)); });
      if (w) { hip = w.hu; fa = w.fa; fb = w.fb; bob = w.bob; oa = w.oa; }
      else {
        hip = u1; var c = B.ease((t - N / WALKHZ) / CLOSE);
        fa = [u1 + A, gy]; fb = [B.lerp(u1 - A, u1 - 4, c), gy - 7 * Math.sin(Math.PI * Math.min(c, 1))];
      }
      drop = 24 * work; lean = 12 * work - 2 * hit;
      var hp = [hip + lean * .35, gy - 67 + bob + drop], sh = [hp[0] + 3 + lean + (w ? 1 : 0), hp[1] - 50 + (w ? .4 * Math.cos(4 * Math.PI * (w.p)) : 0) + 4 * work];
      var hc = [sh[0] + 6 + 4 * work, sh[1] - 11 + 6 * work + 1.5 * hit - .65 * bob];   // the neck soaks up most of the bob
      var tap = [PEGX / K, (GY - pegH) / K - 2], aim = hitAim(sh, tap);
      var P = { rest: [1.35, 52], wind: [-1.9, 52], hit: aim, reb: [aim[0] - .75, 56] };
      var walkH1 = [sh[0] - 13 * oa + 4, sh[1] + 42 - 3 * Math.abs(oa)], walkH2 = [sh[0] + 13 * oa + 4, sh[1] + 42 - 3 * (1 - Math.abs(oa))];
      if (w) { h1 = walkH1; h2 = walkH2; }
      else {
        var A1 = armAt(t, KEYS, P), s1 = polar(sh, A1.a, A1.r), s2 = [sh[0] + 6 + 8 * work, sh[1] + 36 + 4 * work], k = B.ease((t - N / WALKHZ) / CLOSE);
        h1 = [B.lerp(walkH1[0], s1[0], k), B.lerp(walkH1[1], s1[1], k)]; h2 = [B.lerp(walkH2[0], s2[0], k), B.lerp(walkH2[1], s2[1], k)];
        var tipH = B.win(t, 7.4, 7.9, 8.3, 8.8), brim = [hc[0] + 22, hc[1] - 8];
        h2 = [B.lerp(h2[0], brim[0], tipH), B.lerp(h2[1], brim[1], tipH)];
        tilt = 8 * work * 1 - 6 * B.win(t, 6.9, 7.3, 8.2, 8.7) + 5 * B.win(t, 8.2, 8.5, 8.7, 9.0);
      }
      var r = pose(f.who, { hip: hp, sh: sh, head: hc, tilt: tilt, ff: fa, fb: fb, h1: h1, h2: h2, bow: [-2 - 6 * work, 0], shadow: 30, ground: gy + 2, shadowX: hip }, w);
      f.put(r); fig(f, wo, u1);
      spark.setAttribute('transform', 'translate(' + (PEGX + 3) + ' ' + (GY - pegH - 5) + ') scale(' + (hit * 1.2) + ')'); spark.setAttribute('opacity', hit > 0 ? 1 : 0);
    }
    return { draw: draw, still: TD, end: TD + TURN + offN(u1) / WALKHZ + .2 };
  }

  // ------------------------------------------------------------------ Shortless: two planks nailed across the feed
  function shortless(svg) {
    stage(svg);
    var PX = 250, PY = 8, PW = 58, PH = GY - 8, HITS = [4.5, 5.3], FREEZE = .4;
    var cp = B.el('clipPath', { id: 'slclip' }, B.el('defs', {}, svg)); B.el('rect', { x: PX + 4, y: PY + 8, width: PW - 8, height: PH - 16, rx: 4 }, cp);
    B.el('rect', { x: PX, y: PY, width: PW, height: PH, rx: 9, fill: INK }, svg);
    var scr = B.el('g', { 'clip-path': 'url(#slclip)' }, svg);
    B.el('rect', { x: PX + 4, y: PY + 8, width: PW - 8, height: PH - 16, fill: '#F1EDE4' }, scr);
    var feed = B.el('g', {}, scr), cols = ['#C0623B', '#2F6F6A', '#E3A72F', '#5B4B8A'];
    for (var i = 0; i < 6; i++) { var y0 = PY + 8 + i * 70; B.el('rect', { x: PX + 8, y: y0, width: PW - 16, height: 62, rx: 5, fill: cols[i % 4] }, feed); B.el('path', { d: 'M' + (PX + PW / 2 - 6) + ' ' + (y0 + 22) + ' l14 9 l-14 9 z', fill: '#fff', 'fill-opacity': .9 }, feed); }
    function plank(x1, y1, x2, y2) {   // a hazard-striped plank, nailed at its first end
      var L = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, g = B.el('g', {}, svg), body = B.el('g', {}, g);
      B.el('rect', { x: -2, y: -4.5, width: L + 4, height: 9, rx: 1.5, fill: '#F5B800', stroke: INK, 'stroke-width': 1.8 }, body);
      for (var x = 6; x < L - 6; x += 12) B.el('path', { d: 'M' + x + ' -4.5 L' + (x + 5) + ' -4.5 L' + (x - 1) + ' 4.5 L' + (x - 6) + ' 4.5 Z', fill: INK }, body);
      B.el('circle', { cx: 2.5, cy: 0, r: 2.1, fill: '#999', stroke: INK, 'stroke-width': 1 }, body);
      return { set: function (drop, show) { g.setAttribute('transform', 'translate(' + x1 + ' ' + (y1 - drop) + ') rotate(' + ang + ')'); g.setAttribute('opacity', show ? 1 : 0); } };
    }
    var N1 = [PX + 7, 32], N2 = [PX + 7, 66];
    var pa = plank(N1[0], N1[1], PX + PW - 7, 66), pb = plank(N2[0], N2[1], PX + PW - 7, 32);
    var spark = B.el('path', { d: 'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z', fill: '#F5B800', opacity: 0 }, svg);
    var TD = 8.2, f = figure(svg), HX = 205, N = 5, u1 = HX / K, u0 = u1 - N * CYC, TW = N / WALKHZ, TS = TW + CLOSE;
    var KEYS = [[0, 'rest'], [TS, 'rest'], [4.2, 'wind'], [HITS[0], 'hit'], [4.72, 'reb'], [5.05, 'wind'], [HITS[1], 'hit'], [5.52, 'reb'], [6.0, 'rest'], [99, 'rest']];
    function drop(t, c) { var u = (t - (c - .28)) / .28; return u < 0 ? 36 : (u > 1 ? 0 : 36 * (1 - u * u)); }
    function draw(t) {
      pa.set(drop(t, HITS[0]), t > HITS[0] - .28); pb.set(drop(t, HITS[1]), t > HITS[1] - .28);
      var s = t - HITS[1], pos = s <= 0 ? 36 * t : 36 * (HITS[1] + Math.min(s, FREEZE) - Math.min(s, FREEZE) * Math.min(s, FREEZE) / (2 * FREEZE));
      feed.setAttribute('transform', 'translate(0 ' + (-(pos % 70)) + ')');
      var wo = off(t, TD, u1), w = wo ? wo.w : walk(t, u0, u1, N), hip, fa, fb, bob = 0, oa = 0, h1, h2, near = 0, hit = 0;
      HITS.forEach(function (c) { near = Math.max(near, B.win(t, c - .35, c - .03, c + .03, c + .45)); hit = Math.max(hit, spikeNear(t, c, .07)); });
      if (w) { hip = w.hu; fa = w.fa; fb = w.fb; bob = w.bob; oa = w.oa; }
      else { hip = u1; var c = B.ease((t - TW) / CLOSE); fa = [u1 + A, gy]; fb = [B.lerp(u1 - A, u1 - 4, c), gy - 7 * Math.sin(Math.PI * Math.min(c, 1))]; }
      var lean = 5 * near - 1.2 * hit, hp = [hip + lean * .5, gy - 67 + bob + 1.2 * near], sh = [hp[0] + 3 + lean + (w ? 1 : 0), hp[1] - 50 + (w ? .4 * Math.cos(4 * Math.PI * w.p) : 0)];
      var hc = [sh[0] + 6 + .8 * near, sh[1] - 11 + 1.5 * hit - .65 * bob];
      var cur = t < (HITS[0] + HITS[1]) / 2 ? N1 : N2, aim = hitAim(sh, [cur[0] / K - 3, cur[1] / K]);
      var P = { rest: [1.35, 52], wind: [-1.5 + (cur === N2 ? .5 : 0), 50], hit: aim, reb: [aim[0] - .7, 56] };
      var walkH1 = [sh[0] - 13 * oa + 4, sh[1] + 42 - 3 * Math.abs(oa)], walkH2 = [sh[0] + 13 * oa + 4, sh[1] + 42 - 3 * (1 - Math.abs(oa))];
      if (w) { h1 = walkH1; h2 = walkH2; }
      else {
        var A1 = armAt(t, KEYS, P), s1 = polar(sh, A1.a, A1.r), s2 = [sh[0] + 5, sh[1] + 40], k = B.ease((t - TW) / CLOSE);
        h1 = [B.lerp(walkH1[0], s1[0], k), B.lerp(walkH1[1], s1[1], k)]; h2 = [B.lerp(walkH2[0], s2[0], k), B.lerp(walkH2[1], s2[1], k)];
        var tipH = B.win(t, 6.5, 7.0, 7.4, 7.9), brim = [hc[0] + 22, hc[1] - 8];
        h2 = [B.lerp(h2[0], brim[0], tipH), B.lerp(h2[1], brim[1], tipH)];
      }
      var tilt = (w ? 2 * Math.sin(4 * Math.PI * w.p) : 0) + 7 * near - 3 * hit;
      var r = pose(f.who, { hip: hp, sh: sh, head: hc, tilt: tilt, ff: fa, fb: fb, h1: h1, h2: h2, bow: [-2 - near, 0], shadow: 30, ground: gy + 2, shadowX: hip }, w);
      f.put(r); fig(f, wo, u1);
      var hn = t < (HITS[0] + HITS[1]) / 2 ? N1 : N2;
      spark.setAttribute('transform', 'translate(' + (hn[0] + 2) + ' ' + hn[1] + ') scale(' + (hit * 1.2) + ')'); spark.setAttribute('opacity', hit > 0 ? 1 : 0);
    }
    return { draw: draw, still: TD, end: TD + TURN + offN(u1) / WALKHZ + .2 };
  }

  // ------------------------------------------------------------------ Scrollometer: tape measure out to a flag
  function scrollometer(svg) {
    stage(svg);
    var X0 = 22, FX = 316, N = 5;
    var tape = B.el('g', {}, svg);
    var band = B.el('line', { y1: GY - 2, y2: GY - 2, stroke: '#F5B800', 'stroke-width': 5, 'stroke-linecap': 'butt' }, tape), ticks = B.el('line', { y1: GY - 2, y2: GY - 2, stroke: INK, 'stroke-width': 5, 'stroke-dasharray': '1.4 10.6' }, tape);
    var casing = B.el('g', { transform: 'translate(' + X0 + ' ' + (GY - 11) + ')' }, svg);
    B.el('rect', { x: -11, y: -2, width: 22, height: 13, rx: 4, fill: '#F5B800', stroke: INK, 'stroke-width': 2 }, casing); B.el('circle', { cx: 0, cy: 5, r: 3, fill: INK }, casing);
    var flag = B.el('g', { transform: 'translate(' + FX + ' ' + GY + ')' }, svg);
    B.el('line', { x1: 0, y1: 0, x2: 0, y2: -46, stroke: INK, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, flag);
    var cloth = B.el('path', { fill: '#C0623B', stroke: INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, flag);
    var TD = 6.3, f = figure(svg), HX = FX - 34, u1 = HX / K, u0 = u1 - N * CYC, TW = N / WALKHZ, TS = TW + CLOSE;
    function wave(t, amp) { var d = 'M1 -46 '; var pts = []; for (var i = 0; i <= 6; i++) { var x = 1 + i * 5, y = -46 + Math.sin(t * 7 - i * .9) * amp * (i / 6); pts.push([x, y]); }
      var top = pts.map(function (p) { return 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '), bot = pts.slice().reverse().map(function (p) { return 'L' + p[0].toFixed(1) + ' ' + (p[1] + 14).toFixed(1); }).join(' ');
      return d + top + ' ' + bot + ' Z'; }
    function draw(t) {
      var wo = off(t, TD, u1), w = wo ? wo.w : walk(t, u0, u1, N), hip, fa, fb, bob = 0, oa = 0, h1, h2;
      if (w) { hip = w.hu; fa = w.fa; fb = w.fb; bob = w.bob; oa = w.oa; }
      else { hip = u1; var c = B.ease((t - TW) / CLOSE); fa = [u1 + A, gy]; fb = [B.lerp(u1 - A, u1 - 4, c), gy - 7 * Math.sin(Math.PI * Math.min(c, 1))]; }
      var hp = [hip, gy - 67 + bob], sh = [hp[0] + 3 + 1, hp[1] - 50 + (w ? .4 * Math.cos(4 * Math.PI * w.p) : 0)], hc = [sh[0] + 6, sh[1] - 11 - .65 * bob];
      var walkH1 = [sh[0] - 13 * oa + 4, sh[1] + 42 - 3 * Math.abs(oa)];
      // the tape is gripped in the far hand, held out low in front of him while he walks
      var grip = [sh[0] + 20, sh[1] + 36 - 3 * Math.abs(oa)];
      if (w) { h1 = walkH1; h2 = wo ? [sh[0] + 13 * oa + 4, sh[1] + 42 - 3 * (1 - Math.abs(oa))] : grip; }
      else {
        var k = B.ease((t - TW) / CLOSE), s1 = [sh[0] + 5, sh[1] + 40], s2 = [sh[0] + 17, sh[1] + 62], pull = B.win(t, TW + .1, TW + .7, 99, 100);
        h1 = [B.lerp(walkH1[0], s1[0], k), B.lerp(walkH1[1], s1[1], k)]; h2 = [B.lerp(grip[0], s2[0], pull), B.lerp(grip[1], s2[1], pull)];   // he lowers the tape's hook to the foot of the flag
        var tipH = B.win(t, 4.6, 5.1, 5.5, 6.0), brim = [hc[0] + 22, hc[1] - 8];
        h2 = [B.lerp(h2[0], brim[0], tipH), B.lerp(h2[1], brim[1], tipH)];
      }
      var tilt = (w ? 2 * Math.sin(4 * Math.PI * w.p) : 0) + B.win(t, TS, TS + .4, 99, 100) * 6;
      var r = pose(f.who, { hip: hp, sh: sh, head: hc, tilt: tilt, ff: fa, fb: fb, h1: h1, h2: h2, bow: [-2, 0], shadow: 30, ground: gy + 2, shadowX: hip }, w);
      f.put(r); fig(f, wo, u1);
      // the tape: from the case along the ground to where his far hand holds the end (until he sets the hook at the flag)
      var hx = r.h2[0] * K, endX = Math.min(Math.max(hx, X0 + 12), FX - 4), end = t < TW ? hx : FX - 6;
      band.setAttribute('x1', X0 + 11); band.setAttribute('x2', Math.max(end, X0 + 11)); ticks.setAttribute('x1', X0 + 11); ticks.setAttribute('x2', Math.max(end, X0 + 11));
      // while he carries the end it rides at hand height at his side; show it as a line to the hand, else flat on the ground
      var lift = t < TW + .7 ? Math.min(1, Math.max(0, 1 - (t - TW) / .7)) : 0;
      tape.setAttribute('transform', 'translate(0 0)');
      cloth.setAttribute('d', wave(t, 2.4 + 2 * B.ease((t - TS) / 1)));
      if (w || lift > 0) { band.setAttribute('y1', GY - 2); band.setAttribute('y2', GY - 2 - (GY - 2 - (r.h2[1] * K)) * lift); ticks.setAttribute('y1', GY - 2); ticks.setAttribute('y2', GY - 2 - (GY - 2 - (r.h2[1] * K)) * lift); }
      else { band.setAttribute('y2', GY - 2); ticks.setAttribute('y2', GY - 2); }
    }
    return { draw: draw, still: TD, end: TD + TURN + offN(u1) / WALKHZ + .2 };
  }

  // ------------------------------------------------------------------ the footer beat shared by Engineering and Research
  // He walks in, gives the prop one overhand blow at o.TAP (stage units), watches what it starts, tips his hat and walks off the
  // way he came. o.prop(svg) draws the prop after the figure (so the prop is in front of him) and returns update(t), called every
  // frame; it keeps running after he has gone (s.spin). Arms are joint angles (fk/solve/mixA, as on the About page): the hammer is in
  // the far hand, so the raised arm passes behind his head. Reduced motion: the finished still.
  var BLOW_HIT = 4.55, BLOW_TD = 8.2;
  function blowScene(svg, o) {
    stage(svg);
    // o.guilty: the prop broke. He jumps back, looks at the mess, rubs his neck, glances round, kicks a bit of it away and leaves
    // early on a faster clock (a speed walk). Off, every added term below is zero and the scene is the plain one.
    var HIT = BLOW_HIT, GU = !!o.guilty, TD = GU ? 7.6 : BLOW_TD, TAP = o.TAP, FAST = GU ? 1.7 : 1;
    var g = B.el('g', { transform: 'scale(' + K + ')' }, svg), who = B.create(g), f = { g: g, who: who };   // behind the prop
    var hammer = who.behind(B.el('g', {})), hh = B.el('line', { stroke: '#7A5A2E', 'stroke-width': 4, 'stroke-linecap': 'round' }, hammer), hd = B.el('rect', { x: -3.5, y: -10, width: 7, height: 20, rx: 2, fill: '#555' }, hammer);
    var update = o.prop(svg);
    var spark = B.el('path', { d: 'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z', fill: '#F5B800', opacity: 0 }, svg);
    // the hammer arm, after about-frame.js: handle angle in deg from straight down (+ forward); a normal grip, head carried forward
    var H_HIT = 98, H_WIND = 205, GRIP = 1, HL = 19, FACE = 10, REST = { a: 14, f: 44, w: -20 };
    function handle(A, h) { A.w = h - (A.a + A.f) - GRIP * 90; A.w -= 360 * Math.round(A.w / 360); return A; }
    function strike(sa, tap) { var r = H_HIT * Math.PI / 180, d = [Math.sin(r), Math.cos(r)]; return handle(B.solve(sa, [tap[0] - HL * d[0], tap[1] - HL * d[1] - FACE]), H_HIT); }
    var KEYS = [[0, 'rest'], [4.05, 'rest'], [4.3, 'wind'], [HIT, 'hit'], [4.8, 'reb'], [5.5, 'rest'], [99, 'rest']];
    function hammerArm(t, sa, tap) {   // into the hit it accelerates, out of it it rebounds
      var hit = strike(sa, tap), P = { rest: REST, wind: handle({ a: 150, f: 105 }, H_WIND), hit: hit, reb: { a: hit.a + 12, f: hit.f + 18, w: hit.w + 20 } };   // wind: elbow up, hammer cocked behind the head
      var i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
      var k0 = KEYS[i], k1 = KEYS[i + 1], u = Math.min(Math.max((t - k0[0]) / (k1[0] - k0[0]), 0), 1), e;
      e = k1[1] === 'hit' ? u * u : (k0[1] === 'hit' ? 1 - (1 - u) * (1 - u) : B.ease(u));
      if (k0[1] === k1[1]) return P[k0[1]];
      return B.mixA(P[k0[1]], P[k1[1]], e, (k0[1] === 'rest' || k1[1] === 'rest') ? 30 : 0, k0[1] === 'rest' ? 1.5 : k1[1] === 'rest' ? -1.5 : 0);
    }
    var FREE = { a: 10, f: 34 };   // the free arm at rest: hanging just in front of the body
    function carry(A) { A.w = REST.w; A.a += 6; A.f += 6; return A; }   // the far arm's walking swing, hammer held head forward
    var HX = 208, N = 5, u1 = HX / K, u0 = u1 - N * CYC, TW = N / WALKHZ;
    function draw(t) {
      update(t);
      var tt = t > TD ? TD + (t - TD) * FAST : t, wo = off(tt, TD, u1);
      if (wo && wo.gone) { fig(f, wo, u1); spark.setAttribute('opacity', 0); return; }   // he has left: only the prop moves
      var w = wo ? wo.w : walk(t, u0, u1, N), hip, fa, fb, hit = t < HIT - .01 ? 0 : spikeNear(t, HIT, .1), bob = 0;   // the spark only from contact on
      var near = B.win(t, HIT - .3, HIT - .03, HIT + .03, HIT + .45), watch = GU ? 0 : B.win(t, 5.0, 5.5, 7.0, 7.5);
      var recoil = GU ? B.win(t, 4.58, 4.72, 4.95, 5.4) : 0, down = GU ? B.win(t, 5.2, 5.6, 6.9, 7.4) : 0, glance = GU ? B.win(t, 5.85, 6.0, 6.2, 6.35) : 0, kick = GU ? B.win(t, 6.4, 6.58, 6.64, 6.9) : 0;
      if (w) { hip = w.hu; fa = w.fa; fb = w.fb; bob = w.bob; }
      else {
        hip = u1; var c = B.ease((t - TW) / CLOSE);
        fa = GU ? [u1 + A + 26 * kick, gy - 14 * kick] : [u1 + A, gy]; fb = [B.lerp(u1 - A, u1 - 4, c), gy - 7 * Math.sin(Math.PI * Math.min(c, 1))];
      }
      var lean = 4 * near - 1.2 * hit - 2 * watch - (GU ? 5 * recoil + 1.5 * down - 1.5 * kick : 0);   // into the blow, then he leans back to look
      var hp = [hip + lean * .5, gy - 67 + bob + 1.5 * near], sh = [hp[0] + 3 + lean + (w ? 1 : 0), hp[1] - 50 + (w ? .4 * Math.cos(4 * Math.PI * w.p) : 0)];
      var hc = [sh[0] + 6 + .8 * near - 1.5 * watch + (GU ? 1.5 * down - 2 * glance : 0), sh[1] - 11 + 1.5 * hit - .65 * bob + (GU ? 2 * down : 0)];
      var sa = [sh[0] - 1, sh[1] + 2], tw = twist(w, hp, sa), A1, A2;
      if (w) { A1 = B.swing(w.p, 16); A2 = carry(B.swing(w.p + .5, 16)); }
      if (wo) {   // turning and walking off: from the standing arms into the walking swing
        var sw = B.ease((tt - TD) / (TURN + .35)), q = w ? w.p : 0;
        A1 = B.mixA(FREE, B.swing(q, 16), sw); A2 = B.mixA(REST, carry(B.swing(q + .5, 16)), sw);
      } else if (!w) {
        var cl = B.ease((t - TW) / CLOSE), W1 = B.swing(N, 16), W2 = carry(B.swing(N + .5, 16));
        A2 = B.mixA(W2, hammerArm(t, sa, [TAP[0] / K, TAP[1] / K]), cl);
        A1 = B.mixA(W1, { a: 16 - 6 * near, f: 46 + 12 * near }, cl);   // the free arm stays a little forward (visible), braced for the blow
        A1 = B.mixA(A1, FREE, B.ease((t - 5.4) / .5));
        if (GU) A1 = B.mixA(A1, B.solve(sa, [hc[0] - 3, hc[1] + 9]), B.win(t, 5.45, 5.8, 6.25, 6.55), 30, .8);   // a sheepish rub of the back of his neck
        else A1 = B.mixA(A1, B.solve(sa, [hc[0] + 20, hc[1] - 6]), B.win(t, 6.6, 7.2, 7.5, 8.05), 30, .8);   // hand to the brim
      }
      var tilt = (w ? 2 * Math.sin(4 * Math.PI * w.p) : 0) + 3 * near - 10 * watch + (GU ? 9 * down - 14 * glance - 6 * recoil : 5 * B.win(t, 7.3, 7.55, 7.7, 8.0));   // looks up at what he started, a nod with the hat tip
      var P = { hip: hp, sh: sh, sa: sa, head: hc, tilt: tilt, ff: fa, fb: fb, A1: A1, A2: A2, bow: [-2 - near, 0], shadow: 30, ground: gy + 2, shadowX: hip };
      for (var n in tw) if (n !== 's1' && n !== 's2' || w) P[n] = tw[n];
      var r = who.pose(P), G = B.grip(r.k2, HL, GRIP);
      hh.setAttribute('x1', r.h2[0].toFixed(1)); hh.setAttribute('y1', r.h2[1].toFixed(1)); hh.setAttribute('x2', G.end[0].toFixed(1)); hh.setAttribute('y2', G.end[1].toFixed(1));
      hd.setAttribute('transform', 'translate(' + G.end[0].toFixed(1) + ' ' + G.end[1].toFixed(1) + ') rotate(' + (90 - G.ang).toFixed(1) + ')');
      fig(f, wo, u1);
      spark.setAttribute('transform', 'translate(' + TAP[0].toFixed(1) + ' ' + (TAP[1] - 2).toFixed(1) + ') scale(' + (hit * 1.2) + ')'); spark.setAttribute('opacity', hit > 0 ? 1 : 0);
    }
    return { draw: draw, still: TD, end: TD + (TURN + offN(u1) / WALKHZ + .2) / FAST, spin: true };
  }

  // ------------------------------------------------------------------ Engineering: he knocks a stuck waterwheel loose
  // The wheel is the Engineering mark, drawn solid in currentColor (the page's blue). One overhand blow on a paddle: the wheel
  // lurches, nearly stops, then keeps turning slowly for as long as the page is open. Reduced motion: the wheel at rest.
  function engineering(svg) {
    var C = [300, 54], RO = 38, RI = 31, PR = 45, NP = 12, WS = 20, TR = 2.6, KICK = 90, KR = 4, CC = 'currentColor';
    // the struck paddle sits at 195 deg (left, a little up); the hammer comes down on its top face near the tip
    var PA = 195 * Math.PI / 180, TAP = [C[0] + 41 * Math.cos(PA) + 4 * Math.cos(PA - Math.PI / 2), C[1] + 41 * Math.sin(PA) + 4 * Math.sin(PA - Math.PI / 2)];
    // angle in degrees, negative = anticlockwise (the blow pushes the left side down): a decaying lurch plus a slow ramp to WS deg/s
    function angle(t) {
      var s = t - BLOW_HIT; if (s <= 0) return 0;
      var u = Math.min(s / TR, 1), ramp = s < TR ? TR * (u * u * u - u * u * u * u / 2) : TR / 2 + (s - TR);
      return -(KICK / KR * (1 - Math.exp(-KR * s)) + WS * ramp);
    }
    return blowScene(svg, { TAP: TAP, prop: function (svg) {
      var wheel = B.el('g', { transform: 'translate(' + C[0] + ' ' + C[1] + ')' }, svg), rot = B.el('g', {}, wheel);
      for (var i = 0; i < NP; i++) B.el('rect', { x: RI, y: -4, width: PR - RI, height: 8, rx: 1.5, fill: CC, transform: 'rotate(' + (15 + 360 * i / NP) + ')' }, rot);   // paddles
      B.el('circle', { r: (RO + RI) / 2, fill: 'none', stroke: CC, 'stroke-width': RO - RI + 1 }, rot);   // a solid rim
      for (i = 0; i < 8; i++) { var s = i * Math.PI / 4; B.el('line', { x1: 7 * Math.cos(s), y1: 7 * Math.sin(s), x2: RI * Math.cos(s), y2: RI * Math.sin(s), stroke: CC, 'stroke-width': 2.8, 'stroke-linecap': 'round' }, rot); }
      B.el('circle', { r: 8, fill: CC }, rot);
      for (i = 0; i < 4; i++) { var b = i * Math.PI / 2 + Math.PI / 4; B.el('circle', { cx: 4.4 * Math.cos(b), cy: 4.4 * Math.sin(b), r: 1.1, fill: '#fff' }, rot); }
      var stand = B.el('g', { stroke: CC, 'stroke-width': 3.6, 'stroke-linecap': 'round', fill: 'none' }, svg);   // the near A-frame, in front
      B.el('path', { d: 'M' + (C[0] - 20) + ' ' + GY + ' L' + C[0] + ' ' + C[1] + ' L' + (C[0] + 20) + ' ' + GY + ' M' + (C[0] - 12.5) + ' 88 H' + (C[0] + 12.5) }, stand);
      B.el('circle', { cx: C[0], cy: C[1], r: 3.2, fill: '#fff', 'stroke-width': 2 }, stand);
      return function (t) { rot.setAttribute('transform', 'rotate(' + angle(t).toFixed(2) + ')'); };
    } });
  }

  // ------------------------------------------------------------------ Research: he knocks the stuck stopper on a still
  // A glass still in currentColor (the page's founder purple): a round flask on a ring over a burner, a side arm into a slanted
  // condenser, a conical flask catching the drip. One tap on the cork: the flask starts to bubble, the condenser drips, and the
  // conical flask slowly fills for as long as the page is open. Everything is a pure function of time. Reduced motion: the still.
  // Now and then (about one play in five) the tap is one too many: the still blows apart (flash, smoke, shards, the cork flies,
  // a puddle; the burner carries on). He jumps back, looks at the mess, rubs his neck, glances round, kicks a shard out of sight
  // and speed-walks off (blowScene's guilty mode). ?lab=boom / ?lab=calm force one (even under reduced motion, which then shows the aftermath still); otherwise reduced motion and ?eyes=1 get calm.
  function research(svg, opt) {
    var CC = 'currentColor', FX = 259, FY = 72, FR = 13, CA = 27 * Math.PI / 180, C0 = [270, 46], CLEN = 66;
    var OUT = [C0[0] + CLEN * Math.cos(CA), C0[1] + CLEN * Math.sin(CA)];   // where the drip leaves the condenser
    var TAP = [FX, 34];   // the top of the cork in the flask's neck
    function along(d, n) { return [C0[0] + d * Math.cos(CA) - n * Math.sin(CA), C0[1] + d * Math.sin(CA) + n * Math.cos(CA)]; }   // a point on the condenser, n across it
    function pt(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
    var NECK = [325, 333, 79, 88], BASE = [316.5, 341.5, 106.5];   // the conical flask: neck x0, x1, top, shoulder; base x0, x1, y
    function side(y) { var k = (y - NECK[3]) / (BASE[2] - NECK[3]); return [NECK[0] + (BASE[0] - NECK[0]) * k, NECK[1] + (BASE[1] - NECK[1]) * k]; }
    var q = /[?&]lab=(boom|calm)/.exec(location.search), quiet = /[?&]eyes=1/.test(location.search) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var BOOM = opt && opt.boom != null ? !!opt.boom : q ? q[1] === 'boom' : !quiet && Math.random() < .2;   // opt.boom: a caller that must know (the /engineering/builder/ filmstrips)
    return blowScene(svg, { TAP: TAP, guilty: BOOM, prop: function (svg) {
      var line = { stroke: CC, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, GL = { fill: '#fff', 'fill-opacity': .75, stroke: CC, 'stroke-width': 2.2, 'stroke-linejoin': 'round' };
      var par = svg;
      function el(tag, a, base) { var o = {}, k; for (k in base || {}) o[k] = base[k]; for (k in a) o[k] = a[k]; return B.el(tag, o, par); }
      // the burner and its flame, under a ring on a tripod (these survive the bang)
      var flame = el('path', { d: 'M0 0 C-3 -2 -2.5 -5 0 -9 C2.5 -5 3 -2 0 0 Z', fill: '#F5B800' });
      el('rect', { x: FX - 2.5, y: 95, width: 5, height: 9, fill: CC });
      el('rect', { x: FX - 8, y: 104, width: 16, height: 4, rx: 1.5, fill: CC });
      el('path', { d: 'M' + (FX - 12) + ' 108 L' + (FX - 8) + ' 87 M' + (FX + 12) + ' 108 L' + (FX + 8) + ' 87 M' + (FX - 10) + ' 87 H' + (FX + 10), fill: 'none' }, line);
      var still = par = B.el('g', {}, svg);   // all the glass, in one group so the bang can take it away
      // the condenser: a water jacket round an inner tube, with the hose stubs; then the side arm and the round flask over it
      el('line', { x1: C0[0], y1: C0[1], x2: OUT[0], y2: OUT[1], fill: 'none' }, line);
      var j0 = along(7, -5), j1 = along(57, -5), j2 = along(57, 5), j3 = along(7, 5);
      el('path', { d: 'M' + pt(j0) + ' L' + pt(j1) + ' L' + pt(j2) + ' L' + pt(j3) + ' Z' }, GL);
      el('line', { x1: along(7, 0)[0], y1: along(7, 0)[1], x2: along(57, 0)[0], y2: along(57, 0)[1], 'stroke-opacity': .55 }, line);
      el('path', { d: 'M' + pt(along(13, 5)) + ' L' + pt(along(13, 10)) + ' M' + pt(along(51, -5)) + ' L' + pt(along(51, -10)), fill: 'none' }, line);
      el('path', { d: 'M' + (FX + 3) + ' 46 H' + C0[0], fill: 'none' }, line);
      var hw = Math.sqrt(FR * FR - 9), ny = (FY - hw).toFixed(2);   // hw: half the body's width 3 off its centre, so the 6-wide neck meets it at ny
      el('path', { d: 'M' + (FX - 3) + ' ' + ny + ' V40 H' + (FX + 3) + ' V' + ny + ' A' + FR + ' ' + FR + ' 0 1 1 ' + (FX - 3) + ' ' + ny + ' Z' }, GL);
      el('path', { d: 'M' + (FX - hw).toFixed(2) + ' ' + (FY + 3) + ' A' + FR + ' ' + FR + ' 0 0 0 ' + (FX + hw).toFixed(2) + ' ' + (FY + 3) + ' Z', fill: CC, 'fill-opacity': .35 });   // the liquid below FY + 3
      var bubbles = [];
      for (var i = 0; i < 4; i++) bubbles.push(el('circle', { r: 1, fill: '#fff', stroke: CC, 'stroke-width': .8, opacity: 0 }));
      el('rect', { x: FX - 4, y: 34, width: 8, height: 7, rx: 1.5, fill: '#7A5A2E' });   // the cork he taps
      // the conical flask and what collects in it
      var pool = el('path', { fill: CC, 'fill-opacity': .35, d: '' });
      el('path', { d: 'M' + NECK[0] + ' ' + NECK[2] + ' V' + NECK[3] + ' L' + BASE[0] + ' ' + BASE[2] + ' Q' + (BASE[0] - .5) + ' 108 ' + (BASE[0] + 2) + ' 108 H' + (BASE[1] - 2) + ' Q' + (BASE[1] + .5) + ' 108 ' + BASE[1] + ' ' + BASE[2] + ' L' + NECK[1] + ' ' + NECK[3] + ' V' + NECK[2], fill: 'none' }, line);
      var drop = el('circle', { r: 1.6, fill: CC, opacity: 0 });
      var X = [-6, 3, -1, 6], PER = .8, LAG = 1.2;
      function calm(t, s) {
        var on = s > 0 ? B.ease(s / 1.2) : 0;
        for (var i = 0; i < 4; i++) {   // bubbles rise through the liquid once it is going
          var p = s * 1.3 + i * .25; p -= Math.floor(p);
          bubbles[i].setAttribute('cx', (FX + X[i] + .8 * Math.sin(9 * p + i)).toFixed(1)); bubbles[i].setAttribute('cy', (FY + 12 - 9 * p).toFixed(1));
          bubbles[i].setAttribute('r', (.7 + .7 * p).toFixed(2)); bubbles[i].setAttribute('opacity', (on * (p < .85 ? 1 : 0)).toFixed(2));
        }
        var lvl = BASE[2] - (s > LAG ? 15 * (1 - Math.exp(-(s - LAG) / 40)) : 0), a = side(lvl);   // fills slowly, never quite to the shoulder
        pool.setAttribute('d', s > LAG ? 'M' + a[0].toFixed(2) + ' ' + lvl.toFixed(2) + ' H' + a[1].toFixed(2) + ' L' + BASE[1] + ' ' + BASE[2] + ' H' + BASE[0] + ' Z' : '');
        if (s <= LAG) { drop.setAttribute('opacity', 0); return; }
        var u = (s - LAG) / PER; u -= Math.floor(u);
        if (u < .45) { var k = u / .45; drop.setAttribute('cx', OUT[0].toFixed(1)); drop.setAttribute('cy', (OUT[1] + 1.5 + (lvl - OUT[1] - 1.5) * k * k).toFixed(1)); drop.setAttribute('r', 1.6); }
        else { drop.setAttribute('cx', OUT[0].toFixed(1)); drop.setAttribute('cy', (OUT[1] + 1.5).toFixed(1)); drop.setAttribute('r', (1.6 * (u - .45) / .55).toFixed(2)); }   // the next drop forms at the tip
        drop.setAttribute('opacity', 1);
      }
      function flicker(t, on) { flame.setAttribute('transform', 'translate(' + FX + ' 95) scale(' + (1 + .08 * Math.sin(11 * t)).toFixed(3) + ' ' + (1 + .15 * Math.sin(7 * t) + .25 * on).toFixed(3) + ')'); }
      if (!BOOM) return function (t) { var s = t - BLOW_HIT; flicker(t, s > 0 ? B.ease(s / 1.2) : 0); calm(t, s); };

      // ---- the bang. Every piece flies on a fixed path (seeded, so every play of it looks the same), skids a little and stops.
      par = B.el('g', { visibility: 'hidden' }, svg);
      var fx = par, GR = 420, GROUND = GY - 1.5, KT = 6.6, R = 11;
      function rnd() { R = (R * 16807) % 2147483647; return R / 2147483647; }
      function fly(o, tau) {   // [x, y, turn] at tau seconds after the bang
        var tl = (-o.vy + Math.sqrt(o.vy * o.vy + 2 * GR * (GROUND - o.y))) / GR;
        if (tau < tl) return [o.x + o.vx * tau, o.y + o.vy * tau + .5 * GR * tau * tau, o.w * tau];
        return [o.x + o.vx * tl + o.vx * .12 * (1 - Math.exp(-(tau - tl) / .12)), GROUND, o.w * tl];
      }
      var puddle = el('ellipse', { cx: FX + 6, cy: GY, rx: 0, ry: 2.2, fill: CC, 'fill-opacity': .3 });
      var SRC = [[FX + 3, 70], [FX - 7, 64], [FX + 8, 76], [FX, 82], [FX - 1, 50], along(14, 0), along(30, 3), along(44, -3), along(56, 0), [329, 84], [321, 100], [337, 98]];
      var shards = SRC.map(function (p) {
        var s = 2.4 + 2.4 * rnd(), o = { x: p[0], y: p[1], vx: -30 + 130 * rnd(), vy: -160 + 100 * rnd(), w: 700 * (rnd() - .5) };
        o.el = el('path', { d: 'M0 ' + (-s).toFixed(1) + ' L' + s.toFixed(1) + ' ' + (.7 * s).toFixed(1) + ' L' + (-.8 * s).toFixed(1) + ' ' + (.5 * s).toFixed(1) + ' Z', fill: '#fff', stroke: CC, 'stroke-width': 1.3, 'stroke-linejoin': 'round' });
        return o;
      });
      shards[0].vx = -42; shards[0].vy = -60;   // the one that lands by his front foot: he kicks it at KT
      var splash = [];
      for (i = 0; i < 6; i++) splash.push({ x: FX + 4 * (rnd() - .5), y: 72, vx: 120 * (rnd() - .5), vy: -120 + 60 * rnd(), w: 0, el: el('circle', { r: 1.5, fill: CC, 'fill-opacity': .6 }) });
      var cork = { x: FX, y: 37, vx: 40, vy: -170, w: 900, el: el('rect', { x: -4, y: -3.5, width: 8, height: 7, rx: 1.5, fill: '#7A5A2E' }) };
      var flash = el('circle', { cx: FX + 14, cy: 58, r: 0, fill: '#F5B800', opacity: 0 });
      var smoke = [];
      for (i = 0; i < 5; i++) smoke.push({ x: FX + 4 + 34 * (rnd() - .3), y: 52 + 22 * rnd(), el: el('circle', { r: 0, fill: '#9A9A9A', opacity: 0 }) });
      function place(o, p) { o.el.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + p[2].toFixed(0) + ')'); }
      return function (t) {
        var s = t - BLOW_HIT;
        flicker(t, 0);
        if (s < 0) { still.setAttribute('visibility', 'visible'); fx.setAttribute('visibility', 'hidden'); calm(t, s); return; }
        still.setAttribute('visibility', 'hidden'); fx.setAttribute('visibility', 'visible');
        shards.forEach(function (o, i) {
          var p = fly(o, s);
          if (i === 0 && t > KT) { var k = 1 - Math.exp(-(t - KT) / .3); p[0] += 60 * k; p[1] -= 6 * Math.sin(Math.PI * Math.min((t - KT) / .35, 1)); p[2] += 540 * k; }   // kicked away to the right
          place(o, p);
        });
        place(cork, fly(cork, s));
        splash.forEach(function (o) { var p = fly(o, s); place(o, p); o.el.setAttribute('visibility', p[1] < GROUND ? 'visible' : 'hidden'); });
        puddle.setAttribute('rx', (24 * B.ease((s - .3) / .7)).toFixed(1));
        var f = Math.max(0, 1 - s / .22);
        flash.setAttribute('r', (8 + 34 * (1 - f)).toFixed(1)); flash.setAttribute('opacity', (.85 * f).toFixed(2));
        smoke.forEach(function (o, i) {
          var u = Math.max(0, s - .04 * i);
          o.el.setAttribute('cx', (o.x + 6 * u).toFixed(1)); o.el.setAttribute('cy', (o.y - 14 * u).toFixed(1));
          o.el.setAttribute('r', (5 + 13 * B.ease(u / 1.2)).toFixed(1)); o.el.setAttribute('opacity', (.5 * Math.max(0, 1 - u / 1.8)).toFixed(2));
        });
      };
    } });
  }

  var scenes = { wilderness: wilderness, shortless: shortless, scrollometer: scrollometer, engineering: engineering, research: research };
  B.makers = scenes;   // the scene factories, for a page that draws its own frames (the filmstrips on /engineering/builder/)
  Array.prototype.forEach.call(document.querySelectorAll('svg.app-stage'), function (svg) {
    var mk = scenes[svg.getAttribute('data-scene')]; if (!mk) return;
    var s = mk(svg), handle = null;
    B.scenes[svg.getAttribute('data-scene')] = s.draw;
    // a scene with s.spin keeps drawing past its end (the waterwheel keeps turning while on screen); B.play pauses it off screen
    // A spin scene keeps its own clock: B.play restarts at 0 each time the stage comes back on screen, so only the time that
    // passed on screen and unpaused is added (it resumes, never replays). ready: B.play's first call is the still frame.
    var acc = 0, prev = 0, ready = false, paused = false;
    function frame(t) { if (s.spin && ready) { var dt = t < prev ? t : t - prev; prev = t; if (!paused) { acc += dt; s.draw(acc); } return; } s.draw(Math.min(t, s.end)); if (t > s.end && handle && handle.stop) handle.stop(); }
    handle = B.play(svg, frame, { loop: 0, still: s.still == null ? s.end : s.still }); ready = true;
    // A scene that keeps moving gets a pause button (WCAG 2.2.2), only when it really plays: not under reduced motion or ?eyes=1
    var wrap = svg.parentNode, still = /[?&]eyes=1/.test(location.search) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (s.spin && !still && wrap && wrap.classList && wrap.classList.contains('scene-wrap')) {
      var btn = document.createElement('button'), PAUSE = '<path d="M7 5v14M17 5v14"/>', PLAY = '<path d="M7 4l13 8-13 8z"/>';
      btn.type = 'button'; btn.className = 'scene-pause';
      var show = function () { btn.setAttribute('aria-label', paused ? 'Play the animation' : 'Pause the animation'); btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + (paused ? PLAY : PAUSE) + '</svg>'; };
      btn.addEventListener('click', function () { paused = !paused; show(); });
      show(); wrap.appendChild(btn);
    }
  });
})();
