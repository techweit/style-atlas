(function () {
  const m = document.querySelector('.mock'),
    bs = [...m.querySelectorAll('[data-choice]')],
    slider = m.querySelector('#sample');
  let station = 0;
  function render() {
    const h = +slider.value;
    const data = Array.from(
      { length: 24 },
      (_, i) =>
        1.6 + 0.72 * Math.sin(i * 0.48 + station * 1.4) + 0.25 * Math.cos(i * 0.82 + station),
    );
    const chart = m.querySelector('#chartbars');
    chart.replaceChildren();
    data.forEach((v, i) => {
      let b = document.createElement('button');
      b.style.height = (v / 3) * 100 + '%';
      b.setAttribute('aria-pressed', i === h);
      b.setAttribute('aria-label', i + '時の潮位 ' + v.toFixed(2) + 'メートル');
      b.onclick = () => {
        slider.value = i;
        render();
        chart.children[i].focus();
      };
      chart.append(b);
    });
    const max = Math.max(...data),
      min = Math.min(...data);
    const hour = (n) => String(data.indexOf(n)).padStart(2, '0') + ':00';
    m.querySelector('.extremes').textContent =
      '最高 ' +
      max.toFixed(2) +
      ' m（' +
      hour(max) +
      '）　／　最低 ' +
      min.toFixed(2) +
      ' m（' +
      hour(min) +
      '）';
    m.querySelector('#sampleVal').textContent =
      String(h).padStart(2, '0') + ':00　' + data[h].toFixed(2) + ' m';
    bs.forEach((b, i) => b.setAttribute('aria-pressed', i === station));
  }
  bs.forEach(
    (b, i) =>
      (b.onclick = () => {
        station = i;
        render();
      }),
  );
  slider.oninput = render;
  render();
})();
(function (root) {
  const rack = root.querySelector('.presets');
  const fields = rack.dataset.for.split(',').map((s) => root.querySelector(s));
  function sync() {
    const state = fields.map((el) => el.value).join(',');
    rack
      .querySelectorAll('[data-set]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.set === state));
  }
  rack.querySelectorAll('[data-set]').forEach(
    (btn) =>
      (btn.onclick = () => {
        btn.dataset.set.split(',').forEach((v, i) => {
          const el = fields[i];
          el.value = v;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        });
      }),
  );
  root.addEventListener('input', sync);
  root.addEventListener('click', () => requestAnimationFrame(sync));
  sync();
})(document.querySelector('.mock'));
