(function () {
  const m = document.querySelector('.mock'),
    msg = m.querySelector('#cable'),
    jack = m.querySelector('#outJack'),
    input = m.querySelector('#inJack'),
    sound = m.querySelector('#sound');
  let arm = false,
    connected = false,
    ac;
  function draw() {
    jack.setAttribute('aria-pressed', arm || connected);
    input.setAttribute('aria-pressed', connected);
    sound.disabled = !connected;
    m.querySelector('#patchline').innerHTML =
      '<path d="M4 8Q70 ' +
      (connected ? 38 : 8) +
      ' 136 8" stroke="' +
      (connected ? '#a34736' : '#849284') +
      '" stroke-width="4" fill="none"/>';
  }
  jack.onclick = () => {
    if (connected) {
      connected = arm = false;
      msg.textContent = 'ケーブルを外しました。';
    } else {
      arm = !arm;
      msg.textContent = arm ? 'ケーブルを保持中。FILTER IN を選択。' : '接続をキャンセルしました。';
    }
    draw();
  };
  input.onclick = () => {
    if (connected) {
      connected = arm = false;
      msg.textContent = 'ケーブルを外しました。';
    } else if (arm) {
      connected = true;
      arm = false;
      msg.textContent = 'OSC → FILTER → OUTPUT　試聴できます。';
    } else {
      msg.textContent = '先に OSC OUT を選んでください。';
    }
    draw();
  };
  sound.onclick = async () => {
    if (!connected) return;
    const A = window.AudioContext || window.webkitAudioContext;
    try {
      if (!A) throw Error();
      ac = ac || new A();
      await ac.resume();
      const o = ac.createOscillator(),
        f = ac.createBiquadFilter(),
        g = ac.createGain(),
        t = ac.currentTime;
      o.type = m.querySelector('#osc').value.toLowerCase();
      o.frequency.value = 164.81;
      f.type = 'lowpass';
      f.frequency.value = +m.querySelector('#cut').value;
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      o.connect(f).connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + 0.75);
      msg.textContent = o.type + ' / ' + f.frequency.value + ' Hz の音を試聴しました。';
    } catch {
      msg.textContent = 'この環境では音声出力を利用できません。';
    }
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
