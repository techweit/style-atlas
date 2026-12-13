(() => {
  const r = document.querySelector('.mx.bento');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  let sec = 1500,
    timer,
    end,
    water = 2;
  const clock = () =>
    set(
      'output',
      String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'),
    );
  function stop() {
    clearInterval(timer);
    timer = null;
    set('.run', '開始');
  }
  on('.run', 'click', () => {
    if (timer) {
      stop();
      return;
    }
    if (!sec) sec = q('select').value * 60;
    end = Date.now() + sec * 1000;
    set('.run', '一時停止');
    timer = setInterval(() => {
      sec = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      clock();
      if (!sec) stop();
    }, 250);
  });
  on('.reset', 'click', () => {
    stop();
    sec = q('select').value * 60;
    clock();
  });
  on('select', 'change', () => q('.reset').click());
  on('.add', 'click', () => {
    set('.water b', ++water);
    if (water >= 8) {
      q('.add').disabled = true;
      set('.add', '目標達成');
    }
  });
})();
(function (r) {
  const h = r.querySelector('.habits');
  h.onchange = () =>
    (h.querySelector('span').textContent = h.querySelectorAll(':checked').length + ' / 3');
})(document.querySelector('.mock'));
