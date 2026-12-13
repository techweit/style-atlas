'use strict';
const stations={
  'desktop-95':['▣　アクセサリ','個人設定'],
  'bitmap-mac':['◆　Desk Studio','PAINT　/　1 BIT'],
  'early-web':['☆ Blue Net ☆','海辺のホームページリング'],
  'gameboy-lcd':['POOL CLUB','POCKET SERIES　02'],
  'synthwave':['◈ NEON FM','RHYTHM LAB / 08'],
  teletext:['▥　TV GUIDE','CHANNEL　04'],
  vhs:['▶ HARBOR VIDEO','HOME MOVIES　/　VHS'],
  arcade:['✧ STARCADE','CABINET　07'],
  phosphor:['V / A','RECEIVER SERIES　03'],
  oscilloscope:['∿　Trace Instruments','TEST EQUIPMENT'],
  blueprint:['＋　東設計室','基本計画　/　平面図']
};
module.exports=(original,id,group)=>{
  const m={...original};
  if(stations[id]){
    const [label,sub]=stations[id];
    m.html='<header class="station-head"><b>'+label+'</b><span>'+sub+'</span></header>'+m.html;
  }
  m.html=m.html.replace(/<header([^>]*)>/,(_,a)=>'<header'+(a.includes('class=')?a.replace('class="','class="scene-mast '):' class="scene-mast"'+a)+'>');
  const append=(html,css='',fn)=>{
    if(group==='digital')m.html+=html;
    else m.html=m.html.replace(/<\/div>\s*$/,()=>html+'</div>');
    m.css+='\n'+css;
    if(fn)m.js+='\n;('+fn.toString()+')(document.querySelector(".mock"));';
  };
  function fold(title,body){
    append('<details class="fold"><summary>'+title+'</summary><p>'+body+'</p></details>','.mock .fold{margin:24px auto 0;max-width:100%;font-size:.96rem;line-height:1.8}.mock .fold>summary{font-weight:600}.mock .fold p{max-width:55em}');
  }
  function presets(title,selectors,items){
    const buttons=items.map(([name,...vals])=>'<button type="button" data-set="'+vals.join(',')+'">'+name+'</button>').join('');
    append('<section class="presets" data-for="'+selectors+'"><strong>'+title+'</strong><div>'+buttons+'</div></section>',
    '.mock .presets{display:flex;gap:12px 24px;align-items:center;flex-wrap:wrap;margin:24px auto 0;border-top:1px solid;padding:16px 0 0;font-size:.94rem}.mock .presets div{display:flex;gap:9px;flex-wrap:wrap}.mock .presets button{font:inherit;border:var(--tool-border);border-radius:var(--tool-shape);box-shadow:var(--tool-shadow,none);color:inherit;background:var(--tool-face,transparent);padding:8px 14px}.mock .presets button[aria-pressed=true]{background:var(--ink);color:var(--panel);border-color:var(--ink)}',
    function(root){
      const rack=root.querySelector('.presets');
      const fields=rack.dataset.for.split(',').map(s=>root.querySelector(s));
      function sync(){
        const state=fields.map(el=>el.value).join(',');
        rack.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===state));
      }
      rack.querySelectorAll('[data-set]').forEach(btn=>btn.onclick=()=>{
        btn.dataset.set.split(',').forEach((v,i)=>{
          const el=fields[i];el.value=v;
          el.dispatchEvent(new Event('input',{bubbles:true}));
          el.dispatchEvent(new Event('change',{bubbles:true}));
        });
      });
      root.addEventListener('input',sync);
      root.addEventListener('click',()=>requestAnimationFrame(sync));
      sync();
    });
  }
  function quote(label,options,base,unit){
    const choices=options.map(([name,rate])=>'<option value="'+rate+'">'+name+'</option>').join('');
    append('<div class="estimate" data-base="'+base+'"><label>'+label+' <select class="quantity">'+choices+'</select></label><output aria-live="polite"></output><small>'+unit+'</small></div>',
    '.mock .estimate{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;border-block:1px solid;padding:18px 0;margin-top:28px}.mock .estimate label{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.mock .estimate output{font-size:1.5rem;font-weight:bold;margin-left:auto}.mock .estimate small{flex-basis:100%}',
    function(root){
      const row=root.querySelector('.estimate'),qty=row.querySelector('select');
      function total(){
        const current=root.querySelector('[data-pick][aria-pressed=true]');
        const rates=row.dataset.base.split(',');
        const price=Number(rates[current?.dataset.pick]||rates[0])*Number(qty.value);
        row.querySelector('output').textContent='¥'+price.toLocaleString('ja-JP');
      }
      qty.addEventListener('change',total);
      root.querySelectorAll('[data-pick]').forEach(btn=>btn.addEventListener('click',total));
      total();
    });
  }
  require('./'+group+'-extras.cjs')({id,m,append,fold,presets,quote});
  if(!m.html.includes('<h1')){
    const label=m.title.split('｜')[0];
    m.html=m.html.replace('</header>','<h1 class="scene-heading">'+label+'</h1></header>');
  }
  return m;
};
