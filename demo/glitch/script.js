(function () {
  const m = document.querySelector('.mock'),
    off = m.querySelector('#offset'),
    tear = m.querySelector('#tear'),
    word = m.querySelector('#word');
  function draw() {
    const v = +off.value;
    ['red', 'cyan', 'baseWord'].forEach((id, i) => {
      const t = m.querySelector('#' + id);
      t.textContent = word.value;
      t.setAttribute('x', 240 + [-v, v, 0][i]);
      t.setAttribute('y', 108 + [v * 0.18, -v * 0.18, 0][i]);
    });
    m.querySelector('#tears').innerHTML = Array.from(
      { length: +tear.value },
      (_, i) =>
        '<rect x="' +
        ((i * 41 + 21) % 260) +
        '" y="' +
        (41 + ((i * 23) % 72)) +
        '" height="' +
        ((i % 2) + 1) +
        '" width="' +
        (99 + i * 7) +
        '" fill="' +
        (i % 3 === 0 ? '#43a8a5' : '#201a26') +
        '"/>',
    ).join('');
  }
  m.querySelectorAll('input').forEach((b) => (b.oninput = draw));
  m.querySelector('#clean').onclick = () => {
    off.value = tear.value = 0;
    draw();
  };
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
