(function () {
  const m = document.querySelector('.mock');
  function draw() {
    const hz = +m.querySelector('#hz').value,
      amp = +m.querySelector('#amp').value,
      t = m.querySelector('#wavekind').selectedIndex;
    let d = '';
    for (let i = 0; i <= 450; i++) {
      const a = (i / 450) * hz * Math.PI * 2,
        s = Math.sin(a),
        v = [s, s >= 0 ? 1 : -1, (2 / Math.PI) * Math.asin(s)][t];
      d += (i ? 'L' : 'M') + ((i / 450) * 400).toFixed(2) + ' ' + (102.5 - v * amp * 17).toFixed(2);
    }
    m.querySelector('#trace').setAttribute('d', d);
    m.querySelector('#waveout').textContent =
      hz + ' Hz　/　' + amp * 2 + ' Vpp　/　周期 ' + (1000 / hz).toFixed(1) + ' ms';
  }
  m.querySelectorAll('input,select').forEach((b) => (b.oninput = draw));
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
