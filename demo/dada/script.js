(() => {
  const root = document.querySelector('.mock');
  if (!root) return;
  const words = [
    ['月', '汽笛', '影', '時計'],
    ['の', 'と', 'から', 'へ'],
    ['会議', '階段', '正午', '楽団'],
    ['中', 'へ', 'の隣', 'にて'],
  ];
  root.querySelectorAll('.draw').forEach((el) =>
    el.addEventListener('click', () => {
      root.querySelectorAll('.cut b').forEach((b, i) => {
        const a = words[i].filter((v) => v !== b.textContent);
        b.textContent = a[Math.floor(Math.random() * a.length)];
      });
    }),
  );
})();
(function (r) {
  r.querySelector('.keep').onclick = () => {
    const li = document.createElement('li');
    li.textContent = Array.from(r.querySelectorAll('.cut b'), (b) => b.textContent).join(' ');
    r.querySelector('ol').prepend(li);
  };
})(document.querySelector('.mock'));
