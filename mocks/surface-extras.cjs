module.exports=({id,m,append,fold,presets,quote})=>{
  switch(id){
    case 'glass':break;
    case 'spatial':
      m.html=m.html.replace(/<div class="scene"><svg.*?<\/svg>/s,'<div class="scene"><img src="./photo.webp" alt="山並みと木立が水面に映る湖">').replace('Lake / Mountain study','Ridge Lake　/　06:18　・　35 mm');
      m.css=m.css.replace('.scene svg{','.scene img{display:block;aspect-ratio:1.55;object-fit:cover;');
      break;
    case 'dashboard':
      append('<details class="fold"><summary>売上の内訳</summary><table><thead><tr><th>チャネル</th><th>売上額</th><th>構成比</th></tr></thead><tbody>'+['オンライン','直営店','卸売'].map(channel=>'<tr><th>'+channel+'</th><td></td><td></td></tr>').join('')+'</tbody></table></details>',
      '.mx.dashboard .fold{border:1px solid var(--line);background:var(--panel);margin:20px auto 0;padding:18px;max-width:1200px}.dashboard table{width:100%;text-align:right;font-variant-numeric:tabular-nums;border-collapse:collapse;margin-top:1em;font-size:clamp(.81rem,2vw,1rem)}.dashboard tr{border-bottom:1px solid var(--line)}.dashboard th:first-child{text-align:left}.dashboard :is(th,td){padding:12px 2px}.dashboard meter{appearance:none;border:0;border-radius:4px;background:#e3ece5;height:9px}.dashboard meter::-webkit-meter-bar{border:none;background:#e3ece5}.dashboard meter::-webkit-meter-optimum-value{background:#396a57}.dashboard meter::-moz-meter-bar{background:#396a57}');
      m.js=m.js.replace("v.querySelector('meter').value=ch[i]","v.querySelector('meter').value=ch[i];const cells=all('tbody tr')[i].cells;cells[1].textContent='¥'+(sales*ch[i]/100).toLocaleString('ja-JP');cells[2].textContent=ch[i]+'%'");
      break;
    case 'kanban':
      m.js=m.js.replace("['ポスターの校正',0]","['ポスターの最終校正',0],['作品ラベル 24 枚を印刷',0]").replace("['会場を予約',2]","['案内状の発送準備',1],['南棟ギャラリーの予約',2],['出展者のプロフィール回収',2]");
      m.html=m.html.replace('</h1>','</h1><p class="milestone">10.18 搬入　／　10.19 — 11.03<br>南棟ギャラリー</p>');
      m.css+='.mx.kanban .milestone{font-size:.88rem;margin:6px 0 20px}.mx.kanban li p{overflow-wrap:anywhere}';
      break;
    case 'neubrutalism':
      m.html=m.html.replace('<strong class="cart">かご 0点</strong>','<button class="cart" aria-haspopup="dialog">かご 0点</button>').replace('耐水ビニールの一枚。','耐水ビニールの一枚。直径 68 mm、マット仕上げ。');
      append('<dialog aria-label="買い物かご"><h2>買い物かご</h2><ul></ul><p class="total"></p><div><button class="empty">空にする</button> <button class="back">買い物に戻る</button></div></dialog>',
      '.mx.neubrutalism dialog ul{padding:1.3em 0;list-style:none}.mx.neubrutalism dialog p{font-weight:bold;font-size:1.4em;margin-bottom:1em}.mx.neubrutalism dialog button{margin-bottom:8px}');
      m.js=m.js.replace('let n=0;', "let n=0;const cart=[0,0];on('.cart','click',()=>{q('dialog ul').replaceChildren();cart.forEach((num,i)=>{if(!num)return;const li=document.createElement('li');li.textContent=q('select').options[i].text+' × '+num;q('dialog ul').append(li)});set('.total',n?'合計 ¥'+(n*350).toLocaleString('ja-JP'):'かごは空です');q('.empty').disabled=!n;q('dialog').showModal()});on('.back','click',()=>q('dialog').close());on('.empty','click',()=>{n=0;cart.fill(0);set('.note','かごを空にしました');set('.cart','かご 0点');q('dialog').close()});").replace("set('.cart','かご '+(++n)", "cart[q('select').selectedIndex]++;set('.cart','かご '+(++n)");
      break;
    case 'bento':
      m.html=m.html.replace('<output>25:00','<select aria-label="集中時間"><option value="15">15分</option><option selected value="25">25分</option><option value="45">45分</option></select><output>25:00').replace('7h 12m</strong>','7h 12m</strong><p>23:36 — 06:48</p>');
      m.js=m.js.replace(/;sec=1500;/g,";sec=q('select').value*60;").replace('if(!sec)sec=1500;', "if(!sec)sec=q('select').value*60;").replace("on('.add'", "on('select','change',()=>q('.reset').click());on('.add'");
      m.html=m.html.replace('</article></div></div>','</article><article class="habits"><div><small>ROUTINE</small><h2>今日の習慣</h2><span aria-live="polite">1 / 3</span></div><div class="habit-list"><label><input type="checkbox" checked>朝の散歩</label><label><input type="checkbox">机の整理</label><label><input type="checkbox">寝る前の読書</label></div></article></div></div>');
      append('','.mx.bento .focus select{margin-top:8px}.mx.bento .habits{grid-column:1/-1;display:flex;align-items:center;gap:12px 30px;flex-wrap:wrap;background:#b1dce2;--field-face:#ffffff70;--check-shape:50%}.mx.bento .habits h2{margin:3px 0}.mx.bento .habit-list{flex:1;display:flex;flex-wrap:wrap;gap:10px 20px;justify-content:space-evenly}.mx.bento .habit-list label{padding:6px;cursor:pointer;white-space:nowrap}.mx.bento .habit-list label:has(:checked){text-decoration:line-through;opacity:.73}@media(max-width:580px){.mx.bento .habit-list{display:grid;gap:5px;justify-content:start;font-size:.92rem}}',
      function(r){const h=r.querySelector('.habits');h.onchange=()=>h.querySelector('span').textContent=h.querySelectorAll(':checked').length+' / 3'});

      break;
    case 'neumorphism':
      fold('Still　／　セッションの流れ','円のリズムに合わせて、吸う時間と吐く時間を同じ長さに。テンポを選び直すと一度停止します。もう一度開始すると新しいリズムで動きます。いつでも途中でガイドを止められます。');
      break;
    case 'clay':
      append('<label class="size-control">玉の大きさ　<input type="range" min="65" max="100" value="90"><span>90%</span></label>',
      '.mx.clay .size-control{display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:12px;margin:18px auto}.mx.clay .dish i{scale:var(--ball,.9);transition:scale .15s}.mx.clay .size-control span{font-variant-numeric:tabular-nums;min-width:3em}',function(r){
        r.querySelector('input').oninput=e=>{r.style.setProperty('--ball',e.target.value/100);r.querySelector('.size-control span').textContent=e.target.value+'%'};
      });
      break;
    case 'origami':
      fold('用紙と下準備','15 cm 角の片面色紙を一枚。白い面を上にして対角線に折り筋をつけます。最初の三角で角を丁寧にそろえると、最後に左右の羽が同じ高さで開きます。');
      break;
    case 'skeuomorphism':
      presets('MEMORY　／　登録局','input[type=range]',[['1　Harbor 89.3',89.3],['2　Lounge 96.8',96.8],['3　Pulse 104.5',104.5]]);
      break;
    case 'paper-cut':
      fold('制作ノート　／　峡谷の奥行き','最奥の空から、遠い尾根、中景の崖、手前の谷へ。紙の間に 4 mm の台紙を挟み、左上からライトを当てて影の幅をそろえた。原画は 210 × 297 mm。');
      break;
    case 'stitched':
      m.html=m.html.replace('ザックに詰めた装備にチェックを入れます。','杉峠から小沼へ　／　歩行 4 時間 20 分・距離 8.6 km');
      fold('行程表　／　山麓駅からの往復','08:10 山麓駅集合　→　09:40 杉峠　→　11:10 小沼で昼休憩　→　13:20 山麓駅。行動食と地図は取り出しやすい外ポケットへ。');
      break;
    case 'terrazzo':
      quote('見本の大きさ',[['100 × 100 mm',1],['200 × 200 mm',3]],880,'厚さ 12 mm　／　水磨き仕上げ。天然石を使用しているため、一枚ずつ石片の配置が異なります。');
      break;
    case 'ceramic':
      quote('必要な箱数',[['1 箱',1],['2 箱',2],['3 箱',3],['4 箱',4]],5280,'1 箱 32 枚入　／　1 枚 150 × 75 mm。室内壁用。焼成ロットによって色にわずかな揺らぎがあります。');
      break;
    case 'foil':
      m.html=m.html.replace('19:00　/　庭園ホール','10.17 SAT　/　19:00　/　庭園ホール');
      fold('当日のご案内','18:30 より、東の回廊にて食前酒をご用意します。庭園ホールでの弦楽四重奏は 19:00 開演です。受付にてお名前をお伝えください。');
      break;
    case 'material':
      m.html=m.html.replace('池の縁でシラサギを観察。','07:32　浅瀬でシラサギを一羽確認。足先で水草を揺らし、小魚が出てくるのを待っていた。').replace('イチョウの葉先が色づき始めた。','09:15　イチョウの葉先が色づき始めた。北側の三本だけがまだ青い。').replace('</ul>','<li><b>雨上がりの木道</b><p>11:40　橋脚の陰にカワセミの青い羽。次回は対岸から双眼鏡で確かめる。</p></li></ul>');
      m.css+='.mx.material .log li{overflow-wrap:anywhere}.mx.material .log li p{line-height:1.75}';
      break;
    case 'flat':
      m.html=m.html.replace('</h1>','</h1><p class="score" aria-live="polite">正解 0 / 3</p>');
      m.js=m.js.replace("set('.reply','正解！')","set('.score','正解 '+(n+1)+' / 3');set('.reply',n===2?'全問正解！':'正解！');set('.next',n===2?'もう一度':'次の問題')").replace('n=(n+1)%3;','n=(n+1)%3;if(!n)set(".score","正解 0 / 3");');
      break;
    case 'outlined':
      presets('線幅プリセット','input[type=range]',[['Fine　1',1],['Regular　1.5',1.5],['Medium　2',2],['Bold　3',3]]);
      break;
    case 'isometric':
      append('<p class="area" aria-live="polite"></p>','.mx.isometric .area{text-align:center;margin:16px auto;font-size:.92rem;font-variant-numeric:tabular-nums}',function(r){
        const field=r.querySelector('input');function calc(){r.querySelector('.area').textContent='基準階 128 m²　／　延床面積 '+(128*field.value)+' m²　／　高さ '+(3.2*field.value).toFixed(1)+' m'}field.addEventListener('input',calc);calc();
      });
      break;
    case 'wireframe':
      fold('設計メモ　／　商品詳細ページ','画像と商品名の読み順を比較するための初稿。補助欄には在庫と配送日数を配置する。モバイルの縦積みでは、画像の直後に購入操作を置く。');
      break;
    case 'accessible':
      m.html=m.html.replace('</article>','<p>その人が渡りきるまで、私は橋の上にいた。車輪の音は遠ざかり、欄干の隙間から、今度は魚の跳ねる音がした。</p><p>いつもより一本だけ遠い道を歩いた。パン屋の窓が開く頃、ようやく私の靴にも朝の光が追いついた。</p></article>');
      break;
    case 'metro':
      m.js=m.js.replace('10:00〜16:00。','10:00〜16:00。南側に生産者の野菜が並び、西側では活版印刷の体験会を開催します。').replace('最低13度。','最低13度。海沿いでは午後から南風が強まる見込みです。').replace('10・30・50 分発。','10・30・50 分発。文化会館前から駅まで約 14 分、運賃は一律 220 円です。').replace('郷土資料展を開催中。','郷土資料展「川と暮らした百年」を開催中。二階の資料室は 17:00 まで。');
      break;
    case 'layered-map':
      append('<section class="walks"><h2>駅前広場からの散歩道</h2><div>'+[['水辺の庭園','川沿いの遊歩道','12 分'],['小さな文庫','石橋と古い町並み','8 分'],['柳の小橋','木陰の近道','5 分']].map(([label,note,time],i)=>'<button data-walk="'+i+'"><b>'+(i+1)+'</b><span>'+label+'<small>'+note+'</small></span><strong>'+time+'</strong></button>').join('')+'</div></section>',
      '.mx.layered-map .walks{padding:24px 4% 32px}.mx.layered-map .walks h2{font-size:1.06rem;margin-bottom:15px}.mx.layered-map .walks>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:10px}.mx.layered-map .walks button{display:flex;align-items:center;gap:13px;justify-content:space-between;text-align:left;padding:13px;border:1px solid #64745c55;background:#fffdf1}.mx.layered-map .walks button[aria-pressed=true]{background:#23665b;color:white}.mx.layered-map .walks span{flex:1;font-weight:700}.mx.layered-map .walks small{display:block;margin-top:3px;font-weight:400;font-size:.8rem}.mx.layered-map .walks b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid}.mx.layered-map .walks strong{font-size:.94rem}',
      function(r){
        const buttons=r.querySelectorAll('[data-walk]');
        r.querySelectorAll('[data-stop]').forEach((pin,i)=>{
          buttons[i].setAttribute('aria-pressed',pin.getAttribute('aria-pressed'));
          buttons[i].onclick=()=>pin.click();
          pin.addEventListener('click',()=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j)));
        });
      });
      m.js=m.js.replace('川沿いの庭園まで徒歩 約12分。','徒歩12分・約900 m。レンガの門を抜けて右へ。睡蓮の池を見渡せるベンチがあります。').replace('古い橋を渡って徒歩 約8分。','徒歩8分・約600 m。石橋を渡った角の小さな私設図書室。土日の午後に開いています。').replace('柳並木をたどって徒歩 約5分。','徒歩5分・約380 m。柳並木の先、夕方には橋の欄干が水面に長く映ります。');
      break;
    case 'split-screen':
      m.html=m.html.replace('淡い拡散光。','淡い拡散光。<br>05:42　/　4,800 K　/　320 lx').replace('長い影を落とす斜光。','長い影を落とす斜光。<br>17:18　/　2,900 K　/　140 lx');
      break;
    default:break; // New self-contained editions need no extra markup.
  }
};
