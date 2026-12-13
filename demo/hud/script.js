(function () {
  const m = document.querySelector('.mock'),
    loc = [
      [300, 52],
      [168, 208],
      [72, 74],
    ],
    bs = [...m.querySelectorAll('[data-choice]')];
  function set(n) {
    const [x, y] = loc[n],
      aim = m.querySelector('#aim');
    aim.setAttribute('x2', x);
    aim.setAttribute('y2', y);
    m.querySelector('#dots').innerHTML = loc
      .map(
        ([a, b], j) =>
          '<circle cx="' +
          a +
          '" cy="' +
          b +
          '" r="' +
          (n === j ? 8 : 4) +
          '" fill="' +
          (n === j ? '#f7d280' : '#669c9e') +
          '"/>',
      )
      .join('');
    m.querySelector('#target').textContent =
      bs[n].textContent + '　/　' + ['海上デッキ', '連絡橋入口', '第2展望台'][n];
    m.querySelector('#bearing').textContent =
      '方位 ' +
      Math.round(((Math.atan2(x - 200, 120 - y) * 180) / Math.PI + 360) % 360) +
      '° / 距離 ' +
      (Math.hypot(x - 200, y - 120) * 0.05).toFixed(1) +
      ' km';
    bs.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  }
  bs.forEach((b, i) => (b.onclick = () => set(i)));
  set(0);
})();
