(() => {
  const r = document.querySelector('.mx.paper-cut');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  on('input', 'input', () => {
    const n = +q('input').value;
    each('.layer', (p, i) => (p.style.display = i < n ? '' : 'none'));
    set('output', n + ' 枚');
  });
})();
