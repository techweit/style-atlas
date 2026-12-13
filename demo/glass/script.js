(function () {
  const root = document.querySelector('.glass'),
    q = (s) => root.querySelector(s);
  let locked = false,
    shown = false;
  q('#reveal').onclick = (e) => {
    shown = !shown;
    q('#digits').textContent = shown ? '5086　2017　7953　0168' : '••••　••••　••••　0168';
    e.currentTarget.textContent = shown ? '隠す' : '表示';
    e.currentTarget.setAttribute('aria-pressed', shown);
  };
  q('#notify').onclick = (e) => {
    const on = e.currentTarget.getAttribute('aria-checked') !== 'true';
    e.currentTarget.setAttribute('aria-checked', on);
    q('#notice').textContent = on ? '決済ごとにお知らせ' : '通知はオフです';
  };
  q('select').onchange = (e) =>
    root
      .querySelectorAll('li')
      .forEach(
        (li) => (li.hidden = e.target.value !== 'all' && e.target.value !== li.dataset.kind),
      );
  function show(title, reason, confirm) {
    q('#walletTitle').textContent = title;
    q('#reason').textContent = reason;
    q('.primary').hidden = !confirm;
    q('.primary').textContent = confirm || '';
    const modal = q('dialog');
    modal.returnValue = '';
    modal.showModal();
  }
  q('#lock').onclick = () =>
    show(
      locked ? 'カードを再開しますか？' : 'カードを一時停止しますか？',
      locked
        ? '加盟店でのポイントの付与と利用を再開します。'
        : '停止中はポイントを獲得・利用できません。残高はそのまま保持され、いつでも再開できます。',
      locked ? '再開する' : '停止する',
    );
  q('dialog').onclose = (e) => {
    if (e.target.returnValue !== 'ok') return;
    locked = !locked;
    q('#state').textContent = locked ? 'Ⅱ 一時停止中' : '● 利用中';
    q('#lock').textContent = locked ? '利用再開' : '一時停止';
  };
  root.querySelectorAll('[data-idx]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const i = Number(btn.dataset.idx);
        show(
          btn.querySelector('span').firstChild.data,
          btn.querySelector('small').textContent +
            '　' +
            ['16:24', '08:17', '10:00', '13:52', '19:05', '08:41'][i] +
            '\n' +
            (btn.closest('li').dataset.kind === 'plus' ? '獲得　' : '利用　') +
            btn.querySelector('strong').textContent +
            '\n取引番号　IR-2612-0' +
            (963 - i * 71),
        );
      }),
  );
})();
