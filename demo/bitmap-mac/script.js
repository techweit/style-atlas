(function () {
  const m = document.querySelector('.mock'),
    g = m.querySelector('#bitmap');
  const pixels = [
    '000000000000',
    '000011110000',
    '000100001000',
    '001010010100',
    '001000000100',
    '001011110100',
    '000100001000',
    '000011110000',
  ]
    .join('')
    .split('')
    .map(Number);
  m.querySelector('#reverse').onclick = () => {
    pixels.forEach((v, i) => (pixels[i] = 1 - v));
    paint();
  };
  function paint() {
    [...g.children].forEach((b, i) => b.setAttribute('aria-pressed', !!pixels[i]));
    m.querySelector('#black').textContent = pixels.reduce((a, b) => a + b, 0) + ' black pixels';
  }
  pixels.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', (i % 12) + 1 + '列 ' + (Math.floor(i / 12) + 1) + '行');
    b.onclick = () => {
      pixels[i] = +(m.querySelector('#tool').selectedIndex === 0);
      paint();
    };
    g.append(b);
  });
  m.querySelector('#empty').onclick = () => {
    pixels.fill(0);
    paint();
  };
  paint();
})();
