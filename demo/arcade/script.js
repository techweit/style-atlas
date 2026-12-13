(function () {
  const m = document.querySelector('.mock'),
    tg = m.querySelector('#targets'),
    start = m.querySelector('#coin'),
    score = m.querySelector('#points'),
    msg = m.querySelector('#arcMsg');
  let n = 0,
    s = 0,
    hot = -1;
  function next() {
    if (n === 10) {
      hot = -1;
      msg.textContent = '終了！ 合計 ' + s + ' ポイント';
      start.disabled = false;
    } else {
      n++;
      hot = Math.floor(Math.random() * 8);
      m.querySelector('#level').textContent = 'ROUND ' + String(n).padStart(2, '0');
    }
    [...tg.children].forEach((b, i) => {
      b.classList.toggle('hot', i === hot);
      b.textContent = i === hot ? '✹' : '·';
      b.disabled = hot < 0;
      b.setAttribute('aria-label', i === hot ? '光る隕石 ' + (i + 1) : '空域 ' + (i + 1));
    });
  }
  for (let i = 0; i < 8; i++) {
    let b = document.createElement('button');
    b.textContent = '·';
    b.disabled = true;
    b.onclick = () => {
      const hit = hot === i;
      if (hit) s += 100;
      const best = m.querySelector('.best');
      best.textContent = String(Math.max(s, Number(best.textContent))).padStart(4, '0');
      msg.textContent = hit ? 'HIT! +100' : 'MISS';
      score.textContent = 'SCORE ' + String(s).padStart(3, '0');
      next();
    };
    tg.append(b);
  }
  start.onclick = () => {
    s = n = 0;
    score.textContent = 'SCORE 000';
    start.disabled = true;
    msg.textContent = '光った隕石を選ぼう';
    next();
  };
})();
