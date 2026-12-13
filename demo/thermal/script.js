(function () {
  const m = document.querySelector('.mock'),
    svg = m.querySelector('#sensor'),
    x = m.querySelector('#tx'),
    y = m.querySelector('#ty'),
    colors = [
      '#242045',
      '#3e306e',
      '#613581',
      '#96347e',
      '#c5416b',
      '#e9634a',
      '#fa9c3a',
      '#ffe463',
      '#fff7af',
    ];
  function heat(x, y) {
    return Math.min(
      1,
      0.8 * Math.exp(-(((x - 63) / 24) ** 2 + ((y - 48) / 27) ** 2)) +
        0.58 * Math.exp(-(((x - 27) / 13) ** 2 + ((y - 77) / 22) ** 2)) +
        0.1,
    );
  }
  let map = '';
  for (let i = 0; i < 64; i++)
    for (let j = 0; j < 30; j++)
      map +=
        '<rect x="' +
        i * 6.25 +
        '" y="' +
        j * 6.34 +
        '" width="6.4" height="6.5" fill="' +
        colors[Math.min(8, Math.floor(heat((i / 64) * 100, (j / 30) * 100) * 9))] +
        '"/>';
  svg.setAttribute('preserveAspectRatio', 'none');
  function probe() {
    const X = x.value * 4,
      Y = y.value * 1.9;
    svg.innerHTML =
      map +
      '<path fill="none" stroke="white" stroke-width="1.6" d="M' +
      (X - 9) +
      ' ' +
      Y +
      'h18M' +
      X +
      ' ' +
      (Y - 9) +
      'v18"/>';
    m.querySelector('#temp').textContent = (15 + heat(+x.value, +y.value) * 69).toFixed(1) + ' °C';
  }
  svg.onclick = (e) => {
    const r = svg.getBoundingClientRect();
    x.value = ((e.clientX - r.left) / r.width) * 100;
    y.value = ((e.clientY - r.top) / r.height) * 100;
    probe();
  };
  x.oninput = y.oninput = probe;
  probe();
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
