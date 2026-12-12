/* Header comes back on scroll up: scroll down and the header scrolls away as usual; scroll up a little and it slides
   back in from the top (pinned), so the Menu button is always one flick away. Back at the very top it settles into
   its normal place. Never hides while the phone menu is open. Reduced motion: it appears and hides without sliding. */
(function () {
  var h = document.querySelector('.site-header');
  if (!h || !window.requestAnimationFrame) return;
  var menu = document.getElementById('phone-menu');
  var css = document.createElement('style');
  css.textContent = '.site-header.hdr-pin{position:fixed;top:0;left:0;right:0;z-index:60;background:var(--ground);'
    + 'box-shadow:0 1px 0 rgba(0,0,0,.06),0 6px 18px rgba(0,0,0,.08);transform:translateY(-105%);'
    + 'transition:transform .32s cubic-bezier(.2,.7,.2,1);max-height:100vh;overflow-y:auto}'
    + '.site-header.hdr-pin.hdr-show,.site-header.hdr-pin:focus-within{transform:none}'
    + '.side{transition:top .32s cubic-bezier(.2,.7,.2,1)}html.hdr-shown .side{top:calc(var(--hdr-h,84px) + 16px)}'
    + '@media (prefers-reduced-motion: reduce){.site-header.hdr-pin{transition:none}}';
  document.head.appendChild(css);
  var spacer = document.createElement('div');
  spacer.setAttribute('aria-hidden', 'true');
  var last = window.scrollY, pinned = false, shown = false, busy = false, SLOP = 6;

  function height() { return spacer.parentNode ? spacer.offsetHeight : h.offsetHeight; }
  function pin() {
    if (pinned) return;
    spacer.style.height = h.offsetHeight + 'px';
    h.parentNode.insertBefore(spacer, h);
    h.classList.add('hdr-pin');
    document.documentElement.style.setProperty('--hdr-h', h.offsetHeight + 'px');
    void h.offsetHeight;                     // start from the hidden position so the slide-in runs
    pinned = true;
  }
  function unpin() {
    if (!pinned) return;
    h.classList.remove('hdr-pin', 'hdr-show');
    if (spacer.parentNode) spacer.parentNode.removeChild(spacer);
    document.documentElement.classList.remove('hdr-shown');
    pinned = shown = false;
  }
  function show(on) {
    if (shown === on) return;
    shown = on;
    h.classList.toggle('hdr-show', on);
    document.documentElement.classList.toggle('hdr-shown', on);
  }
  function update() {
    busy = false;
    var y = Math.max(window.scrollY, 0), dy = y - last, H = height();
    if (y <= 0) { unpin(); last = y; return; }
    if (menu && !menu.hidden) { last = y; return; }          // the phone menu is open: leave the header where it is
    if (Math.abs(dy) < SLOP) return;                          // ignore jitter; keep the old anchor point
    if (dy < 0 && y > H) { pin(); show(true); }               // scrolling up, well below the top: bring it back
    else if (dy > 0 && pinned) { if (y <= H) unpin(); else show(false); }
    last = y;
  }
  window.addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', function () { if (pinned) { spacer.style.height = h.offsetHeight + 'px'; } }, { passive: true });
  if (menu) {
    // closing the menu while pinned: re-measure, the header just got shorter
    new MutationObserver(function () { if (pinned) document.documentElement.style.setProperty('--hdr-h', h.offsetHeight + 'px'); })
      .observe(menu, { attributes: true, attributeFilter: ['hidden'] });
  }
})();
