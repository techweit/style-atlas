(() => {
  const kit = document.querySelector('.atlas-kit');
  const field = (selector) => kit.querySelector(selector);
  function preview() {
    const size = Number(field('[data-size]')?.value || 26);
    if (field('[data-px]')) field('[data-px]').textContent = size + ' px';
    for (const target of kit.querySelectorAll('.type-sample')) {
      target.textContent = field('[data-text]')?.value || field('.imprint').textContent;
      target.style.fontSize = size * (target.closest('dialog') ? 1.42 : 1) + 'px';
      target.style.fontWeight = field('[data-weight]')?.value || '400';
      target.style.textAlign = field('[name=align]:checked')?.value || 'start';
      target.style.textDecoration = field('[data-under]')?.checked ? 'underline' : 'none';
    }
  }
  const reset = field('.reset-sample');
  if (reset) {
    const fields = [...kit.querySelectorAll('input,select')];
    const value = (el) => (el.matches('[type=checkbox],[type=radio]') ? el.checked : el.value);
    const initial = fields.map(value);
    kit.addEventListener('input', () => {
      reset.disabled = fields.every((el, i) => value(el) === initial[i]);
      preview();
    });
    reset.onclick = () => {
      fields.forEach((el, i) => {
        if (typeof initial[i] === 'boolean') el.checked = initial[i];
        else el.value = initial[i];
      });
      reset.disabled = true;
      preview();
    };
  }
  field('[data-bold]')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const bold = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(bold));
    field('.type-sample').style.fontWeight = bold ? '700' : '400';
  });
  field('[data-dialog]')?.addEventListener('click', () => field('dialog').showModal());
  preview();
})();
