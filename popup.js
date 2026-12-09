const DEFAULTS = { enabled: true, blur: 8, chatList: true, header: true, footer: true };
const ids = ['enabled', 'chatList', 'header', 'footer'];
const blur = document.getElementById('blur');
const bv = document.getElementById('bv');

chrome.storage.sync.get(DEFAULTS, (s) => {
  ids.forEach(id => document.getElementById(id).checked = s[id]);
  blur.value = s.blur; bv.textContent = s.blur + 'px';
});
ids.forEach(id => document.getElementById(id).addEventListener('change', e => chrome.storage.sync.set({ [id]: e.target.checked })));
blur.addEventListener('input', () => { bv.textContent = blur.value + 'px'; chrome.storage.sync.set({ blur: +blur.value }); });
