(function () {
  const m = document.querySelector('.mock');
  const glyph = {
    0: '111101101101111',
    1: '010110010010111',
    2: '111001111100111',
    3: '111001111001111',
    4: '101101111001001',
    5: '111100111001111',
    6: '111100111101111',
    7: '111001010010010',
    8: '111101111101111',
    9: '111101111001111',
    ':': '000010000010000',
  };
  const dest = ['北埠頭', '中央駅', '丘陵公園', '空港'];
  let first = 0,
    clock = 480;
  const tm = (n) =>
    String(Math.floor(n / 60) % 24).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  function paint() {
    m.querySelector('#clock').textContent = tm(clock);
    m.querySelector('#depart').innerHTML = Array.from({ length: 3 }, (_, j) => {
      const n = first + j,
        t = tm(492 + n * 12);
      let dots = '';
      [...t].forEach((c, k) =>
        [...glyph[c]].forEach(
          (b, i) =>
            (dots +=
              '<circle cx="' +
              (3 + k * 20 + (i % 3) * 5) +
              '" cy="' +
              (3 + Math.floor(i / 3) * 5) +
              '" r="2" fill="' +
              (b === '1' ? '#f6d25a' : '#424a3b') +
              '"/>'),
        ),
      );
      return (
        '<article><svg role="img" aria-label="' +
        t +
        '" viewBox="0 0 96 26">' +
        dots +
        '</svg><b>' +
        dest[n % 4] +
        '</b><small>' +
        ((n % 2) + 1) +
        ' 番線</small></article>'
      );
    }).join('');
  }
  m.querySelector('#next').onclick = () => {
    clock = 492 + first * 12;
    m.querySelector('#depMsg').textContent = dest[first % 4] + '行きが発車しました';
    first++;
    paint();
  };
  m.querySelector('#schedule').onclick = () => {
    first = 0;
    clock = 480;
    m.querySelector('#depMsg').textContent = '始発時刻に戻しました';
    paint();
  };
  paint();
})();
