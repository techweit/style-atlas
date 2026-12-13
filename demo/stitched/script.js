(() => {
  const r = document.querySelector('.mx.stitched');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    each = (s, f) => all(s).forEach(f);
  each(
    'input',
    (b) => (b.onchange = () => set('output', all('input:checked').length + ' / 5 準備済み')),
  );
})();
