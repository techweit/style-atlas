(function () {
  const m = document.querySelector('.mock'),
    bs = [...m.querySelectorAll('[data-shape]')],
    stamps = [],
    sym = ['●', '▲', '■', '★'];
  function draw() {
    m.querySelector('#total').textContent = stamps.length + ' 個';
    m.querySelector('#stamps').textContent = stamps.length
      ? stamps.map((n) => sym[n]).join(' ')
      : 'スタンプはまだありません。';
    m.querySelector('#remove').disabled = !stamps.length;
    bs.forEach((b, i) => b.setAttribute('aria-pressed', stamps.at(-1) === i));
  }
  bs.forEach(
    (b, i) =>
      (b.onclick = () => {
        stamps.push(i);
        draw();
      }),
  );
  m.querySelector('#remove').onclick = () => {
    stamps.pop();
    draw();
  };
  draw();
})();
