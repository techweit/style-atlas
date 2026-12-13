(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  let playing;
  root.querySelectorAll('button').forEach((el) =>
    el.addEventListener('click', () => {
      const b = root.querySelector('.motion b'),
        o = root.querySelector('output');
      if (playing) playing.cancel();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        b.style.fontStyle = b.style.fontStyle === 'italic' ? 'normal' : 'italic';
        o.textContent = '動きを抑えた静止形を表示';
        return;
      }
      playing = b.animate(
        [
          { transform: 'skew(0deg)', letterSpacing: '-.08em' },
          { transform: 'skew(-12deg)', letterSpacing: '.09em', offset: 0.55 },
          { transform: 'skew(0deg)', letterSpacing: '-.08em' },
        ],
        { duration: +root.querySelector('select').value, easing: 'ease-in-out' },
      );
      o.textContent = '再生中';
      playing.onfinish = () => (o.textContent = '再生終了');
    }),
  );
})();
