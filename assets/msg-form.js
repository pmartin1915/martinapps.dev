// The message box (Support and Contact pages). It shows only when a sending address is set on the form (data-endpoint),
// so a page is safe to publish before the relay exists. Without JavaScript the email button is still there.
// A link can open it with a topic picked: /contact/?about=Kudzu%20control#message (the value must be one of the
// dropdown's options; anything else is ignored). #message alone opens it with the default topic.
(function () {
  var open = document.getElementById('msg-open'), f = document.getElementById('msg-form');
  if (!open || !f || !f.getAttribute('data-endpoint') || !window.fetch) return;
  var done = document.getElementById('msg-done'), st = document.getElementById('msg-status'),
      send = document.getElementById('msg-send'), cancel = document.getElementById('msg-cancel');
  var FALLBACK = 'That did not send. Please email support@martinapps.dev instead.';
  function show(on, focusEl) {
    f.hidden = !on; open.setAttribute('aria-expanded', on);
    if (on) { done.hidden = true; (focusEl || f.elements.email).focus(); } else { open.focus(); }
  }
  open.hidden = false;
  open.addEventListener('click', function () { show(f.hidden); });
  cancel.addEventListener('click', function () { show(false); });
  // While a message is in flight nothing else can be pressed, so a late answer cannot land on a changed form.
  function busy(on) { send.disabled = cancel.disabled = open.disabled = on; send.textContent = on ? 'Sending' : 'Send message'; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = f.elements.email.value.trim(), message = f.elements.message.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { st.textContent = 'Please check your email address.'; f.elements.email.focus(); return; }
    if (message.length < 10) { st.textContent = 'Please write a little more so we can help.'; f.elements.message.focus(); return; }
    busy(true); st.textContent = '';
    // Give up after 20 seconds so a stalled connection ends in the email fallback, not a stuck button.
    var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    fetch(f.getAttribute('data-endpoint'), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify({ email: email, app: f.elements.app.value, message: message, website: f.elements.website.value })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j && j.ok, error: j && j.error }; }); })
      .then(function (r) {
        if (!r.ok) { st.textContent = r.error || FALLBACK; return; }
        f.reset(); f.hidden = true; open.setAttribute('aria-expanded', 'false'); done.hidden = false; done.focus();
      })
      .catch(function () { st.textContent = FALLBACK; })
      .then(function () { clearTimeout(timer); busy(false); });
  });
  // Opened from a link: pick the topic it names (only if it is one of the options), open the box, bring it into view.
  var about = null;
  try { about = new URLSearchParams(location.search).get('about'); } catch (e) {}
  var sel = f.elements.app, picked = false, i;
  if (about) for (i = 0; i < sel.options.length; i++) if (sel.options[i].value === about) { sel.selectedIndex = i; picked = true; break; }
  if (picked || location.hash === '#message') {
    show(true);
    var box = document.getElementById('message') || f;
    if (box.scrollIntoView) box.scrollIntoView({ block: 'start' });
  }
})();
