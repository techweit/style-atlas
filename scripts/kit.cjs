// Fill the gaps in the real scene. The sample's own controls always take precedence.
module.exports=(html,script)=>{
  const has=t=>new RegExp('<input\\b[^>]*\\btype=["\\x27]?'+t+'\\b','i').test(html);
  const text=has('text')||/<input\b(?![^>]*\btype=)|<textarea\b/.test(html);
  const select=/<select\b/.test(html+script)||script.includes("createElement('select')");
  const fields=[
    !text && '<label>見本文字<input data-text maxlength="60" placeholder="{{brand}}"></label>',
    !has('range') && '<label>文字サイズ <span data-px></span><input data-size type="range" min="16" max="48" value="26"></label>',
    !select && '<label>太さ<select data-weight><option value="400">標準</option><option value="700">太字</option></select></label>',
    !has('checkbox') && '<label><input type="checkbox" data-under> 下線を付ける</label>',
    !has('radio') && '<fieldset><legend>配置</legend><label><input type="radio" name="align" value="start" checked>左</label><label><input type="radio" name="align" value="center">中央</label><label><input type="radio" name="align" value="end">右</label></fieldset>'
  ].filter(Boolean).join('\n    ');
  const modal=html.includes('<dialog')?'':'<button type="button" data-dialog>拡大して見る</button><dialog aria-label="拡大表示"><p class="type-sample"></p><form method="dialog"><button autofocus>閉じる</button></form></dialog>';
  const info=html.includes('<details')?'':'<details><summary>デザインの特徴</summary><p>{{desc}}</p></details>';
  return '<footer class="site-colophon">\n<details class="atlas-kit demo">\n  <summary><strong class="imprint">{{brand}}</strong><span class="kit-toggle">UI部品を試す</span></summary>\n  <div class="kit-grid">\n    '+(fields?'<section class="panel"><h2>表示設定</h2>'+fields+'<button class="reset-sample" type="button" disabled>設定を戻す</button></section>':'')+'\n    <section class="panel"><h2>プレビュー</h2><output class="type-sample"></output>'+modal+info+'</section>\n  </div>\n</details>\n</footer>';
};
