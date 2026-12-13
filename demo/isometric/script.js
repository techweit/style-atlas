(() => {
  const r = document.querySelector('.mx.isometric');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  function cube(x, y, h) {
    return (
      '<path d="M' +
      x +
      ' ' +
      (y - h) +
      'l52-30 52 30-52 30Z" fill="#bbc9ed" stroke="#637ba1"/><path d="M' +
      x +
      ' ' +
      (y - h) +
      'l52 30v' +
      h +
      'l-52-30Z" fill="#91a9d2" stroke="#637ba1"/><path d="M' +
      (x + 52) +
      ' ' +
      (y - h + 30) +
      'l52-30v' +
      h +
      'l-52 30Z" fill="#6d89b4" stroke="#637ba1"/>'
    );
  }
  function draw() {
    const n = +q('input').value;
    q('.tower').innerHTML = Array.from({ length: n }, (_, i) => cube(158, 210 - 20 * i, 20)).join(
      '',
    );
    set('output', n + ' 階');
  }
  on('input', 'input', draw);
  draw();
})();
(function (r) {
  const field = r.querySelector('input');
  function calc() {
    r.querySelector('.area').textContent =
      '基準階 128 m²　／　延床面積 ' +
      128 * field.value +
      ' m²　／　高さ ' +
      (3.2 * field.value).toFixed(1) +
      ' m';
  }
  field.addEventListener('input', calc);
  calc();
})(document.querySelector('.mock'));
