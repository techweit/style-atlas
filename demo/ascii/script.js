(function () {
  const m = document.querySelector('.mock');
  function render() {
    let lines = [],
      chars = ' .:-=+*#%@',
      ang = (+m.querySelector('#light').value * Math.PI) / 180,
      mode = m.querySelector('#object').selectedIndex;
    for (let i = 0; i < 23; i++) {
      let s = '';
      for (let j = 0; j < 48; j++) {
        const x = (j - 23.5) / 21,
          y = (i - 11) / 10.4,
          r = x * x + y * y;
        let val =
          mode === 0
            ? r > 1
              ? -1
              : 0.35 + 0.42 * Math.sqrt(1 - r) + 0.4 * (x * Math.cos(ang) + y * Math.sin(ang))
            : mode === 1
              ? (1 + Math.sin(Math.sqrt(r) * 14 - ang)) / 2
              : (2 + Math.sin(6 * x + ang) + Math.cos(7 * y - ang)) / 4;
        if (val < 0 && mode === 0) {
          s += ' ';
          continue;
        }
        if (m.querySelector('#invert').checked) val = 1 - val;
        s += chars[Math.max(0, Math.min(9, Math.round(9 * val)))];
      }
      lines.push(s);
    }
    m.querySelector('#ascii').textContent = lines.join('\n');
  }
  m.querySelectorAll('input,select').forEach((b) => (b.oninput = render));
  render();
})();
(function (r) {
  r.querySelector('#saveText').onclick = () => {
    const url = URL.createObjectURL(
      new Blob([r.querySelector('#ascii').textContent], { type: 'text/plain;charset=utf-8' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'raster-48x23.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };
})(document.querySelector('.mock'));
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
