(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('[data-pick]').forEach((el) =>
    el.addEventListener('click', () => {
      const i = Number(el.dataset.pick);
      root
        .querySelectorAll('[data-pick]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === el)));
      root
        .querySelectorAll('[data-page]')
        .forEach((x) => (x.hidden = Number(x.dataset.page) !== i));
    }),
  );
})();
