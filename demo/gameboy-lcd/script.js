(function () {
  const m = document.querySelector('.mock'),
    btn = m.querySelector('#cast'),
    msg = m.querySelector('#fish'),
    bob = m.querySelector('#bob');
  let state = 0,
    t,
    u,
    score = 0;
  function idle(s) {
    clearTimeout(t);
    clearTimeout(u);
    state = 0;
    msg.textContent = s;
    btn.textContent = 'A　糸をたらす';
    bob.style.visibility = 'hidden';
  }
  btn.onclick = () => {
    if (state === 1) {
      idle('まだ魚はいなかった。');
      return;
    }
    if (state === 2) {
      m.querySelector('#score').textContent = 'CATCH ' + String(++score).padStart(2, '0');
      idle(
        ['フナ 18 cm！', 'コイ 32 cm！', 'モツゴ 7 cm！', 'キンブナ 13 cm！'][(score - 1) % 4] +
          ' 次の魚を待とう。',
      );
      return;
    }
    state = 1;
    msg.textContent = '待機中… 浮きが沈んだら引く。';
    btn.textContent = 'A　引き上げる';
    bob.style.visibility = 'visible';
    bob.textContent = '●';
    t = setTimeout(
      () => {
        state = 2;
        bob.textContent = '!!';
        msg.textContent = 'ヒット！ 今すぐ引き上げよう。';
        u = setTimeout(() => idle('魚が逃げた。また挑戦しよう。'), 3500);
      },
      1300 + Math.random() * 1700,
    );
  };
})();
