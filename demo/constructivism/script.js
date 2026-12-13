(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('select').forEach((el) =>
    el.addEventListener('change', () => {
      root.querySelectorAll('[data-page]').forEach((x) => (x.hidden = x.dataset.page !== el.value));
    }),
  );
})();
