(function () {
  const tracks = ['KICK', 'SNARE', 'HAT'];
  const ctx = window.AudioContext || window.webkitAudioContext;
  let ac,
    timer,
    k = 0;
  const matrix = [
    [1, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 1, 0],
    [1, 0, 1, 1, 1, 0, 1, 0],
  ];
  const root = document.getElementById('steps');
  matrix.forEach((r, i) => {
    const row = document.createElement('div');
    row.innerHTML = '<small>' + tracks[i] + '</small>';
    r.forEach((v, j) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', tracks[i] + ' ' + (j + 1));
      b.setAttribute('aria-pressed', !!v);
      b.onclick = () => {
        r[j] = +!r[j];
        b.setAttribute('aria-pressed', !!r[j]);
      };
      row.append(b);
    });
    root.append(row);
  });
  function tick() {
    root.querySelectorAll('button').forEach((b, i) => b.classList.toggle('now', i % 8 === k));
    document.querySelector('#pos').textContent = 'STEP ' + (k + 1) + ' / 8';
    matrix.forEach((r, i) => {
      if (!r[k] || !ac) return;
      const o = ac.createOscillator(),
        g = ac.createGain(),
        t = ac.currentTime;
      o.type = ['sine', 'triangle', 'square'][i];
      o.frequency.setValueAtTime([110, 240, 2750][i], t);
      o.frequency.exponentialRampToValueAtTime([42, 110, 2100][i], t + 0.07);
      g.gain.setValueAtTime([0.16, 0.055, 0.017][i], t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(t + 0.12);
    });
    k = (k + 1) % 8;
    timer = setTimeout(tick, 30000 / +document.querySelector('#bpm').value);
  }
  const btn = document.querySelector('#play');
  btn.onclick = () => {
    if (timer) {
      clearTimeout(timer);
      timer = 0;
      root.querySelectorAll('.now').forEach((b) => b.classList.remove('now'));
      document.querySelector('#pos').textContent = '停止';
      btn.textContent = '再生';
    } else {
      if (ctx) {
        try {
          ac = ac || new ctx();
          ac.resume().catch(() => {});
        } catch {}
      }
      k = 0;
      btn.textContent = '停止';
      tick();
    }
  };
  document.querySelector('#bpm').oninput = (e) =>
    (document.querySelector('#rate').textContent = e.target.value + ' BPM');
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
(function (r) {
  const loops = [
    ['10000010', '00001000', '10101010'],
    ['10001000', '00100010', '10111010'],
    ['10101010', '00100010', '11111111'],
  ];
  r.querySelectorAll('[data-set]').forEach((button, i) =>
    button.addEventListener('click', () => {
      const values = loops[i].join('');
      r.querySelectorAll('#steps button').forEach((b, n) => {
        if ((b.getAttribute('aria-pressed') === 'true') !== (values[n] === '1')) b.click();
      });
    }),
  );
})(document.querySelector('.mock'));
