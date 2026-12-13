(() => {
  const r = document.querySelector('.mx.metro');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    each = (s, f) => all(s).forEach(f);
  const d = {
    calendar: [
      '今日の行事',
      '中央広場で青空市を開催。10:00〜16:00。南側に生産者の野菜が並び、西側では活版印刷の体験会を開催します。',
    ],
    weather: [
      '気象情報',
      '晴れのち曇り。最高19度、最低13度。海沿いでは午後から南風が強まる見込みです。',
    ],
    bus: [
      'B2 系統',
      '中央駅方面。昼間は毎時 10・30・50 分発。文化会館前から駅まで約 14 分、運賃は一律 220 円です。',
    ],
    library: [
      '図書館',
      '本館の開館時間は 9:00〜18:00。郷土資料展「川と暮らした百年」を開催中。二階の資料室は 17:00 まで。',
    ],
  };
  function show(k) {
    set('h2', d[k][0]);
    set('.detail', d[k][1]);
    each('[data-info]', (b) => b.setAttribute('aria-pressed', b.dataset.info === k));
  }
  each('[data-info]', (b) => (b.onclick = () => show(b.dataset.info)));
  show('calendar');
})();
