import { readSaved, toggleSaved } from '../../shared/saved.js';
import { setupTheme } from '../../shared/theme.js';
const host = document.querySelector('atlas-navigation');
let root = host.shadowRoot;
if (!root) {
  const template = host.querySelector('template');
  root = host.attachShadow({ mode: 'open' });
  root.append(template.content.cloneNode(true));
}
const dialog = root.querySelector('dialog');
root.querySelector('[data-info]').onclick = () => dialog.showModal();
root.querySelector('.close').onclick = () => dialog.close();
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    dialog.close();
});
const button = root.querySelector('[data-save]');
const id = host.dataset.style;
function display(on) {
  button.setAttribute('aria-pressed', String(on));
  const label = on ? '保存を解除' : 'このデザインを保存';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.querySelector('span').textContent = on ? '保存済み' : '保存';
}
function refresh() {
  display(readSaved().has(id));
}
button.onclick = () => {
  try {
    display(toggleSaved(id).has(id));
  } catch {
    button.title = 'このブラウザでは保存できません';
  }
};
window.addEventListener('pageshow', refresh);
window.addEventListener('storage', refresh);
refresh();
setupTheme(root);
