(function () {
  const m = document.querySelector('.mock'),
    ids = ['diary', 'links', 'book'];
  function view(i) {
    ids.forEach((id, j) => (m.querySelector('#' + id).hidden = j !== i));
  }
  m.querySelectorAll('[data-choice]').forEach((b, i) => (b.onclick = () => view(i)));
  m.querySelector('#journal').onclick = () => view(0);
  m.querySelector('#guest').onclick = () => view(2);
  m.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    const inp = m.querySelector('#hello'),
      v = inp.value.trim();
    if (!v) return;
    const li = document.createElement('li');
    li.textContent = '✎ ' + v;
    m.querySelector('#messages').prepend(li);
    inp.value = '';
  };
})();
