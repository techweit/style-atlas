module.exports=({id,m,append,fold,presets})=>{
  switch(id){
    case 'terminal':
      m.js=m.js.replace("ls:'notes.txt'", "ls:'notes.txt    tide.csv    log/',pwd:'/home/guest',whoami:'guest','ls log/':'morning.log','cat log/morning.log':'06:20  sensor 01  connected\\n06:23  pier west  sync ok\\n06:31  3 samples written to tide.csv','cat tide.csv':'time,level_m\\n06:20,0.92\\n06:25,0.96\\n06:30,1.02'").replace('cat notes.txt    メモを読む','pwd      現在のディレクトリ\\nwhoami   ユーザー名\\nls log/  観測ログ一覧\\ncat notes.txt    メモを読む\\ncat tide.csv     潮位を読む').replace('等幅の文字は桁や列をそろえて情報を比較できる。','西桟橋の観測端末。今朝の記録は cat log/morning.log で確認できます。');
      m.html=m.html.replace('ATLAS SHELL v2.4','ATLAS SHELL v2.4　/　PIER WEST');
      break;
    case 'synthwave':
      presets('PATTERNS','#bpm',[['Sunset　86',86],['Drive　112',112],['Tunnel　142',142]]);
      append('','',function(r){
        const loops=[['10000010','00001000','10101010'],['10001000','00100010','10111010'],['10101010','00100010','11111111']];
        r.querySelectorAll('[data-set]').forEach((button,i)=>button.addEventListener('click',()=>{
          const values=loops[i].join('');
          r.querySelectorAll('#steps button').forEach((b,n)=>{if((b.getAttribute('aria-pressed')==='true')!==(values[n]==='1'))b.click()});
        }));
      });
      break;
    case 'pixel':
      fold('旅の手帳　／　草原の入り口','小屋で受け取った地図には、青い印が三つ。宝石をすべて拾うと旅は完了します。画面の十字キーで一歩ずつ、草原を探検しよう。');
      break;
    case 'desktop-95':
      m.html=m.html.replace('</label></section><div class="monitor">','</label><div class="swatches">'+['#14837f','#182773','#85416b','#5c5b55','#292929'].map((c,i)=>'<button type="button" aria-label="'+['青緑','紺','紫','灰','墨'][i]+'" data-tint="'+c+'" style="background:'+c+'"></button>').join('')+'</div></section><div class="monitor">');
      append('','.mock .swatches{display:flex;margin:10px 0;gap:4px}.mock .swatches button{width:28px;height:26px;padding:0;border:2px inset #ccc}',
      function(r){r.querySelectorAll('[data-tint]').forEach(b=>b.onclick=()=>{const f=r.querySelector('#tint');f.value=b.dataset.tint;f.dispatchEvent(new Event('input'));f.dispatchEvent(new Event('change'))})});
      break;
    case 'vaporwave':
      fold('MEMORY FILE　／　海岸通り、夏の終わり','8月31日。バス停の裏に立つと、商業ビルのガラスに夕陽が二つ映った。水平線の写真に日記の一行を重ねて、旅の最後の一枚にした。');
      break;
    case 'phosphor':
      m.js=m.js.replace("800:'COAST FM',825:'CITY RADIO',897:'VECTOR FM',923:'NIGHT SIGNAL'","800:'COAST FM　/　波音の便り',825:'CITY RADIO　/　街角通信',897:'VECTOR FM　/　深夜のレコード室',923:'NIGHT SIGNAL　/　星空散歩'");
      m.css+='.mock #station{white-space:normal;overflow-wrap:anywhere;line-height:1.5;font-size:clamp(.84rem,2vw,1.25rem)}';
      break;
    case 'teletext':
      m.js=m.js.replace("'112 … 交通案内'","'112 … 交通案内','120 … スポーツ','126 … 市場だより'").replace("'月曜休館'","'月曜休館','土曜 14:00　活版の実演'").replace("'112':['各線の運行'","'120':['港町リーグ','灯台クラブ　２－１　東町','北浜　０－０　新港','次節　日曜　市営競技場'],'126':['朝市だより','土曜　07:00〜11:30','西桟橋　鮮魚と朝採れ野菜','広場　地元パン工房の出店'],'112':['各線の運行'");
      break;
    case 'gameboy-lcd':
      m.js=m.js.replace("idle('釣れた！ 次の魚を待とう。')","idle(['フナ 18 cm！','コイ 32 cm！','モツゴ 7 cm！','キンブナ 13 cm！'][(score-1)%4]+' 次の魚を待とう。')");
      break;
    case 'early-web':
      m.html=m.html.replace('11月の午後、浜辺で水色のガラスをひとつ拾いました。','11月3日（晴）　浜辺で水色のガラスをひとつ拾いました。角が丸くて、日に透かすと細かな泡が見えます。机の上の瓶に仲間入り。').replace('</p></section><section id="links"','</p><hr><p>10月26日（曇）　古い灯台まで自転車で。帰りに白い貝殻を拾って、小さな額縁を作りました。</p></section><section id="links"').replace('<ul id="messages"></ul>','<ul id="messages"><li>✎ しおり　／　わたしの町では茶色のガラスが多いです。また来ます！</li><li>✎ nagi　／　カウンター 1000 番を踏みました☆</li></ul>');
      break;
    case 'bitmap-mac':
      m.html=m.html.replace('<div class="tools">','<div class="tools"><button id="reverse">白黒反転</button>');
      m.js=m.js.replace('function paint()', "m.querySelector('#reverse').onclick=()=>{pixels.forEach((v,i)=>pixels[i]=1-v);paint()};function paint()");
      break;
    case 'arcade':
      m.js=m.js.replace('if(hit)s+=100;', "if(hit)s+=100;const best=m.querySelector('.best');best.textContent=String(Math.max(s,Number(best.textContent))).padStart(4,'0');");
      m.html=m.html.replace('</div><div id=', '</div><p class="record">HIGH SCORE　<span class="best">0000</span></p><div id=');
      m.css+='.mock .record{text-align:center;letter-spacing:.1em;color:#ffcc75;padding:8px}';
      break;
    case 'vhs':
      m.js=m.js.replace('seek.value=pos}',"seek.value=pos;seek.style.setProperty('--progress',(pos/90*100)+'%')}");
      presets('INDEX　/　海辺の夏','#seek',[['00:00　海岸線',0],['00:30　港の灯り',30],['01:00　夜の稜線',60]]);
      break;
    case 'hud':
      m.js=m.js.replace("textContent=bs[n].textContent","textContent=bs[n].textContent+'　/　'+['海上デッキ','連絡橋入口','第2展望台'][n]");
      break;
    case 'wireframe-3d':
      presets('VIEW','#rotate,#tilt',[['正面',0,0],['上面',0,90],['等角',45,35],['背面',180,0]]);
      break;
    case 'ascii':
      m.html=m.html.replace('<div class="row"><select id="object"','<div class="row"><button id="saveText">テキストを書き出す</button><select id="object"');
      append('','',function(r){
        r.querySelector('#saveText').onclick=()=>{
          const url=URL.createObjectURL(new Blob([r.querySelector('#ascii').textContent],{type:'text/plain;charset=utf-8'}));
          const a=document.createElement('a');a.href=url;a.download='raster-48x23.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
        };
      });
      presets('照明方向','#light',[['左上',225],['右上',315],['下方',90]]);
      break;
    case 'flip-dot':
      fold('のりば案内　／　中央バスターミナル','北埠頭行きはフェリー乗り場前に停車します。空港行きは途中無停車、所要約 35 分。大きな荷物は乗車前に係員へお預けください。');
      break;
    case 'data-art':
      m.html=m.html.replace('COASTAL OBSERVATORY · 観測例','COASTAL OBSERVATORY · 潮汐日誌').replace('湾岸 A','西桟橋').replace('湾岸 B','灯台岬');
      m.html=m.html.replace('</figcaption>', '</figcaption><p class="extremes"></p>');
      m.js=m.js.replace("m.querySelector('#sampleVal').textContent=", "const max=Math.max(...data),min=Math.min(...data);const hour=n=>String(data.indexOf(n)).padStart(2,'0')+':00';m.querySelector('.extremes').textContent='最高 '+max.toFixed(2)+' m（'+hour(max)+'）　／　最低 '+min.toFixed(2)+' m（'+hour(min)+'）';m.querySelector('#sampleVal').textContent=");
      m.css+='.mock .tidal .extremes{font-size:.91rem;line-height:1.7;padding:8px 0;font-variant-numeric:tabular-nums}';
      presets('観測時刻','#sample',[['夜明け　05:00',5],['正午　12:00',12],['夕方　17:00',17],['夜半　23:00',23]]);
      break;
    case 'contour':
      presets('断面の比較','#alt',[['沢沿い　200 m',200],['中腹　500 m',500],['稜線　900 m',900]]);
      break;
    case 'blueprint':
      presets('平面案を比較','#rw,#rh',[['A　書斎　12 ㎡',4,3],['B　制作室　24 ㎡',6,4],['C　展示室　40 ㎡',8,5]]);
      break;
    case 'thermal':
      presets('測定ポイント','#tx,#ty',[['P1　左上',18,23],['P2　中央',50,50],['P3　右下',82,77]]);
      break;
    case 'glitch':
      presets('FX BANK','#offset,#tear',[['Chromatic',12,0],['Tracking',2,10],['Dropout',19,13]]);
      break;
    case 'oscilloscope':
      m.js=m.js.replace("+(amp*2)+' Vpp'", "+(amp*2)+' Vpp　/　周期 '+(1000/hz).toFixed(1)+' ms'");
      presets('REFERENCE','#hz,#amp',[['2 Hz　/　1 V',2,1],['5 Hz　/　3 V',5,3],['10 Hz　/　4 V',10,4]]);
      break;
    case 'radial-menu':
      m.html=m.html.replace('Stamp strip','Stamp strip　<span id="total">0</span>');
      m.js=m.js.replace('function draw(){',"function draw(){m.querySelector('#total').textContent=stamps.length+' 個';");
      m.css+='.mock #stamps{overflow-wrap:anywhere}';
      break;
    case 'patchbay':
      presets('FILTER BANK','#cut',[['LOW　240 Hz',240],['MID　1200 Hz',1200],['HIGH　3600 Hz',3600]]);
      break;
    case 'steampunk':
      presets('機関伝令　／　巡航試験','#valve',[['停泊',0],['微速',20],['巡航',55],['全速',100]]);
      fold('第七便　機関日誌　／　北埠頭発、浮島行','午前六時、桟橋の霧が晴れる。伝令器が微速を告げ、船尾の動輪がひと巡りした。六時二十分、雲海の上で巡航へ。機関士エリス、圧力 3.3 bar、毎分 66 回転を記録。');
      m.css+='.mock .presets,.mock .fold{max-width:920px;color:#f1d9a4;border-top:3px double #b19761}.mock .presets button{background:linear-gradient(#4c5745,#273a33);border:2px ridge #cda760}';
      break;
    default:break; // New self-contained editions need no extra markup.
  }
};
