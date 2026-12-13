(() => {
  const r = document.querySelector('.mx.wireframe');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  each(
    'input[type=radio]',
    (b) => (b.onchange = () => q('.wire').classList.toggle('stack', b.value === 'stack')),
  );
  on('input[type=checkbox]', 'change', (e) => (q('.sub').hidden = !e.target.checked));
})();
