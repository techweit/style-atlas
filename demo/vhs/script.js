(function () {
  const m = document.querySelector('.mock'),
    seek = m.querySelector('#seek'),
    btn = m.querySelector('#toggle');
  let pos = 0,
    timer = 0;
  function draw() {
    const n = Math.min(2, Math.floor(pos / 30));
    m.querySelector('#shot').textContent = ['COAST / 01', 'HARBOR / 02', 'NIGHT / 03'][n];
    m.querySelector('#chapter').textContent = ['海岸線', '港の灯り', '夜の稜線'][n];
    m.querySelector('.tapeSky').style.filter =
      'hue-rotate(' + n * 68 + 'deg) brightness(' + (1 - n * 0.14) + ')';
    m.querySelector('#time').textContent =
      '00:' +
      String(Math.floor(pos / 60)).padStart(2, '0') +
      ':' +
      String(pos % 60).padStart(2, '0');
    seek.value = pos;
    seek.style.setProperty('--progress', (pos / 90) * 100 + '%');
  }
  function stop() {
    clearInterval(timer);
    timer = 0;
    btn.textContent = '▶ 再生';
    m.querySelector('#mode').textContent = 'PAUSE Ⅱ';
  }
  btn.onclick = () => {
    if (timer) return stop();
    if (pos >= 90) pos = 0;
    draw();
    btn.textContent = 'Ⅱ 一時停止';
    m.querySelector('#mode').textContent = 'PLAY ▸';
    timer = setInterval(() => {
      pos++;
      draw();
      if (pos >= 90) stop();
    }, 1000);
  };
  seek.oninput = () => {
    pos = +seek.value;
    draw();
  };
  m.querySelector('#rew').onclick = () => {
    pos = 0;
    draw();
  };
  m.querySelector('#ff').onclick = () => {
    pos = Math.min(90, pos + 10);
    draw();
    if (pos === 90) stop();
  };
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
