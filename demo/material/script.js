(() => {
  const r = document.querySelector('.mx.material');
  const q = (s) => r.querySelector(s),
    on = (s, e, f) => q(s).addEventListener(e, f);
  on('.fab', 'click', () => q('dialog').showModal());
  on('.cancel', 'click', () => q('dialog').close());
  on('form', 'submit', (e) => {
    e.preventDefault();
    const li = document.createElement('li'),
      b = document.createElement('b'),
      p = document.createElement('p');
    b.textContent = q('input').value;
    p.textContent = q('textarea').value;
    li.append(b, p);
    q('ul').prepend(li);
    q('form').reset();
    q('dialog').close();
  });
})();
