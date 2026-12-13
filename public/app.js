'use strict';
const iconPaths={bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"/>',sort:'<path d="M3 6h18M3 12h13M3 18h7"/>',chev:'<path d="m6 9 6 6 6-6"/>'};
function icon(name,size=17){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+iconPaths[name]+'</svg>'}
const byId=id=>document.getElementById(id);
const all=orderedStyles(window.atlasCatalog);
const cats=[...new Set(all.map(s=>s.cat))];
const params=new URLSearchParams(location.search);
let saved=[];try{saved=JSON.parse(localStorage.getItem('style-atlas.saved')||'[]').filter(id=>all.some(s=>s.id===id))}catch{}
const savedView=params.get('view')==='saved';
function save(id){saved=saved.includes(id)?saved.filter(s=>s!==id):[...saved,id];try{localStorage.setItem('style-atlas.saved',JSON.stringify(saved))}catch{}byId('saveCount').textContent=saved.length}
byId('saveCount').textContent=saved.length;
document.querySelector('[data-icon]').innerHTML=icon('bookmark');
if(savedView)byId('navSaved').classList.add('active');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=s=>String(all.indexOf(s)+1).padStart(3,'0');
const link=s=>'./demo/'+encodeURIComponent(s.id)+'/';
const main=byId('main');
function bookmark(s){const active=saved.includes(s.id);return '<button class="bookmark" data-save="'+s.id+'" aria-label="'+esc(s.en)+(active?'の保存を解除':'を保存')+'" aria-pressed="'+active+'">'+icon('bookmark')+'</button>'}
function renderCatalog(){
 const initialCat=params.get('category');
 let category=cats.includes(initialCat)?initialCat:'すべて',q=params.get('q')||'',sort=params.get('sort')==='name'?'name':'default',mode=params.get('layout')==='list'?'list':'grid';
 main.innerHTML=(savedView?'':'<section class="hero"><div class="hero-copy"><div class="eyebrow">UI DESIGN COLLECTION</div><h1>Design Atlas<em>.</em></h1><p>UIデザインのスタイルと手法を集めた、体験できる図鑑。<br>見比べて、触れて、デザインの引き出しを広げよう。</p></div><div class="hero-art"><img src="./orbit.svg" alt=""><span class="figlabel">WIREFRAME / TORUS KNOT</span></div></section>')+'<section class="collection"><div class="section-top"><h2>'+(savedView?'保存済み':'スタイルコレクション')+' <span class="count" id="total"></span></h2></div><div class="toolrow"><label class="searchbox">'+icon('search',19)+'<input id="query" type="search" placeholder="スタイル名・キーワードで検索…" aria-label="スタイル名・キーワードで検索"><kbd aria-hidden="true">/</kbd></label></div><div class="chips" id="chips" role="group" aria-label="カテゴリ"></div><div class="results"><span class="modecount" aria-live="polite" id="matches"></span><div class="tools"><label class="sortbox">'+icon('sort',15)+'<select id="sort" aria-label="並べ替え"><option value="default">収録順</option><option value="name">名前順 A–Z</option></select>'+icon('chev',13)+'</label><div class="viewbuttons" role="group" aria-label="表示形式"><button id="grid" aria-label="グリッド表示">'+icon('grid',15)+'</button><button id="list" aria-label="リスト表示">'+icon('list',16)+'</button></div></div></div><div class="cards" id="cards"></div></section>';
 byId('query').value=q;byId('sort').value=sort;
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const words=s=>norm(s).split(/\s+/).filter(Boolean);
 const aliases={swiss:'スイスインターナショナル スイス国際様式 International Typographic Style'};
 function draw(){
  const base=savedView?all.filter(s=>saved.includes(s.id)):all;
  const filtered=base.filter(s=>(category==='すべて'||s.cat===category)&&words(q.trim()).every(word=>norm([s.en,s.ja,s.desc,s.cat,s.example,...s.tags,aliases[s.id]||''].join(' ')).includes(word)));
  if(sort==='name')filtered.sort((a,b)=>a.en.localeCompare(b.en,'en'));
  byId('total').textContent=String(base.length).padStart(2,'0');
  byId('matches').textContent=filtered.length+' 件のスタイル';
  byId('chips').innerHTML=['すべて',...cats].map(c=>'<button class="chip" data-category="'+esc(c)+'" aria-pressed="'+(category===c)+'">'+esc(c)+'</button>').join('');
  byId('grid').setAttribute('aria-pressed',mode==='grid');byId('list').setAttribute('aria-pressed',mode==='list');
  byId('cards').className='cards '+mode;
  byId('cards').innerHTML=filtered.map(s=>'<article class="card"><a class="card-link" href="'+link(s)+'"><div class="plate" aria-hidden="true"><img src="./specimens/'+s.id+'.svg" loading="lazy" decoding="async" alt=""></div><div class="cardbody"><div class="card-meta"><span class="num">No. '+number(s)+'</span><i></i>'+esc(s.cat)+'</div><h3>'+esc(s.en)+'</h3><div class="jp">'+esc(s.ja)+'</div><p>'+esc(s.desc)+'</p><div class="card-example"><span>DEMO</span> '+esc(s.example)+'</div></div></a>'+bookmark(s)+'</article>').join('')||'<div class="empty"><p>'+(savedView&&!saved.length?'保存したスタイルがここに並びます。':'条件に合うスタイルがありません。')+'</p>'+(savedView&&!saved.length?'<a class="neutral" href="./">コレクションを見る</a>':'<button id="reset">検索条件をクリア</button>')+'</div>';
  const url=new URL(location.href);for(const [k,v] of Object.entries({q,category:category==='すべて'?'':category,sort:sort==='name'?sort:'',layout:mode==='list'?mode:''}))v?url.searchParams.set(k,v):url.searchParams.delete(k);
  history.replaceState(null,'',url);
 }
 byId('query').oninput=e=>{q=e.target.value;draw()};
 byId('sort').onchange=e=>{sort=e.target.value;draw()};
 byId('chips').onclick=e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;draw();[...byId('chips').children].find(x=>x.dataset.category===category)?.focus({preventScroll:true})}};
 for(const m of ['list','grid'])byId(m).onclick=()=>{mode=m;draw()};
 byId('cards').onclick=e=>{const b=e.target.closest('[data-save]');if(b){const id=b.dataset.save;save(id);draw();byId('cards').querySelector('[data-save="'+id+'"]')?.focus({preventScroll:true})}else if(e.target.id==='reset'){q='';category='すべて';byId('query').value='';draw();byId('query').focus()}};
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&document.activeElement!==byId('query')){e.preventDefault();byId('query').focus()}});
 draw();
}
renderCatalog();
