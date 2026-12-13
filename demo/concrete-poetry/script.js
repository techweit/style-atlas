(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  const draw = () => {
    const w = root.querySelector('input').value || '・',
      n = +root.querySelector('select').value,
      p = root.querySelector('.poem');
    p.replaceChildren();
    for (let j = 0; j < 9; j++) {
      const s = document.createElement('span');
      s.textContent = w.repeat(
        n === 0 ? 5 - Math.abs(4 - j) : n === 1 ? 1 + Math.floor(j / 2) : 1 + Math.abs(4 - j),
      );
      p.append(s);
    }
  };
  draw();
  root.querySelectorAll('input').forEach((el) =>
    el.addEventListener('input', () => {
      draw();
    }),
  );
  root.querySelectorAll('select').forEach((el) =>
    el.addEventListener('change', () => {
      draw();
    }),
  );
})();
