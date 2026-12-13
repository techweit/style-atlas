(() => {
  const valve = document.querySelector('#valve'),
    wheel = document.querySelector('.wheel');
  const motion = wheel.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
    duration: 60000,
    iterations: Infinity,
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function update() {
    const opening = Number(valve.value),
      speed = Math.round(opening * 1.2);
    document.querySelector('#opening').textContent = opening + '%';
    document.querySelector('#pressure').textContent = ((6 * opening) / 100).toFixed(1) + ' bar';
    document.querySelector('#rpm').textContent = speed + ' rpm';
    document.querySelector('.needle').style.transform = 'rotate(' + (-120 + 2.4 * opening) + 'deg)';
    if (speed && !reduced.matches) {
      motion.updatePlaybackRate(speed);
      motion.play();
    } else motion.pause();
  }
  valve.oninput = update;
  reduced.addEventListener('change', update);
  document.querySelector('#shut').onclick = () => {
    valve.value = 0;
    update();
  };
  update();
  (function (root) {
    const rack = root.querySelector('.presets');
    const fields = rack.dataset.for.split(',').map((s) => root.querySelector(s));
    function sync() {
      const state = fields.map((el) => el.value).join(',');
      rack
        .querySelectorAll('[data-set]')
        .forEach((b) => b.setAttribute('aria-pressed', b.dataset.set === state));
    }
    rack.querySelectorAll('[data-set]').forEach(
      (btn) =>
        (btn.onclick = () => {
          btn.dataset.set.split(',').forEach((v, i) => {
            const el = fields[i];
            el.value = v;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
          });
        }),
    );
    root.addEventListener('input', sync);
    root.addEventListener('click', () => requestAnimationFrame(sync));
    sync();
  })(document.querySelector('.mock'));
})();
