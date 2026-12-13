(() => {
  const r = document.querySelector('.mx.neubrutalism');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  let n = 0;
  const cart = [0, 0];
  on('.cart', 'click', () => {
    q('dialog ul').replaceChildren();
    cart.forEach((num, i) => {
      if (!num) return;
      const li = document.createElement('li');
      li.textContent = q('select').options[i].text + ' × ' + num;
      q('dialog ul').append(li);
    });
    set('.total', n ? '合計 ¥' + (n * 350).toLocaleString('ja-JP') : 'かごは空です');
    q('.empty').disabled = !n;
    q('dialog').showModal();
  });
  on('.back', 'click', () => q('dialog').close());
  on('.empty', 'click', () => {
    n = 0;
    cart.fill(0);
    set('.note', 'かごを空にしました');
    set('.cart', 'かご 0点');
    q('dialog').close();
  });
  on('select', 'change', () => {
    const down = q('select').selectedIndex;
    q('.mouth').setAttribute('d', down ? 'M55 87q14-16 29 1' : 'M55 82q14 16 29-1');
    q('.sticker').style.color = down ? '#89d8df' : '#ff83ac';
  });
  on('form', 'submit', (e) => {
    e.preventDefault();
    cart[q('select').selectedIndex]++;
    set('.cart', 'かご ' + ++n + '点');
    set('.note', q('select').value + 'を追加しました。合計 ¥' + (350 * n).toLocaleString());
  });
})();
