/* The living picture's Builder and his chores. He tips his hat at the workshop door and strolls out to the campfire. On the way he
   stops where the scene row asks (data-acts, e.g. "feed:8,water:9,log:11": chore and the stride it happens at): scatters feed for the
   chickens, waters the garden (a flower comes up), picks up a log. At the camp he lays the log down and waves with his far arm (a near
   arm raised in side view crosses his face; mascot LESSONS "Arms that look right"), turns round and walks home. With a
   door (data-door, the workshop's x) he goes in: the door opens on a lit room, he ducks under the frame (he is taller than it), it
   shuts, and a little later he ducks out again and the loop starts over. Without data-acts the
   log waits at the door and he does not stop on the way. Everything is a pure function of time. Planted feet: the walk is the
   about-page gait (heel-to-toe roll, the swing foot leaving and landing at ground speed); every stop is a whole number of strides, so
   it lands on the standing pose exactly.
   Canonical source: brand/world/world.js; build.mjs copies it into the site. Needs builder-lite.js.
   Review: ?worldT=20 freezes him at second 20. */
(function () {
  var B = window.BuilderLite, g = document.getElementById('w-builder');
  if (!B || !g) return;
  var X0 = +g.getAttribute('data-x0'), GY = +g.getAttribute('data-y'), K = +g.getAttribute('data-k'), X1 = +g.getAttribute('data-x1');
  var who = B.create(g);
  var CYC = 80, A = 20, N = X1 ? Math.max(1, Math.round((X1 - X0) / (CYC * K))) : 19, TC = .68, TW = N * TC, DIST = N * CYC * K;   // strides of 80 units, .68 s each, as many whole ones as reach the stop the scene asks for (data-x1)
  var TIP = 3.4, DUR = { feed: 4.2, water: 7, log: 3, camp: 7.4 }, at = {}, HOLDS = [], WALKS = [];
  (function () {   // the timetable: holds (chores at a stop, m = strides out) and the walks between them
    var acts = (g.getAttribute('data-acts') || 'log:0').split(',').map(function (a) { a = a.split(':'); return { k: a[0], m: +a[1] }; }).sort(function (a, b) { return a.m - b.m; });
    var t = 0, m = 0;
    function hold(k, d) { at[k] = { t: t, m: m }; HOLDS.push([t, t + d, m]); t += d; }
    hold('tip', TIP);
    acts.concat([{ k: 'camp', m: N }]).forEach(function (a) {
      if (a.m > m) { WALKS.push([t, t + (a.m - m) * TC, m, a.m]); t += (a.m - m) * TC; m = a.m; }
      hold(a.k, DUR[a.k]);
    });
  })();
  var T2 = at.camp.t, T3 = T2 + DUR.camp, DOOR = g.getAttribute('data-door') == null ? null : +g.getAttribute('data-door'), IN = DOOR == null ? 0 : 4,   // IN: strides from his spot by the door to out of sight behind the wall
    T4 = T3 + TW + IN * TC, TX = T4 + 1.4, T5 = IN ? TX + IN * TC : T4, LOOP = T5 + (IN ? .6 : 1.2), LG = at.log, PICK = LG.t + 1.4, LAY = T2 + 1.7;
  WALKS.push([T3, T4, 0, N + IN]); if (IN) { HOLDS.push([T4, TX, -IN]); WALKS.push([TX, T5, -IN, 0]); } HOLDS.push([T5, LOOP, 0]);
  var STAND1 = { a: 7, f: 30 }, STAND2 = { a: -5, f: 26 }, UP = { a: 100, f: 60 };   // the far arm up and out in front, the hand clear of the head and hat
  var HOLD = { a: 8, f: 40 }, LOGL = 15, LOGR = 4, REACH = 46, DIP = 30;   // near arm carries the log by his side at hip height (30 long); he lays it REACH ahead of his hip at the stop
  var LOGC = '#C9A46A', INK = '#1A1A1A', RAD = Math.PI / 180;
  var HAT0 = 'scale(.88) translate(0 170)', hatEl = null;   // the hat group inside his head (builder-lite.js), tipped by rotating it about the brim
  (function () { var r = who.root, i, h, c; for (i = 0; i < r.children.length; i++) if (r.children[i].tagName === 'g') h = r.children[i]; if (h) for (i = 0; i < h.children.length; i++) { c = h.children[i]; if (c.tagName === 'g') hatEl = c; } })();
  function mkLog(parent, before) {   // a log lying level: ink outline, tan wood, one ring on the end
    var e = B.el('g', {}, null);
    B.el('line', { x1: -LOGL, y1: 0, x2: LOGL, y2: 0, stroke: INK, 'stroke-width': 2 * LOGR + 2, 'stroke-linecap': 'round' }, e);
    B.el('line', { x1: -LOGL, y1: 0, x2: LOGL, y2: 0, stroke: LOGC, 'stroke-width': 2 * LOGR - 1, 'stroke-linecap': 'round' }, e);
    B.el('circle', { cx: LOGL - 1, cy: 0, r: 1.6, fill: 'none', stroke: INK, 'stroke-width': 1.2 }, e);
    if (before) parent.insertBefore(e, before); else parent.appendChild(e);
    return e;
  }
  var logHeld = mkLog(g), logDown = mkLog(g.parentNode, g), logDoor = mkLog(g.parentNode, g);
  logHeld.setAttribute('data-log', 'held'); logDown.setAttribute('data-log', 'down'); logDoor.setAttribute('data-log', 'door');   // the bench reads the drawn logs by these
  function r1(v) { return Math.round(v * 10) / 10; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function rnd(i) { var v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }   // a fixed spread for drops and grains: same i, same number
  function parked(m, dx, dy) { return 'translate(' + r2(X0 + (m * CYC + dx) * K) + ' ' + r2(GY + dy * K) + ') scale(' + K + ')'; }   // his own units, dx ahead of his hip at stop m

  // the workshop door: a lit room behind a panel hinged on the left. He is drawn only right of the frame or through the opening,
  // so the wall hides whatever is past it; that is why he has to duck.
  // Against the black wall he gets a thin paper outline (an SVG filter, on only while he is there).
  var DW = 16, DH = 56, room, panel, halo, rimmed, lit = false;
  if (IN) {
    var arch = 'M-16 0 L-16 -56 C-16 -64 16 -64 16 -56 L16 0 Z', spot = { transform: 'translate(' + DOOR + ' ' + GY + ')' };
    var dg = B.el('g', spot, null), shop = g.ownerSVGElement.querySelector && g.ownerSVGElement.querySelector('.wo[data-k="about"]');
    if (shop) shop.appendChild(dg); else g.parentNode.insertBefore(dg, g);   // part of the workshop's link: hovers, dims and clicks with it
    room = B.el('path', { d: arch, fill: '#FBE7A1', stroke: INK, 'stroke-width': 2 }, dg);
    panel = B.el('g', {}, dg);
    B.el('path', { d: arch, fill: '#3B3A37', stroke: INK, 'stroke-width': 2 }, panel); B.el('circle', { cx: 9, cy: -25, r: 1.8, fill: '#F5B800', stroke: INK, 'stroke-width': 1 }, panel);
    var cp = B.el('clipPath', { id: 'w-door-clip' }, g.parentNode), seen = B.el('g', { 'clip-path': 'url(#w-door-clip)' }, null);
    B.el('path', { d: 'M' + (DOOR + DW) + ' 0 H3000 V1000 H' + (DOOR + DW) + ' Z M' + (DOOR - DW) + ' ' + (GY + 6) + ' V' + (GY - DH) + ' C' + (DOOR - DW) + ' ' + (GY - 64) + ' ' + (DOOR + DW) + ' ' + (GY - 64) + ' ' + (DOOR + DW) + ' ' + (GY - DH) + ' V' + (GY + 6) + ' Z' }, cp);
    var ft = B.el('filter', { id: 'w-halo', filterUnits: 'userSpaceOnUse', x: DOOR - 120, y: GY - 130, width: 300, height: 150 }, g.parentNode);
    B.el('feMorphology', { 'in': 'SourceAlpha', operator: 'dilate', radius: 1.3, result: 'fat' }, ft); halo = B.el('feFlood', { 'flood-color': '#F4F3F0', 'flood-opacity': 0 }, ft);
    B.el('feComposite', { in2: 'fat', operator: 'in', result: 'rim' }, ft);
    var fm = B.el('feMerge', {}, ft); B.el('feMergeNode', { 'in': 'rim' }, fm); B.el('feMergeNode', { 'in': 'SourceGraphic' }, fm);
    g.parentNode.insertBefore(seen, g);   // he moves into this group once every prop has been placed around him (below)
  }
  function drawDoor(t, hx) {
    if (!IN) return;
    var rim = t < T3 ? 0 : 1 - B.ease((hx - 68) / 22);
    if (rim > 0 !== lit) { lit = rim > 0; if (lit) rimmed.setAttribute('filter', 'url(#w-halo)'); else rimmed.removeAttribute('filter'); }
    if (lit) halo.setAttribute('flood-opacity', r2(rim));
    var th = T4 - IN * TC, open = B.win(t, th - 1.2, th - .5, T4 - .6, T4) + B.win(t, TX, TX + .6, T5 - .65 * TC, T5 + .2);
    panel.setAttribute('transform', 'translate(-16 0) scale(' + r2(1 - .86 * open) + ' 1) translate(16 0)');
  }

  // feed: two handfuls from the hip, thrown to the hens in front of the lane
  var FD = at.feed, THROW = [1.15, 2.75], POCKET = { a: -24, f: 74 }, TOSS = { a: 58, f: 14 }, GRAINS = 9, grains = [];
  // water: the can waits by the bed (its grip CANH above the ground), is lifted, tipped and put back; the flower comes up where the water lands
  var WT = at.water, CANH = 31, GOT = 1.4, PUT = 5.9, POUR = { a: 40, f: 30 }, RAIN = [3.05, 4.75], EVERY = .045, NDROP = 14, FALL = 420, drops = [], canHeld, canDown, bloom, stem, flower, FLX = 96, SOIL = -28;
  function mkCan(parent, before) {
    var e = B.el('g', {}, null), o = { stroke: INK, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
    function pt(d, fill) { var a = { d: d, fill: fill }; for (var k in o) a[k] = o[k]; B.el('path', a, e); }
    pt('M9 25 L25 9', 'none'); pt('M21 6 L29 13', 'none');                    // spout and rose
    pt('M-9 10 C-9 -4 9 -4 9 10', 'none');                                       // the handle he holds, origin at its top
    pt('M-11 10 L11 10 L11 30 L-11 30 Z', '#7FA7B8');
    if (before) parent.insertBefore(e, before); else parent.appendChild(e);
    return e;
  }
  if (WT) {
    bloom = B.el('g', { transform: parked(WT.m, FLX, SOIL) }, null); g.parentNode.insertBefore(bloom, g);
    stem = B.el('path', { d: 'M0 2 L0 -26 M0 -8 C-8 -10 -10 -16 -10 -18 M0 -12 C8 -14 10 -20 10 -22', fill: 'none', stroke: '#4F7A4A', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, bloom);
    flower = B.el('g', {}, bloom);
    for (var pi = 0; pi < 6; pi++) B.el('circle', { cx: r1(7.5 * Math.cos(pi * Math.PI / 3)), cy: r1(7.5 * Math.sin(pi * Math.PI / 3)), r: 5, fill: '#F5B800', stroke: INK, 'stroke-width': 1.8 }, flower);
    B.el('circle', { r: 5, fill: '#7A4A24', stroke: INK, 'stroke-width': 1.8 }, flower);
    canDown = mkCan(g.parentNode, g); canDown.setAttribute('data-can', 'down'); canDown.setAttribute('transform', parked(WT.m, REACH, -CANH));
    canHeld = mkCan(g); canHeld.setAttribute('data-can', 'held');
    var wet = B.el('g', { transform: parked(WT.m, 0, 0) }, g.parentNode);
    for (var di = 0; di < NDROP; di++) drops.push(B.el('line', { stroke: '#4F93B3', 'stroke-width': 4, 'stroke-linecap': 'round', display: 'none' }, wet));
  }
  if (FD) {
    var seed = B.el('g', { transform: parked(FD.m, 0, 0) }, g.parentNode);
    for (var gi = 0; gi < GRAINS * THROW.length; gi++) grains.push(B.el('circle', { r: 2.6, fill: '#B07A22', display: 'none' }, seed));
  }
  if (IN) { rimmed = B.el('g', {}, seen); rimmed.appendChild(g); }
  function drawFeed(t) {   // each grain leaves the hand at the throw, falls to its own spot, lies there and is gone a few seconds later
    if (!FD) return;
    var h = B.fk([3, -115], B.mixA(POCKET, { a: TOSS.a + 8, f: TOSS.f }, B.ease(.7))).h;   // where the hand is at the let-go, .28 s into the .4 s throw
    grains.forEach(function (e, i) {
      var s = t - FD.t - THROW[Math.floor(i / GRAINS)] - .012 * (i % GRAINS), ground = 58 + 26 * rnd(i), x1 = h[0] + 14 + 42 * rnd(i + 50), v0 = -70, G = 520;
      var tf = (-v0 + Math.sqrt(v0 * v0 + 2 * G * (ground - h[1]))) / G, u = Math.min(s / tf, 1), life = 4.5 + 3 * rnd(i + 90);
      if (s < 0 || s > life) { e.setAttribute('display', 'none'); return; }
      var y = u < 1 ? h[1] + v0 * s + .5 * G * s * s : ground;
      e.setAttribute('display', ''); e.setAttribute('cx', r1(B.lerp(h[0], x1, u))); e.setAttribute('cy', r1(y)); e.setAttribute('opacity', r2(1 - B.ease((s - life + .5) / .5)));
    });
  }
  function drawWater(t, rose) {   // rose: where the water leaves the tipped can (his units from the stop)
    if (!WT) return;
    var s = t - WT.t, n = Math.floor((s - RAIN[0]) / EVERY), i;
    drops.forEach(function (e) { e.setAttribute('display', 'none'); });
    if (rose) for (i = Math.max(0, n - NDROP + 1); i <= n; i++) {
      var te = RAIN[0] + i * EVERY; if (te > RAIN[1]) break;
      var a = s - te, vx = 70 + 34 * rnd(i), x = rose[0] + vx * a, y = rose[1] + 5 * (rnd(i + 7) - .5) + .5 * FALL * a * a;
      if (y > SOIL) continue;
      var e = drops[i % NDROP]; e.setAttribute('display', ''); e.setAttribute('x1', r1(x)); e.setAttribute('y1', r1(y)); e.setAttribute('x2', r1(x - vx * .02)); e.setAttribute('y2', r1(y - Math.max(FALL * a * .02, 1)));
    }
    var fade = 1 - B.ease((t - (LOOP - 1)) / .8), up = B.ease((s - 3.5) / 2.2), open = B.ease((s - 5) / 1.1), sway = 3 * Math.sin(t * 1.7) * open;
    bloom.setAttribute('display', up > 0 && fade > 0 ? '' : 'none'); bloom.setAttribute('opacity', r2(fade));
    stem.setAttribute('transform', 'rotate(' + r2(sway) + ') scale(' + r2(.4 + .6 * up) + ' ' + r2(up) + ')');
    flower.setAttribute('transform', 'rotate(' + r2(sway) + ') translate(0 ' + r2(-30 * up) + ') scale(' + r2(open) + ')');
  }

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

  // where he is: x of the group (world units), facing (+1 right), strides walked p, walk weight w
  function where(t) {
    for (var i = 0; i < WALKS.length; i++) {
      var W = WALKS[i]; if (t < W[0] || t >= W[1]) continue;
      var home = W[0] === T3, p = W[2] + (t - W[0]) / TC;
      return { x: home ? X0 + DIST : X0, dir: home ? -1 : 1, p: p, w: Math.min(B.ease((p - W[2]) / .5), 1 - B.ease((p - W[3] + .5) / .5)) };   // start and stop over half a stride
    }
    for (i = 0; i < HOLDS.length; i++) if (t < HOLDS[i][1]) break;
    return { x: X0, dir: 1, p: HOLDS[Math.min(i, HOLDS.length - 1)][2], w: 0 };
  }

  function draw(t) {
    t = ((t % LOOP) + LOOP) % LOOP;
    var s = where(t), rw = s.w, p = s.p, hu = p * CYC, br = Math.sin(t * 2 * Math.PI / 4) * (1 - rw);
    var out = t >= T2 && t < T3, sl = t - LG.t, door = sl > 0 && sl < DUR.log, carry = t >= PICK && t < LAY;   // the log is in his near fist from the lift until he lays it down at the camp
    var sw = WT ? t - WT.t : -1, sf = FD ? t - FD.t : -1, can = sw >= GOT && sw < PUT, wet = sw > 0 && sw < DUR.water, fed = sf > 0 && sf < DUR.feed;
    var c = out ? B.win(t, T2 + .4, T2 + 1.4, T2 + 3.0, T2 + 3.9) : door ? B.win(sl, .3, 1.2, 2.0, 2.9) : wet ? B.win(sw, .3, 1.2, 1.7, 2.5) + B.win(sw, 4.9, 5.7, 6.1, 6.9) : 0;   // crouch
    var l = out ? B.win(t, T2 + .8, T2 + 1.6, T2 + 2.3, T2 + 3.0) : door ? B.win(sl, .5, 1.2, 1.7, 2.5) : wet ? B.win(sw, .5, 1.2, 1.6, 2.4) + B.win(sw, 5, 5.7, 6.1, 6.8) : 0;   // near hand down to the log or the can
    var tw = t < TIP ? B.win(t, .8, 1.5, 2.6, 3.2) : 0, th = t < TIP ? B.win(t, 1.3, 1.7, 2.3, 2.7) : 0;   // tip (empty hands): the far hand to the brim; the hat lifts and tilts, peak 2.0 s
    var pour = wet ? B.win(sw, 2.2, 3.0, 4.6, 5.2) : 0, peer = pour + (fed ? B.win(sf, .2, .8, 3.4, 4.1) : 0);   // peer: he looks down at what he is doing
    g.setAttribute('transform', 'translate(' + r1(s.x) + ' ' + GY + ') scale(' + (s.dir * K) + ' ' + K + ')');
    var fA = foot(p, rw), fB = foot(p + .5, rw), bob = 1.5 * Math.cos(4 * Math.PI * p) * rw;
    var hx = s.x + s.dir * hu * K - DOOR, dk = !IN ? 0 : B.ease((hx + 104) / 25) * (s.dir < 0 ? 1 - B.ease((hx - 54) / 48) : t >= T4 ? 1 - B.ease((hx - 38) / 50) : 0);   // duck: down before his head reaches the frame, up once his back is clear of it
    var up = out ? B.win(t, T2 + 4.0, T2 + 4.6, T2 + 6.2, T2 + 6.8) : 0, L = (3 + 45 * c + 63 * dk) * RAD, L0 = 3 * RAD;
    var hip = [hu - 6 * c - 8 * dk, -65 + bob + .6 * br + DIP * c + 21 * dk];
    var sh = [hip[0] + 3 + rw - 1.5 * up + 50 * (Math.sin(L) - Math.sin(L0)) + 4 * tw, hip[1] - 50 * Math.cos(L) + 50 * Math.cos(L0) - 50 + .4 * Math.cos(4 * Math.PI * p) * rw + 1.1 * br];
    var head = [sh[0] + 6 - 1.5 * up + 5 * c + 4 * tw + 5 * dk, sh[1] - 11 - .65 * bob - .4 * br + 3 * c + 2 * tw + 8 * dk];
    var tc = Math.cos(2 * Math.PI * p) * rw, tilt = 3 - 7 * up + 2 * Math.sin(4 * Math.PI * p) * rw + 6 * tw + 5 * c + 9 * peer + 15 * dk;
    var A1, A2 = B.mixA(STAND2, B.swing(p, 22, 4), rw);
    if (carry) A1 = { a: HOLD.a + 3 * Math.sin(4 * Math.PI * p) * rw + .8 * br, f: HOLD.f, w: 0 };
    else A1 = B.mixA(STAND1, B.swing(p + .5, 22, 4), rw);
    if (can) A1 = B.mixA({ a: HOLD.a + .8 * br, f: HOLD.f, w: 0 }, POUR, pour);
    if (fed) THROW.forEach(function (T) {   // hand back to the pocket, then a quick underarm throw that follows through and falls
      var d = sf - T;
      if (d > -1 && d <= -.28) A1 = B.mixA(A1, POCKET, B.ease((d + 1) / .55));
      else if (d > -.28 && d <= .12) A1 = B.mixA(POCKET, { a: TOSS.a + 8, f: TOSS.f }, B.ease((d + .28) / .4));
      else if (d > .12 && d < .6) A1 = B.mixA({ a: TOSS.a + 8, f: TOSS.f }, A1, B.ease((d - .12) / .48));
    });
    if (dk > 0) { A1 = B.mixA(A1, { a: 22 + 6 * tc, f: 72, w: 0 }, dk); A2 = B.mixA(A2, { a: 6 - 6 * tc, f: 78, w: 0 }, dk); }
    if (l > 0) A1 = B.mixA(A1, B.solve([sh[0] - 1.5 * tc, sh[1]], [hu + REACH, wet ? -CANH : -LOGR], 0), l, 30, .5);   // the hand follows the log down to where it lies (same solve before and after the let-go: both are l = 1 there)
    if (c > 0) A2 = B.mixA(STAND2, { a: -22, f: 40, w: 0 }, c);
    if (tw > 0) {   // far hand to the brim (lifted and tilted with the hat), by joint angle from rest
      var ht = tilt * RAD, bx = 24, by = -6 - 9 * th;
      var brim = [head[0] + bx * Math.cos(ht) - by * Math.sin(ht), head[1] + bx * Math.sin(ht) + by * Math.cos(ht)];
      A2 = B.mixA(STAND2, B.solve([sh[0] + 1.5 * tc, sh[1]], brim, -10), tw, 0, .8);
    }
    if (up > 0) {
      A2 = B.mixA(STAND2, UP, up, 40, .8);
      var ow = B.ease((up - .6) / .4), wv = (t - T2 - 4.6) * 2 * Math.PI * 1.4;   // the hand waves only once the arm is up, fading in and out with it
      A2 = { a: A2.a + 6 * ow * Math.sin(wv), f: A2.f + 22 * ow * (.5 + .5 * Math.sin(wv)), w: 0 };
    }
    if (hatEl) hatEl.setAttribute('transform', th > 0 ? 'translate(0 ' + r1(-9 * th) + ") rotate(" + r1(24 * th) + ' 20 -6) ' + HAT0 : HAT0);
    var R = who.pose({ hip: hip, sh: sh, head: head, tilt: tilt,
      hf: [hip[0] + 2.2 * tc, hip[1]], hb: [hip[0] - 2.2 * tc, hip[1]], s1: [sh[0] - 1.5 * tc, sh[1]], s2: [sh[0] + 1.5 * tc, sh[1]],
      ff: [hu + fA[0], fA[1]], fb: [hu + fB[0], fB[1]], ffa: fA[2], fba: fB[2], A1: A1, A2: A2, bow: [-1, 0], shadow: 30, ground: 1.5 });
    if (WT) {   // the can: in the near fist from the lift to the put-down, else standing where he found it
      var hc = R.k1.h, tl = 38 * pour, ct = Math.cos(tl * RAD), st = Math.sin(tl * RAD);
      canHeld.setAttribute('display', can ? '' : 'none'); canDown.setAttribute('display', can ? 'none' : '');
      if (can) canHeld.setAttribute('transform', 'translate(' + r2(hc[0]) + ' ' + r2(hc[1]) + ') rotate(' + r2(tl) + ')');
      drawWater(t, can ? [hc[0] - hu + 26 * ct - 11 * st, hc[1] + 26 * st + 11 * ct] : null);
    }
    drawFeed(t); drawDoor(t, hx);
    // the log: in the near fist while carried, then on the ground at the stop; it fades in at the start of the loop and out at the end (the loop's one reset: the camp log fades as the door log fades in, a picture-width apart)
    if (carry) {
      var hh = R.k1.h;
      logHeld.setAttribute('transform', 'translate(' + r2(hh[0]) + ' ' + r2(hh[1]) + ')');
      logHeld.setAttribute('display', ''); logDown.setAttribute('display', 'none'); logDoor.setAttribute('display', 'none');
    } else {
      logHeld.setAttribute('display', 'none');
      if (t < PICK) { logDoor.setAttribute('transform', 'translate(' + r2(X0 + (LG.m * CYC + REACH) * K) + ' ' + r2(GY - LOGR * K) + ') scale(' + K + ')'); logDoor.setAttribute('opacity', r1(B.ease(t / .4) * 10) / 10); logDoor.setAttribute('display', ''); logDown.setAttribute('display', 'none'); return; }
      logDoor.setAttribute('display', 'none');
      logDown.setAttribute('transform', 'translate(' + r2(X0 + DIST + REACH * K) + ' ' + r2(GY - LOGR * K) + ') scale(' + K + ')');
      logDown.setAttribute('opacity', Math.round((1 - B.ease((t - (LOOP - 1)) / .8)) * 100) / 100); logDown.setAttribute('display', '');
    }
  }
  draw.T = { DOOR: IN ? { x: DOOR, w: DW, h: DH, inside: [T4, TX] } : null, REACH: REACH, LOGR: LOGR, CANH: CANH, TIP: TIP, PICK: PICK, PICKM: LG.m, LAY: LAY, CAN: WT ? [WT.t + GOT, WT.t + PUT, WT.m] : null, T2: T2, T3: T3, T4: T4, LOOP: LOOP, N: N, K: K, X0: X0, stop: X0 + DIST, WALKS: WALKS, HOLDS: HOLDS, at: at };   // for the walk bench (brand/world/test/walk-bench.mjs)
  B.scenes.world = draw;
  var m = /[?&]worldT=([\d.]+)/.exec(location.search);
  if (m) { draw(parseFloat(m[1])); return; }
  B.play(g.ownerSVGElement, draw, { loop: LOOP, still: .5 });
})();
