(() => {
  const DEFAULTS = { enabled: true, blur: 8, chatList: true, header: true, footer: true };
  const root = document.documentElement;
  let state = { ...DEFAULTS };

  function apply(s) {
    state = { ...DEFAULTS, ...s };
    root.style.setProperty('--shiv-blur', state.blur + 'px');
    root.classList.toggle('shiv-on', !!state.enabled);
    root.classList.toggle('shiv-list', !!state.chatList);
    root.classList.toggle('shiv-header', !!state.header);
    root.classList.toggle('shiv-footer', !!state.footer);
  }


  // ---- msg_identification + hover ----
  const MSG_SEL = '#main [data-id], #main [role="row"]';
  function tag() {
    document.querySelectorAll(MSG_SEL).forEach((el) => {
      if (el.classList.contains('shiv-msg')) return;
      if (el.closest('header,footer')) return;
      if (el.parentElement && el.parentElement.closest('.shiv-msg')) return;
      el.querySelectorAll('.shiv-msg').forEach((c) => c.classList.remove('shiv-msg', 'shiv-active'));
      el.classList.add('shiv-msg');
    });
  }
  let tagTimer = 0;
  new MutationObserver(() => {
    clearTimeout(tagTimer);
    tagTimer = setTimeout(tag, 120);
  }).observe(root, { childList: true, subtree: true });
  tag();

  function hasBg(el) {
    const m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (!m) return false;
    const p = m[1].split(',').map(parseFloat);
    return p.length < 4 || p[3] > 0.3;
  }
  // Pointer is over a row if it's over a button, image, video, canvas, or an element with a background color.
  function rowUnder(t) {
    if (!(t instanceof Element)) return null;
    const row = t.closest('.shiv-msg');
    if (!row) return null;
    if (t.closest('button,[role="button"],img,video,canvas')) return row;
    for (let n = t; n && n !== row; n = n.parentElement) {
      if (hasBg(n)) return row;
    }
    return null;
  }

  let active = null, pending = null, raf = 0;
  function setActive(row) {
    if (row === active) return;
    if (active) active.classList.remove('shiv-active');
    active = row;
    if (active) active.classList.add('shiv-active');
  }
  document.addEventListener('mousemove', (e) => {
    pending = e.target;
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; setActive(rowUnder(pending)); });
  }, true);
  root.addEventListener('mouseleave', () => setActive(null));
  window.addEventListener('blur', () => setActive(null));

  function load() { chrome.storage.sync.get(DEFAULTS, apply); }
  load();
  chrome.storage.onChanged.addListener(load);

  function flash(text) {
    let b = document.getElementById('shiv-badge');
    if (!b) {
      b = document.createElement('div');
      b.id = 'shiv-badge';
      (document.body || root).appendChild(b);
    }
    b.textContent = text;
    b.classList.add('show');
    clearTimeout(flash.t);
    flash.t = setTimeout(() => b.classList.remove('show'), 1400);
  }

  // Shortcut: Alt+B to toggle blur on/off
  document.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyB') {
      e.preventDefault();
      const next = !state.enabled;
      chrome.storage.sync.set({ enabled: next });
      apply({ ...state, enabled: next });
      flash(next ? '🔒 SHIV BLUR: ON' : '🔓 SHIV BLUR: OFF');
    }
  }, true);
})();
