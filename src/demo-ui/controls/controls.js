(() => {
  function sync() {
    for (const slider of document.querySelectorAll('input[type=range]')) {
      const min = Number(slider.min || 0),
        max = Number(slider.max || 100);
      slider.style.setProperty(
        '--progress',
        (100 * (slider.valueAsNumber - min)) / (max - min || 1) + '%',
      );
    }
  }
  document.addEventListener('input', sync);
  document.addEventListener('click', () => requestAnimationFrame(sync));
  window.addEventListener('pageshow', sync);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        dialog.close();
    });
  }
  sync();
})();
