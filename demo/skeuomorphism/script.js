(() => {
  const r = document.querySelector('.mx.skeuomorphism');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  let power = false,
    ctx = null,
    nodes = [];
  function tune(hz) {
    if (!ctx) return;
    nodes.forEach((o) => o.stop());
    nodes = [];
    if (!power) return;
    const f = hz < 94 ? 130.81 : hz < 101 ? 164.81 : 196;
    [1, 1.25, 1.5].forEach((n, i) => {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = hz < 94 ? 'sine' : hz < 101 ? 'sine' : 'triangle';
      o.frequency.value = f * n + (hz % 1) * 0.7;
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.018 / (i + 1), ctx.currentTime + 0.1);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      nodes.push(o);
    });
  }
  window.addEventListener(
    'pagehide',
    () => {
      if (ctx) ctx.close();
    },
    { once: true },
  );
  function draw() {
    const hz = +q('input').value;
    set('output', hz.toFixed(1) + ' MHz');
    q('.radio').style.setProperty('--dial', (hz - 88) * 5 + '%');
    q('.radio').classList.toggle('on', power);
    q('.power').setAttribute('aria-pressed', power);
    set('.power', power ? '電源 切' : '電源 入');
    set(
      '.station',
      power
        ? hz < 94
          ? 'TERRACE FM — 低い和音'
          : hz < 101
            ? 'COAST RADIO — 中音域の和音'
            : 'NIGHT WAVE — 電子和音'
        : '電源オフ',
    );
    tune(hz);
  }
  on('.power', 'click', () => {
    power = !power;
    try {
      if (power && !ctx) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (Audio) ctx = new Audio();
      }
      if (power && ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch {}
    draw();
  });
  on('input', 'input', draw);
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
