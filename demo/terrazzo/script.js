(() => {
  const r = document.querySelector('.mx.terrazzo');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    each = (s, f) => all(s).forEach(f);
  function draw(i) {
    const n = [225, 98, 150][i],
      f = q('.slab'),
      colors = ['#b27662', '#748477', '#5a6459', '#e5a79b', '#e7e0ca'];
    f.replaceChildren();
    for (let j = 0; j < n; j++) {
      const b = document.createElement('i'),
        w = i === 0 ? 4 + (j % 5) : i === 1 ? 9 + (j % 13) : 4 + (j % 18);
      b.style.cssText =
        'left:' +
        ((j * 137.57) % 100) +
        '%;top:' +
        ((j * 63.41) % 100) +
        '%;width:' +
        w +
        'px;height:' +
        w * (0.52 + (j % 7) / 10) +
        'px;background:' +
        colors[j % 5] +
        ';transform:rotate(' +
        j * 47 +
        'deg)';
      f.append(b);
    }
    each('[data-i]', (b, j) => b.setAttribute('aria-pressed', i === j));
    set(
      '.result',
      [
        '細粒配合 ／ 小さな粒を密に散らした、きめ細かな表面。',
        '粗粒配合 ／ 大きな粒をまばらに配し、石片の輪郭を見せます。',
        'ミックス配合 ／ 大小の粒を合わせた、不均一な表面。',
      ][i],
    );
  }
  each('[data-i]', (b, i) => (b.onclick = () => draw(i)));
  draw(0);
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
