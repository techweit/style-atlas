(() => {
  const r = document.querySelector('.mx.ceramic');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    each = (s, f) => all(s).forEach(f);
  function lay(i) {
    q('.wall').classList.toggle('stagger', !!i);
    each('button', (b, j) => b.setAttribute('aria-pressed', j === i));
    set('output', i ? '縦目地を半枚ずつずらした配置' : '縦と横の目地が通った格子状の配置');
  }
  each('button', (b, i) => (b.onclick = () => lay(i)));
  lay(0);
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
