(() => {
  const r = document.querySelector('.mx.origami');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  const art = [
      '<path d="m100 5 95 85-95 86L5 90Z" fill="#e89778"/><path d="M6 90h188" stroke="#884a40" stroke-dasharray="5 5"/>',
      '<path d="m8 125 94-92 90 92Z" fill="#e28668"/><path d="m102 33-1 91" stroke="#663e39" stroke-dasharray="4 4"/>',
      '<path d="m4 109 81-26 31-60 15 53 66-44-36 93-64-8-35 30Z" fill="#df8a6f"/><path d="m85 83 31-60-19 94Z" fill="#af594e"/><path d="m97 117 100-85-66 44Z" fill="#f5bf8d"/><path d="m4 109 81-26 12 34Z" fill="#f3ae82"/>',
    ],
    steps = [
      ['対角線を合わせる', '正方形の紙をひし形に置き、上下の角を合わせます。'],
      ['折り筋を確認', '三角形の中央に折り筋を付け、両側の面を立てます。'],
      ['翼を広げる', '中央の折り筋を支えながら左右の面を開き、鳥の形を整えます。'],
    ];
  let i = 0;
  function draw() {
    q('.paper').innerHTML = art[i];
    set('h1', steps[i][0]);
    set('.explain', steps[i][1]);
    set('output', i + 1 + ' / 3');
    q('.prev').disabled = i === 0;
    q('.next').disabled = i === 2;
  }
  on('.prev', 'click', () => {
    i--;
    draw();
  });
  on('.next', 'click', () => {
    i++;
    draw();
  });
  draw();
})();
