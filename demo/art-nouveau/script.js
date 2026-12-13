(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  root.querySelectorAll('select').forEach((el) =>
    el.addEventListener('change', () => {
      root.querySelectorAll('[data-page]').forEach((x) => (x.hidden = x.dataset.page !== el.value));
      root
        .querySelector('.flower')
        .style.setProperty('--petal', ['#96a375', '#b3a2c5', '#cf9fb6'][el.value]);
    }),
  );
})();
