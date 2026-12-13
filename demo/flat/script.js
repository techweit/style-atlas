(() => {
  const r = document.querySelector('.mx.flat');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  let n = 0;
  function draw() {
    q('.shape').className = 'shape s' + n;
    set('.reply', '');
    q('.next').hidden = true;
    each('[data-i]', (b) => (b.disabled = false));
  }
  each(
    '[data-i]',
    (b, i) =>
      (b.onclick = () => {
        if (i === n) {
          set('.score', '正解 ' + (n + 1) + ' / 3');
          set('.reply', n === 2 ? '全問正解！' : '正解！');
          set('.next', n === 2 ? 'もう一度' : '次の問題');
          q('.next').hidden = false;
          each('[data-i]', (v) => (v.disabled = true));
        } else set('.reply', 'もう一度、輪郭を見てみよう。');
      }),
  );
  on('.next', 'click', () => {
    n = (n + 1) % 3;
    if (!n) set('.score', '正解 0 / 3');
    draw();
  });
  draw();
})();
