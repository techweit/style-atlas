(() => {
  const r = document.querySelector('.mx.kanban');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  const names = ['準備中', '進行中', '完了'],
    tasks = [
      ['ポスターの最終校正', 0],
      ['作品ラベル 24 枚を印刷', 0],
      ['搬入経路の確認', 0],
      ['作品リストの編集', 1],
      ['案内状の発送準備', 1],
      ['南棟ギャラリーの予約', 2],
      ['出展者のプロフィール回収', 2],
    ];
  function render() {
    each('[data-lane]', (col) => {
      const i = +col.dataset.lane,
        list = col.querySelector('ul');
      list.replaceChildren();
      const rows = tasks.filter((t) => t[1] === i);
      col.querySelector('small').textContent = rows.length;
      rows.forEach((t) => {
        const li = document.createElement('li'),
          label = document.createElement('p'),
          s = document.createElement('select');
        label.textContent = t[0];
        s.setAttribute('aria-label', t[0] + 'の工程');
        names.forEach((v, j) => s.add(new Option(v, j)));
        s.value = i;
        s.onchange = () => {
          t[1] = +s.value;
          set('.notice', t[0] + 'を「' + names[t[1]] + '」に移動しました');
          render();
        };
        li.append(label, s);
        list.append(li);
      });
    });
  }
  on('form', 'submit', (e) => {
    e.preventDefault();
    const v = q('input').value.trim();
    if (v) {
      tasks.push([v, 0]);
      q('input').value = '';
      render();
      set('.notice', v + 'を追加しました');
    }
  });
  render();
})();
