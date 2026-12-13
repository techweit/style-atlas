(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('input[type=text]').forEach((el) =>
    el.addEventListener('input', () => {
      root.querySelector('.giant').textContent = el.value || 'Aa';
    }),
  );
  root.querySelectorAll('[data-pick]').forEach((el) =>
    el.addEventListener('click', () => {
      const i = Number(el.dataset.pick);
      root
        .querySelectorAll('[data-pick]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === el)));
      root.querySelector('.giant').style.fontStyle = i ? 'italic' : 'normal';
    }),
  );
})();
(function (r) {
  r.querySelector('.tracking input').oninput = (e) => {
    const n = (e.target.value / 100).toFixed(2) + 'em';
    r.querySelector('.tracking output').textContent = n;
    r.querySelector('.giant').style.letterSpacing = n;
  };
})(document.querySelector('.mock'));
