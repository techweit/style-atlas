(function () {
  const m = document.querySelector('.mock'),
    svg = m.querySelector('#model');
  function draw() {
    const a = (m.querySelector('#rotate').value * Math.PI) / 180,
      b = (m.querySelector('#tilt').value * Math.PI) / 180,
      t = m.querySelector('#shape').selectedIndex,
      pts = [],
      edges = [];
    if (t === 1) {
      for (let i = 0; i < 8; i++) pts.push([i & 1 ? 60 : -60, i & 2 ? 60 : -60, i & 4 ? 60 : -60]);
      for (let i = 0; i < 8; i++) for (let k of [1, 2, 4]) if (!(i & k)) edges.push([i, i + k]);
    } else {
      let N = 24,
        M = 12;
      for (let u = 0; u < N; u++)
        for (let v = 0; v < M; v++) {
          let h = (u * 2 * Math.PI) / N,
            k = t === 0 ? (v * 2 * Math.PI) / M : (v * Math.PI) / (M - 1),
            r = t === 0 ? 58 + 24 * Math.cos(k) : 80 * Math.sin(k);
          pts.push([
            r * Math.cos(h),
            r * Math.sin(h),
            t === 0 ? 24 * Math.sin(k) : 80 * Math.cos(k),
          ]);
          edges.push([u * M + v, ((u + 1) % N) * M + v]);
          if (t === 0 || v < M - 1) edges.push([u * M + v, u * M + ((v + 1) % M)]);
        }
    }
    const xy = pts.map(([x, y, z]) => {
      let X = x * Math.cos(a) - y * Math.sin(a),
        Y = x * Math.sin(a) + y * Math.cos(a);
      return [(210 + X * 1.15).toFixed(1), (120 + Y * Math.sin(b) - z * Math.cos(b)).toFixed(1)];
    });
    svg.innerHTML =
      '<path d="' +
      edges.map(([i, j]) => 'M' + xy[i] + 'L' + xy[j]).join('') +
      '" fill="none" stroke="#a4b9f6" stroke-width="1"/>';
    m.querySelector('#vertices').textContent =
      pts.length + ' vertices · ' + edges.length + ' edges';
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
