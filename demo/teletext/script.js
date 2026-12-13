(function () {
  const m = document.querySelector('.mock'),
    pages = {
      101: [
        '番組案内',
        '103 … きょうの天気',
        '107 … 展覧会だより',
        '112 … 交通案内',
        '120 … スポーツ',
        '126 … 市場だより',
      ],
      103: ['湾岸地方の天気', '午前　晴れ　21°C', '午後　くもり　24°C', '波の高さ　1.2 m'],
      107: [
        '今週の文化',
        '版と文字の印刷展',
        '市立デザイン館　10:00–17:00',
        '月曜休館',
        '土曜 14:00　活版の実演',
      ],
      120: [
        '港町リーグ',
        '灯台クラブ　２－１　東町',
        '北浜　０－０　新港',
        '次節　日曜　市営競技場',
      ],
      126: [
        '朝市だより',
        '土曜　07:00〜11:30',
        '西桟橋　鮮魚と朝採れ野菜',
        '広場　地元パン工房の出店',
      ],
      112: ['各線の運行', '海岸線　平常運行', '中央線　平常運行', '山手線　点検のため折返し運転'],
    };
  function go(n) {
    const p = pages[n];
    if (!p) {
      m.querySelector('#msg').textContent = '未収録の番号です';
      return;
    }
    m.querySelector('#msg').textContent = '';
    m.querySelector('#page').textContent = 'P' + n;
    m.querySelector('#num').value = n;
    m.querySelector('#news').innerHTML =
      '<h2>' +
      p[0] +
      '</h2>' +
      p
        .slice(1)
        .map((t) => '<p>' + t + '</p>')
        .join('');
  }
  m.querySelectorAll('[data-choice]').forEach(
    (b) => (b.onclick = () => go(b.textContent.slice(0, 3))),
  );
  m.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    go(m.querySelector('#num').value);
  };
  go('101');
})();
