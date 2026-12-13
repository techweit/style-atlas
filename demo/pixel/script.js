(function () {
  let x, y, gem;
  const water = new Set([4, 13, 22, 29, 30, 31, 42, 43]);
  const map = document.querySelector('#tiles');
  function paint() {
    map.replaceChildren();
    for (let i = 0; i < 54; i++) {
      let q = document.createElement('i');
      q.className = i === x + 9 * y ? 'me' : gem.has(i) ? 'gem' : water.has(i) ? 'water' : '';
      q.textContent =
        q.className === 'me'
          ? '♟'
          : q.className === 'gem'
            ? '◆'
            : q.className === 'water'
              ? '≈'
              : i % 5 === 0
                ? 'ˇ'
                : '';
      map.append(q);
    }
    document.querySelector('#gems').textContent = 'GEMS ' + (3 - gem.size) + ' / 3';
    map.setAttribute(
      'aria-label',
      '現在地 ' + (x + 1) + ' 列 ' + (y + 1) + ' 行、残りの宝石 ' + gem.size + ' 個',
    );
  }
  function start() {
    x = 0;
    y = 0;
    gem = new Set([8, 37, 52]);
    document.querySelector('#move').textContent = '小屋の前から出発。';
    paint();
  }
  function move(dx, dy) {
    const X = x + dx,
      Y = y + dy;
    if (X < 0 || Y < 0 || X > 8 || Y > 5 || water.has(X + Y * 9)) {
      document.querySelector('#move').textContent = 'その方向には進めない。';
      return;
    }
    x = X;
    y = Y;
    const got = gem.delete(X + Y * 9);
    document.querySelector('#move').textContent = !gem.size
      ? '宝石をすべて回収した！'
      : got
        ? '宝石を見つけた！'
        : '草原を探索中。';
    paint();
  }
  document
    .querySelectorAll('[data-m]')
    .forEach((b) => (b.onclick = () => move(...b.dataset.m.split(',').map(Number))));
  document.querySelector('#reset').onclick = start;
  document.addEventListener('keydown', (e) => {
    const dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[
      e.key
    ];
    if (
      dir &&
      !e.target.closest('input,textarea,select') &&
      document.querySelector('.mock').contains(document.activeElement)
    ) {
      e.preventDefault();
      move(...dir);
    }
  });
  start();
})();
