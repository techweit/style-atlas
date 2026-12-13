(() => {
  const r = document.querySelector('.mx.foil');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  on('form', 'submit', (e) => {
    e.preventDefault();
    set('.guest', (q('input').value.trim() || 'Guest') + ' 様');
  });
})();
