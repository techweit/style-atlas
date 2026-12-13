export function renderKit(missing, brand, description) {
  if (!missing.length) return '';
  const samples = {
    text: `<label>見本文字<input data-text maxlength="60" placeholder="${brand}"></label>`,
    range:
      '<label>文字サイズ <span data-px></span><input data-size type="range" min="16" max="48" value="26"></label>',
    select:
      '<label>太さ<select data-weight><option value="400">標準</option><option value="700">太字</option></select></label>',
    checkbox: '<label><input type="checkbox" data-under> 下線を付ける</label>',
    radio: `<fieldset><legend>配置</legend>
      <label><input type="radio" name="align" value="start" checked>左</label>
      <label><input type="radio" name="align" value="center">中央</label>
      <label><input type="radio" name="align" value="end">右</label></fieldset>`,
  };
  const fields = Object.entries(samples)
    .filter(([key]) => missing.includes(key))
    .map(([, html]) => html)
    .join('\n');
  const modal = missing.includes('dialog')
    ? `<button type="button" data-dialog>拡大して見る</button>
    <dialog aria-label="拡大表示"><p class="type-sample"></p>
    <form method="dialog"><button autofocus>閉じる</button></form></dialog>`
    : '';
  const info = missing.includes('details')
    ? `<details><summary>デザインの特徴</summary><p>${description}</p></details>`
    : '';
  const settings = fields
    ? `<section class="panel"><h2>表示設定</h2>${fields}
    <button class="reset-sample" type="button" disabled>設定を戻す</button></section>`
    : '';
  const button =
    missing.includes('button') && !fields && !modal
      ? '<button data-bold type="button" aria-pressed="false">太字</button>'
      : '';
  return `<footer class="site-colophon">
    <details class="atlas-kit demo">
      <summary><strong class="imprint">${brand}</strong><span class="kit-toggle">UI部品を試す</span></summary>
      <div class="kit-grid">
        ${settings}
        <section class="panel"><h2>プレビュー</h2><output class="type-sample"></output>${button}${modal}${info}</section>
      </div>
    </details>
  </footer>`;
}
