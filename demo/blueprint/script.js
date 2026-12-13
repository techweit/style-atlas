(function () {
  const m = document.querySelector('.mock');
  function draw() {
    const w = +m.querySelector('#rw').value,
      h = +m.querySelector('#rh').value,
      r = m.querySelector('#room'),
      px = w * 40,
      py = h * 29;
    r.setAttribute('width', px);
    r.setAttribute('height', py);
    m.querySelector('#furn').style.display = m.querySelector('#furniture').checked ? '' : 'none';
    m.querySelector('#widthLine').setAttribute('d', 'M0 ' + (py + 5) + 'v16m0-8h' + px + 'm0-8v16');
    const d = m.querySelector('#dim');
    d.setAttribute('x', px * 0.4);
    d.setAttribute('y', py + 31);
    d.textContent = w * 1000 + ' mm';
    m.querySelector('#area').textContent = w + ' m × ' + h + ' m　/　' + (w * h).toFixed(1) + ' m²';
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
