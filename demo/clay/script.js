(() => {
  const r = document.querySelector('.mx.clay');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  const colors = ['#eaa19a', '#eab271', '#95c5ad'],
    clays = [0, 1, 2];
  function draw() {
    q('.dish').replaceChildren(
      ...clays.map((i) => {
        const b = document.createElement('i');
        b.style.setProperty('--clay', colors[i]);
        return b;
      }),
    );
    set('output', clays.length + ' / 12 玉');
    q('.undo').disabled = !clays.length;
    each('[data-c]', (b) => (b.disabled = clays.length >= 12));
  }
  each(
    '[data-c]',
    (b) =>
      (b.onclick = () => {
        clays.push(+b.dataset.c);
        draw();
      }),
  );
  on('.undo', 'click', () => {
    clays.pop();
    draw();
  });
  draw();
})();
(function (r) {
  r.querySelector('input').oninput = (e) => {
    r.style.setProperty('--ball', e.target.value / 100);
    r.querySelector('.size-control span').textContent = e.target.value + '%';
  };
})(document.querySelector('.mock'));
