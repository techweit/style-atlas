(() => {
  const r = document.querySelector('.mx.dashboard');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  const data = {
    7: [781200, 142, [80, 110, 90, 150, 100, 130, 121.2], [52, 31, 17]],
    30: [3468000, 607, [68, 75, 85, 90, 105, 116, 123, 131, 145, 160, 170, 119], [47, 38, 15]],
    90: [9624000, 1674, [86, 90, 78, 95, 87, 111, 126, 121, 119, 133, 138, 105], [44, 35, 21]],
  };
  function draw() {
    const days = +q('select').value,
      [sales, n, samples, ch] = data[days],
      top = 200,
      raw = Array.from(
        { length: days },
        (_, i) => samples[i % samples.length] * (1 + ((i % 3) - 1) * 0.035),
      ),
      sum = raw.reduce((a, b) => a + b, 0),
      flow = raw.map((x) => (x * sales) / sum / 1000);
    [
      '¥' + sales.toLocaleString('ja-JP'),
      n.toLocaleString('ja-JP'),
      '¥' + Math.round(sales / n).toLocaleString('ja-JP'),
    ].forEach((v, i) => (all('dd')[i].textContent = v));
    const pts = flow
      .map((y, i) => 45 + (i * 500) / (flow.length - 1) + ',' + (145 - (120 * y) / top))
      .join(' ');
    q('polyline').setAttribute('points', pts);
    q('polygon').setAttribute('points', '45,145 ' + pts + ' 545,145');
    set('.max', top);
    set('.mid', 100);
    set('.start', days + '日前');
    each('.channels div', (v, i) => {
      v.querySelector('b').textContent = ch[i] + '%';
      v.querySelector('meter').value = ch[i];
      const cells = all('tbody tr')[i].cells;
      cells[1].textContent = '¥' + ((sales * ch[i]) / 100).toLocaleString('ja-JP');
      cells[2].textContent = ch[i] + '%';
    });
  }
  on('select', 'change', draw);
  draw();
})();
