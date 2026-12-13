(function () {
  const m = document.querySelector('.mock');
  function draw() {
    let markup = '',
      alt = +m.querySelector('#alt').value;
    for (let i = 0; i < 19; i++) {
      const height = 100 + i * 50,
        r = 146 - i * 7;
      const pts = Array.from({ length: 91 }, (_, j) => {
        let a = (j * Math.PI) / 45,
          rr = r * (1 + 0.15 * Math.sin(3 * a) + 0.09 * Math.cos(4 * a + 0.4));
        return [232 + rr * Math.cos(a) * 1.36, 113 + rr * Math.sin(a) * 0.79];
      });
      let active = height === alt;
      markup +=
        '<path fill="none" stroke="' +
        (active ? '#b45635' : i % 4 === 0 ? '#6c8265' : '#a5ad86') +
        '" stroke-width="' +
        (active ? 3 : 1) +
        '" d="M' +
        pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join('L') +
        'Z"/>';
      if (m.querySelector('#labels').checked && (i % 4 === 0 || active)) {
        const [x, y] = pts[12];
        markup +=
          '<text x="' + x + '" y="' + y + '" font-size="8" fill="#4f684b">' + height + '</text>';
      }
    }
    m.querySelector('#reliefMap').innerHTML = markup;
    m.querySelector('#elev').textContent = alt + ' m';
  }
  m.querySelectorAll('input').forEach((b) => (b.oninput = draw));
  draw();
})();
(function (root) {
  const rack = root.querySelector('.presets');
  const fields = rack.dataset.for.split(',').map((s) => root.querySelector(s));
  function sync() {
    const state = fields.map((el) => el.value).join(',');
    rack
      .querySelectorAll('[data-set]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.set === state));
  }
  rack.querySelectorAll('[data-set]').forEach(
    (btn) =>
      (btn.onclick = () => {
        btn.dataset.set.split(',').forEach((v, i) => {
          const el = fields[i];
          el.value = v;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        });
      }),
  );
  root.addEventListener('input', sync);
  root.addEventListener('click', () => requestAnimationFrame(sync));
  sync();
})(document.querySelector('.mock'));
