(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('[data-pick]').forEach((el) =>
    el.addEventListener('click', () => {
      const i = Number(el.dataset.pick);
      root
        .querySelectorAll('[data-pick]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === el)));
      root.querySelector('.wr').style.setProperty('--wrap', ['#efa6b8', '#75c5c2', '#efdc68'][i]);
      root.querySelector('figcaption').textContent = [
        'Candy / ピンクの水玉と三角',
        'Pool / ミントの水玉と三角',
        'Lemon / 黄色の水玉と三角',
      ][i];
    }),
  );
})();
(function (root) {
  const row = root.querySelector('.estimate'),
    qty = row.querySelector('select');
  function total() {
    const current = root.querySelector('[data-pick][aria-pressed=true]');
    const rates = row.dataset.base.split(',');
    const price = Number(rates[current?.dataset.pick] || rates[0]) * Number(qty.value);
    row.querySelector('output').textContent = '¥' + price.toLocaleString('ja-JP');
  }
  qty.addEventListener('change', total);
  root.querySelectorAll('[data-pick]').forEach((btn) => btn.addEventListener('click', total));
  total();
})(document.querySelector('.mock'));
