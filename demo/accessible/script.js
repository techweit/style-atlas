(() => {
  const r = document.querySelector('.mx.accessible');
  const q = (s) => r.querySelector(s),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f);
  on('.size', 'click', () => {
    const v = q('.size').getAttribute('aria-pressed') !== 'true';
    q('.size').setAttribute('aria-pressed', v);
    r.style.setProperty('--read', v ? '1.45rem' : '1.06rem');
    set('.size', v ? '文字を標準に戻す' : '文字を大きく');
  });
  on('.invert', 'click', () => {
    const v = r.classList.toggle('light');
    q('.invert').setAttribute('aria-pressed', v);
  });
})();
