(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('[data-pick]').forEach((el) =>
    el.addEventListener('click', () => {
      const i = Number(el.dataset.pick);
      root
        .querySelectorAll('[data-pick]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === el)));
      root.querySelector('.ed-body').style.setProperty('--columns', String(i + 1));
    }),
  );
})();
(function (r) {
  r.querySelector('input').oninput = (e) => r.style.setProperty('--read', e.target.value + 'px');
})(document.querySelector('.mock'));
