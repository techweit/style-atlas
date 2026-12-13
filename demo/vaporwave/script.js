(function () {
  const $ = (s) => document.querySelector(s);
  $('#caption').oninput = (e) => ($('.word').textContent = e.target.value);
  $('#hour').onchange = (e) =>
    ($('#scene').style.background = [
      'linear-gradient(#e0accf,#f7d6c0)',
      'linear-gradient(#8ed9da,#f4e9ca)',
      'linear-gradient(#44345e,#996eab)',
    ][e.target.selectedIndex]);
  $('#lines').onchange = (e) =>
    ($('.waves').style.backgroundImage = e.target.checked ? '' : 'none');
  $('.mock form').onsubmit = (e) => e.preventDefault();
})();
