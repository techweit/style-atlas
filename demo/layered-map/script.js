(() => {
  const r = document.querySelector('.mx.layered-map');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    each = (s, f) => all(s).forEach(f);
  const routes = [
    [
      '水辺の庭園',
      '徒歩12分・約900 m。レンガの門を抜けて右へ。睡蓮の池を見渡せるベンチがあります。',
      'M125 189l92-73 75 48 80-45 66 8',
    ],
    [
      '小さな文庫',
      '徒歩8分・約600 m。石橋を渡った角の小さな私設図書室。土日の午後に開いています。',
      'M125 189l92-73 69 49',
    ],
    [
      '柳の小橋',
      '徒歩5分・約380 m。柳並木の先、夕方には橋の欄干が水面に長く映ります。',
      'M125 189l8 44 91-15',
    ],
  ];
  function plot(i) {
    q('.route').setAttribute('d', routes[i][2]);
    set('.legend strong', routes[i][0]);
    set('.legend p', routes[i][1]);
    each('[data-stop]', (b, j) => b.setAttribute('aria-pressed', j === i));
  }
  each('[data-stop]', (b, i) => (b.onclick = () => plot(i)));
  plot(0);
})();
(function (r) {
  const buttons = r.querySelectorAll('[data-walk]');
  r.querySelectorAll('[data-stop]').forEach((pin, i) => {
    buttons[i].setAttribute('aria-pressed', pin.getAttribute('aria-pressed'));
    buttons[i].onclick = () => pin.click();
    pin.addEventListener('click', () =>
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j)),
    );
  });
})(document.querySelector('.mock'));
