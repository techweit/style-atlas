(() => {
  const r = document.querySelector('.mx.spatial');
  const q = (s) => r.querySelector(s),
    all = (s) => Array.from(r.querySelectorAll(s)),
    set = (s, t) => (q(s).textContent = t),
    on = (s, e, f) => q(s).addEventListener(e, f),
    each = (s, f) => all(s).forEach(f);
  let tone = 'original',
    flip = false;
  function draw() {
    const z = q('input').value;
    r.style.setProperty(
      '--tone',
      {
        original: 'none',
        dusk: 'sepia(.5) saturate(1.4) hue-rotate(326deg)',
        ink: 'grayscale(1) contrast(1.2)',
      }[tone],
    );
    r.style.setProperty('--mag', z / 100);
    r.style.setProperty('--flip', flip ? -1 : 1);
    set('output', z + '%');
    q('.mirror').setAttribute('aria-pressed', flip);
    each('[data-tone]', (b) => b.setAttribute('aria-pressed', b.dataset.tone === tone));
  }
  each(
    '[data-tone]',
    (b) =>
      (b.onclick = () => {
        tone = b.dataset.tone;
        draw();
      }),
  );
  on('.mirror', 'click', () => {
    flip = !flip;
    draw();
  });
  on('input', 'input', draw);
  on('.reset', 'click', () => {
    tone = 'original';
    flip = false;
    q('input').value = 100;
    draw();
  });
})();
