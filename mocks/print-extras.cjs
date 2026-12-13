module.exports=({id,m,append,fold,presets,quote})=>{
  switch(id){
    case 'swiss':{
      const notes=[
        'Saal 01　/　45分　　駅構内の案内図を縮尺順に並べ、迷いやすい分岐を探します。会場入口で白地図を配布します。',
        'Saal 02　/　60分　　同じ原稿を三つの文字サイズで組み、行間と読書距離を測る実習。定員24名。',
        'Saal 01　/　45分　　小さな乗車券から駅舎の大時計まで、可変書体の一族を追います。終演後に質疑応答。',
        '北口集合　/　90分　　駅前を歩き、年代ごとの駅名標を採集します。雨天時は展示室で写真資料を使用します。',
        'Saal 02　/　45分　　六組の印刷物から余白の比率を割り出し、版面の違いを比べます。',
        'Saal 01　/　75分　　二日間の課題を壁一面に並べて講評します。提出は当日14時まで。'
      ];
      let i=0;
      m.html=m.html.replace(/<article class="sw-row">(.*?)<\/article>/g,(_,r)=>'<details class="session"><summary class="sw-row">'+r+'</summary><p>'+notes[i++]+'</p></details>');
      m.css+='.mock .session summary{list-style:none;grid-template-columns:4em 1fr 2em}.mock .session summary:after{content:"＋";grid-column:3;grid-row:1;color:var(--accent);font-weight:bold}.mock .session[open] summary:after{content:"−"}.mock .session p{padding:0 0 22px 1em;border-left:5px solid var(--accent);margin:0 0 18px}.mock .sw-row time{font-weight:700;color:var(--accent)}';
      break;
    }
    case 'editorial':
      m.html=m.html.replace(/<figure><svg.*?<\/svg>/s,'<figure><img class="art" src="./photo.webp" alt="工房に差す朝日と曲げ木椅子">').replace('<h3>窓を向く木目</h3>','<h3>窓を向く木目</h3><label>文字サイズ <input type="range" min="15" max="24" value="17" aria-label="本文の文字サイズ"></label>');
      append('<aside class="credits"><i>Object No. 04</i><span>ブナ材、籐張り　／　座面高 435 mm<br>取材協力　北坂曲木製作所</span></aside>',
      '.mock .credits{display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-top:2em;padding-top:1em;border-top:3px double;font-size:.9em}.mock .credits i{font-size:1.8em}.mock .ed-tools{flex-wrap:wrap;gap:12px}.mock .ed-tools label{font-size:.85em}.mock .ed-body p{font-size:var(--read,17px)}.mock .ed-tools input{width:118px}',
      function(r){r.querySelector('input').oninput=e=>r.style.setProperty('--read',e.target.value+'px')});
      break;
    case 'bauhaus':
      quote('受講人数',[['1名',1],['2名',2],['3名',3]],[3200,4800,3600],'材料費・税込　／　北棟 2F　受付は各回15分前から。制作物は当日お持ち帰りいただけます。');
      break;
    case 'de-stijl':
      quote('本体の幅',[['900 mm',1],['1200 mm',1.25],['1500 mm',1.5]],68000,'高さ 960 mm ・ 奥行 350 mm　／　オーク突板、スチール脚。ご注文後約 5 週間で工房より出荷。');
      break;
    case 'constructivism':
      fold('舞台監督日誌　№ 07　／　転換稽古','塔の四段目で踊り場を広げた。合唱隊六人の足音が一拍ずつずれる。暗転のあいだ、客席には軋みだけが届く。最終幕の撤収は一分四十秒。');
      break;
    case 'art-deco':
      m.css+='.mock .au{background:linear-gradient(#09232255,#071c1ec7),url(./photo.webp) center 56% / cover;padding:clamp(50px,9vw,124px) 12px;color:#fff0c9;text-shadow:0 2px 12px #0e211d}.mock .au p{margin:auto}.mock .au .au-fan{display:none}.mock .au h1{font-size:clamp(2.35rem,8vw,6.8rem);letter-spacing:-.03em}.mock .estimate{border-block:4px double var(--accent)}';
      quote('ご宿泊数',[['1 泊',1],['2 泊',2],['3 泊',3],['4 泊',4]],[28000,39000,64000],'1室2名様・朝食付　／　サービス料・税込　　チェックイン 15:00　チェックアウト 11:00');
      fold('宿泊プランに含まれるもの','朝食は運河に面した一階のサロンで 7:00 から 10:30 まで。ご到着時にはラウンジで季節のウェルカムティーをご用意します。');
      break;
    case 'art-nouveau':{
      let n=0;
      m.html=m.html.replace(/<\/section>/g,()=>'<small class="accession">'+['H–024　／　六月二日　晴　　花冠 32 mm','H–061　／　五月九日　小雨　　草丈 64 cm','H–088　／　五月二十日　曇　　花径 11 cm'][n++]+'</small></section>');
      m.css+='.mock .accession{display:block;margin-top:1em;border-top:1px solid;padding-top:1em;font-style:italic}';
      break;
    }
    case 'suprematism':
      presets('習作を開く','input[type=range]',[['01　静止',0],['02　浮遊',-18],['03　対角',45]]);
      break;
    case 'dada':
      append('<button class="keep">切り抜きを残す</button><ol class="clippings" aria-live="polite"></ol>',
      '.mock .keep{margin:8px}.mock .clippings{display:flex;flex-wrap:wrap;gap:10px;padding:0;list-style:none}.mock .clippings li{padding:10px;background:var(--ink);color:var(--paper);transform:rotate(-2deg)}.mock .clippings li:nth-child(2n){transform:rotate(3deg);background:var(--accent)}',
      function(r){r.querySelector('.keep').onclick=()=>{const li=document.createElement('li');li.textContent=Array.from(r.querySelectorAll('.cut b'),b=>b.textContent).join(' ');r.querySelector('ol').prepend(li)}});
      break;
    case 'op-art':
      presets('干渉縞の比較','input[type=range]',[['広い周期',2],['ゆるい格子',9],['細かな格子',25]]);
      break;
    case 'memphis':
      quote('包装紙セット',[['3 枚',1],['6 枚',2],['12 枚',4]],660,'片面印刷 540 × 390 mm　／　同じ柄の 3 枚組。丸めて紙筒でお届けします。');
      break;
    case 'psychedelic':
      fold('帰りのシャトルバス　✳　River Gate','東ゲートから水門駅へ、20:00 から 22:30 まで 15 分おきに出発。丘の上のステージから乗り場までは徒歩 12 分です。乗車時にリストバンドをご提示ください。');
      break;
    case 'arts-crafts':
      quote('試し貼り用カット',[['1 m',1],['2 m',2],['3 m',3]],4200,'有効幅 48 cm。糊なし仕上げ。ご指定の長さを一続きでお送りします。');
      break;
    case 'risograph':
      presets('見当合わせ','input[type=range]',[['左へずらす',-8],['基準線',0],['右へずらす',8]]);
      fold('印刷記録　／　試し刷り 12 枚目','薄いクリーム色の更紙に、蛍光ピンクを先刷り。翌朝、十分に乾いてから青を重ねた。二色が交わる部分だけ、紙の繊維に深い紫が残る。');
      break;
    case 'letterpress':
      quote('仕上がり枚数',[['30 枚',1],['60 枚',1.5],['100 枚',2]],4400,'コットン紙 70 × 100 mm　／　亜鉛版の製版代込み。校了から約 10 営業日。');
      break;
    case 'newspaper':{
      let count=0;
      m.html=m.html.replace(/<\/article>/g,()=>'<p>'+['市場で青果店を営む坂井さんは「一本逃しても、朝の競りに間に合うようになる」と話す。市は四月から三か月間、乗客の数を調べて秋の運航計画に反映させる。','同好会は昨年から乾板八十枚を整理し、持ち主の家族に聞き取りを続けてきた。会場では撮影位置に印をつけた港の古地図も配っている。','初日は町の指物師が、がたついた椅子の脚に薄板を足した。修理を待つ間に道具の手入れを学べるよう、来月から小さな実演会も開く。'][count++]+'</p></article>');
      m.css+='.mock .news-cols article p+p{text-indent:1em;margin-top:.6em}.mock .news-cols article{text-align:justify}';
      break;
    }
    case 'concrete-poetry':
      fold('詩集『点と呼吸』より　／　組版メモ','「雨音」を一行ずつ増やしていくと、頁の中央で雨脚がいちばん強くなる。二文字の間には一拍だけ、小さな空白を置いた。');
      break;
    case 'didone':
      m.js=m.js.replace('querySelectorAll("input")','querySelectorAll("input[type=text]")');
      append('<label class="tracking">Letter spacing　<input type="range" min="-10" max="16" value="-8"><output>−0.08 em</output></label>',
      '.mock .tracking{margin-top:24px;display:flex;gap:18px;align-items:center;flex-wrap:wrap;border-top:1px solid;padding:1.3em 0}.mock .tracking input{flex:1;min-width:100px}.mock .tracking output{min-width:6em}',
      function(r){r.querySelector('.tracking input').oninput=e=>{const n=(e.target.value/100).toFixed(2)+'em';r.querySelector('.tracking output').textContent=n;r.querySelector('.giant').style.letterSpacing=n}});
      break;
    case 'wood-type':
      quote('自由席・前売券',[['大人 1 枚',1],['大人 2 枚',2],['親子 1 組',1.5]],1800,'子ども料金は小学生まで。旧公会堂・西口の赤いテントで、開場30分前から入場券をお渡しします。');
      break;
    case 'illuminated':
      m.html=m.html.replace('架空の工房に残された','北の修道工房に残された');
      fold('所蔵目録　MS 014　／　彩飾写本断簡','羊皮紙、縦 214 × 横 147 mm。三葉の綴じ穴と右端の針跡が一致する。第二葉の緑青の下に、書記が鉛筆で引いた細い罫が残る。');
      break;
    case 'kinetic-type':
      fold('上映キュー 03　／　オープニング','四文字が右に傾く瞬間にベースが入り、正体に戻ると同時に本編へ切り替わる。横長スクリーン用には余白を広く取った標準テイクを採用。');
      break;
    case 'zine':
      quote('第3号を選ぶ',[['冊子 1 部',1],['冊子 2 部',2]],700,'B6 判・中綴じ 28 ページ。初版 120 部。録音地点を収めた折り込み地図付き。');
      break;
    case 'vertical-type':
      for(const [a,b,c] of [['空ひとつ','指ですくえば','風だけのこる'],['置く真昼','猫が横切る','ひと目盛りを'],['暮れる庭','水面の月を','袖にしまいて']])m.html=m.html.replace(a+'</p>',a+'</p><p>'+b+'</p><p>'+c+'</p>');
      m.css+='.mock .washi{padding:clamp(14px,3vw,30px)}.mock .washi section{max-height:360px;min-height:280px}.mock .washi p{line-height:clamp(1.55em,7vw,2.2em)}.mock .washi h2{font-size:1.45em}';
      break;
    case 'halftone':
      presets('試し刷り','input[type=range]',[['細目',5],['中目',12],['粗目',24]]);
      break;
    default:break; // New self-contained editions need no extra markup.
  }
};
