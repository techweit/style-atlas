(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('input').forEach((el) =>
    el.addEventListener('input', () => {
      root.querySelector('.proof strong').textContent = el.value.trim() || '（印字なし）';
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
