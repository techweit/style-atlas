(function () {
  const m = document.querySelector('.mock'),
    dial = m.querySelector('#dial');
  const stations = {
    800: 'COAST FM　/　波音の便り',
    825: 'CITY RADIO　/　街角通信',
    897: 'VECTOR FM　/　深夜のレコード室',
    923: 'NIGHT SIGNAL　/　星空散歩',
  };
  function read() {
    const v = +dial.value;
    m.querySelector('#freq').textContent = (v / 10).toFixed(1);
    m.querySelector('#station').textContent = stations[v] || '局間ノイズ';
    const strength = Math.max(
      0,
      27 - Math.min(...Object.keys(stations).map((n) => Math.abs(+n - v) * 4)),
    );
    m.querySelector('#signal').innerHTML = Array.from(
      { length: 28 },
      (_, i) => '<i class="' + (i < strength ? 'on' : '') + '"></i>',
    ).join('');
  }
  m.querySelectorAll('[data-choice]').forEach(
    (b) =>
      (b.onclick = () => {
        dial.value = Math.round(+b.textContent * 10);
        read();
      }),
  );
  dial.oninput = read;
  read();
})();
