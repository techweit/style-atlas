(function () {
  const $ = (s) => document.querySelector(s),
    tabs = [...document.querySelectorAll('[data-choice]')],
    wall = $('#wall'),
    color = $('#tint');
  const patterns = [
    'none',
    'linear-gradient(90deg,#ffffff38 1px,transparent 1px),linear-gradient(#ffffff38 1px,transparent 1px)',
    'repeating-linear-gradient(135deg,transparent 0 7px,#ffffff38 7px 10px)',
  ];
  function draw(el) {
    el.style.backgroundColor = color.value;
    el.style.backgroundImage = patterns[wall.selectedIndex];
    el.style.backgroundSize = wall.selectedIndex === 1 ? '12px 12px' : 'auto';
  }
  function change(n) {
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    $('#bgTab').hidden = !!n;
    $('#colorTab').hidden = !n;
  }
  tabs.forEach((b, i) => (b.onclick = () => change(i)));
  [wall, color].forEach((i) => (i.oninput = () => draw($('#preview'))));
  $('#apply').onclick = () => {
    draw($('.desk'));
    $('#applied').textContent = '設定を適用しました';
  };
  $('#defaults').onclick = () => {
    color.value = '#14837f';
    wall.selectedIndex = 0;
    draw($('#preview'));
    draw($('.desk'));
    $('#applied').textContent = '標準設定に戻しました';
  };
  draw($('#preview'));
  change(0);
})();
(function (r) {
  r.querySelectorAll('[data-tint]').forEach(
    (b) =>
      (b.onclick = () => {
        const f = r.querySelector('#tint');
        f.value = b.dataset.tint;
        f.dispatchEvent(new Event('input'));
        f.dispatchEvent(new Event('change'));
      }),
  );
})(document.querySelector('.mock'));
