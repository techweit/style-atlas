(() => {
  const r = document.querySelector('.mx.split-screen');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    each = (s, f) => all(s).forEach(f);
  each(
    '[data-pick]',
    (b, i) =>
      (b.onclick = () => {
        each('[data-pick]', (a, j) => {
          a.setAttribute('aria-pressed', i === j);
          a.textContent = i === j ? '選択中' : 'こちらを選ぶ';
        });
        set('output', '展示の照明を「' + ['朝の光', '夕の光'][i] + '」に設定しました。');
      }),
  );
})();
