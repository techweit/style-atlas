(() => {
  const r = document.querySelector('.mx.neumorphism');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  let timer = null,
    inhale = false;
  function step() {
    inhale = !inhale;
    q('.orb').classList.toggle('in', inhale);
    set('output', inhale ? '吸って' : '吐いて');
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    inhale = false;
    q('.orb').classList.remove('in');
    set('output', '準備');
    set('button', 'ガイドを開始');
  }
  on('button', 'click', () => {
    if (timer) {
      stop();
      return;
    }
    r.style.setProperty('--phase', q('select').value + 's');
    step();
    timer = setInterval(step, q('select').value * 1000);
    set('button', '終了');
  });
  on('select', 'change', stop);
})();
