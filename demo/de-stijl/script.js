(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('[data-pick]').forEach((el) =>
    el.addEventListener('click', () => {
      const i = Number(el.dataset.pick);
      root
        .querySelectorAll('[data-pick]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === el)));
      root
        .querySelector('.mond')
        .style.setProperty('--front', ['#cc3929', '#2253a4', '#e9bd25'][i]);
      root.querySelector('output').textContent = ['朱赤', '群青', '黄'][i] + 'の前板を表示中';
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
