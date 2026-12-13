(() => {
  const styles = [];
  const ink = '#151612', cream = '#f4efdd', red = '#fa4435', navy = '#172941';
  const rect = (x,y,w,h,f,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
  const circle = (x,y,r,f,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
  const path = (d,f,extra='') => `<path d="${d}" fill="${f}" ${extra}/>`;
  const line = (x1,y1,x2,y2,c,w=1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
  const txt = (x,y,s,t,f=ink,attrs='') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" ${attrs}>${t}</text>`;
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const serif = 'font-family="Georgia,Times New Roman,serif"';
  const mono = 'font-family="Courier New,monospace"';
  const heavy = 'font-weight="850" letter-spacing="-3"';
  const small = 'font-size-adjust="none" font-weight="650" letter-spacing="1.1"';
  const add = (id,en,ja,cat,desc,tags,bg,art,palette,extra) => {
    const [paper,colour,accent,panel,border,radius,font] = palette;
    styles.push({id,en,ja,cat,desc,tags:tags.split(' '),
      art:`<svg aria-hidden="true" focusable="false" viewBox="0 0 400 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="display:block" xmlns="http://www.w3.org/2000/svg" font-family="Arial,Helvetica,sans-serif">${rect(0,0,400,240,bg)}${art}</svg>`,
      css:`.demo{--paper:${paper};--ink:${colour};--accent:${accent};--panel:${panel};--line:${border};--radius:${radius};--font:${font};font-family:var(--font)}${extra}`});
  };
  const P='印刷・編集', A='造形・芸術', T='タイポグラフィ';
  const sans='Arial,Helvetica,sans-serif', book='Georgia,"Yu Mincho",serif', code='"Courier New",monospace';
  add('swiss','Swiss International','スイス・インターナショナル',T,
    '明確なグリッドと左揃えで情報を整理。大きく組んだサンセリフと斜めの図形が、非対称な紙面に緊張感を生みます。','グリッド 左揃え サンセリフ スイス', '#f74735',
    txt(17,24,9,'INTERNATIONAL TYPOGRAPHIC STYLE',ink,small)+txt(382,24,9,'ZÜRICH',ink,'text-anchor="end" '+small)+line(17,34,383,34,ink,.9)+
    txt(14,96,68,'Helvetica',ink,'font-weight="700" letter-spacing="-4.8"')+
    repeat(3,i=>path(`M${140+i*78} 240 l87 -129 h54 l-87 129z`,ink))+
    txt(18,203,9,'Typografie',ink,'font-weight="bold"')+txt(18,217,9,'Gestaltung'),
    ['#fcf7eb',ink,'#bb281e','#fcf7eb',ink,'0',sans],
    '.demo .panel{border:0;border-top:5px solid var(--ink)}.demo h1,.demo h2{letter-spacing:-.055em;font-weight:800}.demo button{border-radius:0;border-bottom:3px solid currentColor}.demo summary{font-weight:750}');
  add('editorial','Editorial Design','エディトリアルデザイン',P,
    '雑誌のように見出し、リード、細い罫線を組み合わせて読む順番を設計。余白と書体の対比が文章にリズムを与えます。','雑誌 セリフ 組版 読み物','#f1eddf',
    txt(17,22,9,'AN INDEPENDENT JOURNAL',ink,small)+txt(383,22,9,'ARTS &amp; CULTURE',ink,'text-anchor="end" '+small)+line(17,31,383,31,ink)+
    txt(15,107,82,'Forme',ink,`${serif} letter-spacing="-5" font-style="italic"`)+txt(275,78,14,'The shape',ink,`${serif} font-style="italic"`)+txt(275,96,14,'of things.',ink,serif)+
    line(17,118,383,118,ink)+
    `<g transform="translate(18 130)">${rect(0,0,169,101,'#a7a396')}${repeat(11,i=>path(`M${i*16-48} 101 Q${i*7-20} ${35-i*4} ${i*13+30} 0 h10 Q${i*7-10} ${47-i*4} ${i*16-37} 101z`,i%3===0?'#353833':'#717369'))}</g>`+
    txt(201,155,21,'Objects in',ink,serif)+txt(201,180,21,'conversation',ink,`${serif} font-style="italic"`)+repeat(4,i=>line(202,195+i*6,i===3?283:375,195+i*6,'#737468',1.3)),
    ['#f4efdf','#27251e','#773e2e','#faf7ec','#827f70','0',book],
    '.demo .panel{border-width:1px 0;padding-inline:0}.demo h1,.demo h2{font-style:italic;font-weight:500}.demo summary{border-top:1px solid var(--line)}.demo button{border-radius:0;letter-spacing:.025em}');
  add('bauhaus','Bauhaus','バウハウス',A,
    '円・三角形・正方形を最小単位に、原色と黒で機能を視覚化。操作部にも幾何学的なリズムを持たせます。','ドイツ 幾何学 原色 機能主義','#efd887',
    rect(18,18,155,155,'#d94728')+circle(95.5,95.5,56,'#eabb45')+path('M173 173V18h155z','#264f83')+circle(319,119,54,ink)+rect(173,119,146,54,ink)+
    txt(17,223,46,'Bauhaus',ink,heavy)+txt(382,205,9,'FORM UND',ink,'text-anchor="end" '+small)+txt(382,220,9,'FUNKTION',ink,'text-anchor="end" '+small),
    ['#f7ebca',ink,'#214b83','#f3d66d',ink,'0',sans],
    '.demo .panel{border:3px solid var(--ink);box-shadow:6px 6px 0 #c44427}.demo h2:before{content:"";display:inline-block;width:.7em;height:.7em;border-radius:50%;background:#c44427;margin-right:.35em}.demo button{border:2px solid var(--ink)}');
  add('de-stijl','De Stijl','デ・ステイル',A,
    '水平線と垂直線が白い面を分割し、面積の異なる原色が釣り合います。パネルの境界そのものを構図に使う手法です。','新造形主義 原色 格子 非対称',cream,
    rect(0,0,130,125,'#d53a29')+rect(260,144,140,96,'#f4c520')+rect(0,185,72,55,'#244da4')+line(130,0,130,240,ink,9)+line(0,124,400,124,ink,9)+line(260,0,260,240,ink,9)+line(0,183,130,183,ink,8)+line(72,182,72,240,ink,8)+line(260,144,400,144,ink,8)+
    txt(143,92,32,'DE',ink,heavy)+txt(142,171,30,'STIJL',ink,heavy),
    [cream,ink,'#1f47a0','#fffdf1',ink,'0',sans],
    '.demo .panel{border:5px solid var(--ink);border-left:15px solid #d53a29}.demo summary{border-bottom:4px solid var(--ink)}.demo button{border:3px solid var(--ink);box-shadow:4px 4px 0 #e6b516}');
  add('constructivism','Constructivism','構成主義',A,
    '鋭い対角線と赤黒の色面で視線を運びます。ウェイト差のある文字を大きな構造に組み込み、動きと方向を示します。','前衛 対角線 赤黒 コラージュ','#e8d9b7',
    path('M0 182L400 18V91L0 240z',ink)+path('M0 30L254 94 0 215z','#ca362a')+circle(336,149,54,'#b9382b')+path('M258 240l111-124h31L304 240z',ink)+
    txt(14,61,30,'FORM',ink,'font-weight="900"')+txt(119,159,25,'DIRECTION',cream,'font-weight="850" transform="rotate(-22 119 159)"')+txt(15,232,9,'STUDIES IN SPACE',cream,small),
    ['#ebdfc5','#201d17','#a1261c','#f7ead2','#211c17','0',sans],
    '.demo .panel{border:2px solid;border-left:12px solid #b9382b}.demo h1{font-weight:900;font-style:italic}.demo button{transform:skew(-5deg);font-weight:800}.demo summary{border-left:5px solid var(--ink);padding-left:.7em}');
  add('art-deco','Art Deco','アール・デコ',A,
    '扇形、段状の輪郭、細い金線を左右対称に重ねる装飾様式。濃い地色との対比で操作面に儀式的な華やぎを与えます。','幾何学 金属 扇形 対称','#172e31',
    repeat(13,i=>line(200,140,12+i*31.3,0,'#b4965e',1.2))+repeat(4,i=>path(`M${10+i*6} 230V${24+i*5}H${30+i*6}V${10+i*5}H${370-i*6}V${24+i*5}H${390-i*6}V230`,'none','stroke="#c9af73" stroke-width="1"'))+
    rect(52,102,296,60,'#172e31')+txt(200,145,42,'A U R U M','#e6cc8c','text-anchor="middle" '+serif)+txt(200,187,10,'MAISON DES ARTS','#d1bc89','text-anchor="middle" letter-spacing="3"'),
    ['#172e31','#ecdbaa','#e3bd75','#203d3f','#b29966','0',book],
    '.demo .panel{border:4px double var(--line);outline:1px solid var(--line);outline-offset:-9px}.demo h1,.demo h2{font-weight:500;letter-spacing:.06em}.demo button{border:3px double currentColor;letter-spacing:.08em}');
  add('art-nouveau','Art Nouveau','アール・ヌーヴォー',A,
    '植物のつるを思わせる流線が枠や文字を包み込みます。曲率を繰り返し、見出しから操作部まで有機的につなぎます。','植物 曲線 装飾 有機的','#eae0b4',
    `<g fill="none" stroke="#3e6450" stroke-width="2.6">${repeat(6,i=>`<path d="M${-26+i*12} 239 Q${147+i*4} 124 ${68+i*5} 56 Q${24+i*5} 0 ${108+i*13} -8 M${426-i*12} 239 Q${253-i*4} 124 ${332-i*5} 56 Q${376-i*5} 0 ${292-i*13} -8"/>`)}</g>`+
    `<ellipse cx="200" cy="123" rx="91" ry="104" fill="none" stroke="#a4844f" stroke-width="2"/>`+txt(200,120,41,'Floréal','#3c5542','text-anchor="middle" font-style="italic" '+serif)+txt(200,145,9,'BOTANICAL STUDIES','#506947','text-anchor="middle" '+small),
    ['#f5edcf','#324932','#49613f','#eae0b8','#8c794e','24px 4px',book],
    '.demo .panel{border:3px double var(--line);border-radius:45px 6px 45px 6px}.demo h2{font-style:italic;letter-spacing:.02em}.demo button{border-radius:50% 12px / 18px 30%;border:2px solid var(--line)}');
  add('suprematism','Suprematism','シュプレマティスム',A,
    '余白に浮かぶ単純な形と、傾きや距離の差で重心をつくります。空いた領域を広く残すことで、少数の操作に視線を集めます。','抽象 余白 浮遊 幾何学','#f3eddc',
    rect(135,61,88,88,ink,'transform="rotate(-22 180 105)"')+rect(80,49,122,15,'#c0412e','transform="rotate(28 140 57)"')+rect(214,126,89,24,'#d2a82b','transform="rotate(-24 250 139)"')+circle(295,62,16,'#2d518a')+line(82,170,315,89,ink,2)+txt(18,218,14,'NON-OBJECTIVE STUDY',ink,small),
    ['#f5efdd',ink,'#a73424','#f5efdd','#3b3830','0',sans],
    '.demo .panel{border:0;border-top:9px solid var(--ink)}.demo h2:after{content:"";display:inline-block;width:1.8em;height:.25em;margin-left:.5em;background:#cc9c27;transform:rotate(-12deg)}.demo button{border-radius:0;box-shadow:4px -4px #263c66}');
  add('dada','Dada','ダダ',A,
    '切り抜いた活字の尺度や傾きをあえて揃えず、予測を外すコラージュを構成。読みやすさを担う本文は静かに保ちます。','コラージュ 反芸術 活字 切り抜き','#e5decb',
    repeat(13,i=>line(0,15+i*13,110+(i%3)*16,15+i*13,'#b1ab98',2))+
    `<g transform="rotate(-9 200 120)">${rect(34,45,94,108,ink)}${txt(41,137,97,'D',cream,serif)}${rect(117,86,88,99,'#c14939')}${txt(120,163,92,'a',ink,serif)}${rect(196,49,87,121,'#f6efe1')}${txt(197,148,103,'D',ink,heavy)}${rect(278,85,84,102,ink)}${txt(282,164,92,'a',cream,serif)}</g>`+
    txt(20,219,12,'CUT / REASSEMBLE',ink,mono),
    ['#e8e0cd','#25231c','#993224','#fcf5df','#514c3d','0',book],
    '.demo .panel{box-shadow:5px -3px #3c362c;border:2px solid var(--ink)}.demo h2{display:table;background:var(--ink);color:var(--paper);padding:.08em .3em;transform:rotate(-2deg)}.demo button{font-family:monospace;transform:rotate(1deg)}');
  add('op-art','Op Art','オプ・アート',A,
    '規則的な反復の間隔や曲がり方を変え、静止した画面にうねりを感じさせます。強い縞は境界に限定し、文字の面を確保します。','錯視 モノクロ 縞 反復','#f6f4e9',
    repeat(29,i=>path(`M${-100+i*20} 0 C${i*20+65} 89 ${i*20-210} 146 ${i*20-20} 240`,'none','stroke="#151612" stroke-width="9"'))+
    rect(22,164,175,55,ink)+txt(33,204,35,'Optique','#fffbed',heavy),
    ['#f7f7ee','#171715','#343434','#fffef5','#1c1c18','0',sans],
    '.demo .panel{border:0;border-top:10px solid transparent;border-image:repeating-linear-gradient(65deg,#171715 0 3px,#fff 3px 6px) 10}.demo button{border:3px double var(--paper);outline:1px solid var(--ink)}.demo summary{border-bottom:2px solid var(--ink)}');
  add('memphis','Memphis','メンフィス',A,
    'パステルカラーの上にジグザグ、点、斜めの棒を散らします。図形の向きや間隔を変え、操作部に遊び心を与えます。','ポストモダン パターン ポップ 幾何学','#f4adc6',
    repeat(30,i=>circle(238+(i%6)*22,15+Math.floor(i/6)*23,3.2,navy))+path('M18 146l44-94 54 94z','#f3d25b','stroke="#1a2944" stroke-width="3"')+path('M256 220 l18-34 18 22 18-34 18 22 18-34','none','stroke="#224e89" stroke-width="9"')+circle(226,156,28,'#59baae')+rect(100,85,200,64,'#fcf3d8','transform="rotate(-7 200 117)" stroke="#152943" stroke-width="3"')+txt(113,132,40,'Mix / Pop',navy,'font-weight="900" transform="rotate(-7 200 117)"'),
    ['#f9d6d9','#172b49','#204c86','#ffefaa','#172b49','7px',sans],
    '.demo .panel{border:3px solid var(--line);box-shadow:7px 7px #67b7a8}.demo h2{border-bottom:5px dotted #95476c}.demo button{border:2px solid var(--line);box-shadow:3px 4px #dc8ba6;border-radius:30px 6px 30px 6px}');
  add('psychedelic','Psychedelic','サイケデリック',A,
    '波打つ輪郭と強い補色を重ね、文字と背景が一続きになるように組みます。大きな見出しと装飾の帯でその密度を表現します。','波形 補色 曲線 ポスター','#ec9474',
    repeat(13,i=>`<ellipse cx="${188+i*1.7}" cy="${111+i*.6}" rx="${269-i*18}" ry="${169-i*11}" transform="rotate(-16 200 120)" fill="${['#e67659','#8a4377','#eeb054','#524e8b'][i%4]}"/>`)+
    txt(197,139,56,'WAVE','#fff0ae','text-anchor="middle" font-style="italic" font-weight="bold" '+serif),
    ['#f8c187','#441444','#642658','#ffdaa0','#713d76','32px',book],
    '.demo .panel{border:4px solid var(--line);box-shadow:0 0 0 4px #ee927c,0 0 0 7px #9b6196}.demo h2{font-style:italic;letter-spacing:-.045em;text-shadow:2px 2px #ee927c}.demo button{border-radius:45% 22% / 30% 50%;border:2px solid var(--ink)}');
  add('arts-crafts','Arts and Crafts','アーツ・アンド・クラフツ',A,
    '葉や花の反復、落ち着いた天然色、丁寧な縁取りを組み合わせます。植物柄を余白や枠に配し、本文の読みやすさを保ちます。','植物 手工芸 パターン 装飾','#274d41',
    repeat(30,i=>{const x=(i%6)*82-8+(Math.floor(i/6)%2)*23,y=Math.floor(i/6)*57-8;return `<g transform="translate(${x} ${y}) rotate(-18)">${path('M0 57 Q0 15 47 0 Q42 35 0 57z','#729575')}${path('M0 57Q-30 34-22 17Q-1 28 0 57z','#a8ab78')}${circle(37,8,5,'#d6a47e')}</g>`})+
    rect(86,72,228,94,'#ede5bf','stroke="#253f35" stroke-width="5"')+txt(200,123,33,'Leaf &amp; Loom','#304b39','text-anchor="middle" '+serif)+txt(200,145,8,'HANDCRAFTED EDITIONS','#304b39','text-anchor="middle" '+small),
    ['#f1e6cc','#304634','#425e43','#e7dec1','#64775a','5px',book],
    '.demo .panel{border:5px double var(--line);border-top:10px solid #758563}.demo h2{font-style:italic}.demo button{border:3px double var(--paper);outline:1px solid var(--line)}');
  add('risograph','Risograph','リソグラフ',P,
    '少数の特色を刷り重ね、重なりが生む第三の色や版のずれを活かします。平坦な色面にも粒状の質感が残ります。','特色 印刷 版ずれ 網点','#f4e9d2',
    circle(147,105,76,'#fd7648')+circle(229,110,75,'#668bb1','style="mix-blend-mode:multiply"')+
    repeat(44,i=>line(153,32+i*3,267,32+i*3,'#f6ecd8',.55))+txt(23,205,56,'Overprint','#315a89',heavy)+txt(26,207,56,'Overprint','#e86541',heavy+' opacity=".6" style="mix-blend-mode:multiply"'),
    ['#f5ebd6','#223955','#275181','#f7edda','#526d8a','0',sans],
    '.demo .panel{border:2px solid var(--line);box-shadow:4px 3px #f18b65,-3px -2px #93b4c7}.demo h2{text-shadow:1.5px 1px #e58665}.demo button{border:1px solid var(--line);box-shadow:3px 2px #e58665}');
  add('letterpress','Letterpress','活版印刷',P,
    '厚い紙に押したような縁の陰影や、インクの濃淡で手触りを表します。控えめな配色にし、文字や罫線の凹凸を主役にします。','紙 活字 凹凸 触感','#e7dcc1',
    repeat(4,i=>line(27,22+i*3,373,22+i*3,'#80785e',.6))+
    txt(200,67,12,'P R I N T E R S ’   G U I L D','#6a5847','text-anchor="middle" '+serif)+
    txt(200,154,88,'Press','#fffae7','text-anchor="middle" '+serif)+txt(199,152,88,'Press','#705349','text-anchor="middle" '+serif)+
    path('M146 176h40l14-6 14 6h40l-40 2-14 6-14-6z','#837562')+txt(200,209,10,'FINE PAPERS &amp; TYPE','#6d6152','text-anchor="middle" '+small),
    ['#e9dec5','#513e34','#6b493b','#f0e5cd','#9a8972','3px',book],
    '.demo .panel{box-shadow:inset 0 1px 3px #aa997c,0 1px 0 #fffbdf;border:1px solid var(--line)}.demo h2{text-shadow:0 1.5px #fff9e4}.demo button{border:2px inset #c6b79b;box-shadow:inset 0 2px 3px #0003}');
  add('newspaper','Newspaper','新聞組み',P,
    '大見出し、段組み、細かな横罫で多くの記事に優先順位をつけます。狭い画面では段を減らし、本文の一行を短く保ちます。','新聞 段組み 見出し 情報密度','#eeecdd',
    line(14,15,386,15,ink,2)+txt(200,54,41,'The Daily Record',ink,'font-weight="bold" text-anchor="middle" '+serif)+line(14,64,386,64,ink,2)+line(14,69,386,69,ink)+
    txt(17,108,34,'A city in motion',ink,serif)+
    repeat(3,i=>repeat(15,j=>line(18+i*124,119+j*7,18+i*124+((i+j)%5===0?70:111),119+j*7,'#62635a',1.5)))+line(135,117,135,224,'#8d8c81')+line(259,117,259,224,'#8d8c81'),
    ['#f4f1e5','#26251f','#4d4236','#f4f1e5','#646259','0',book],
    '.demo .panel{border:0;border-top:5px double var(--ink);border-bottom:1px solid var(--line)}.demo h1{letter-spacing:-.05em}.demo summary{font-weight:bold;border-bottom:1px solid var(--line)}.demo button{border:1px solid var(--ink);font-family:Georgia,serif}');
  add('concrete-poetry','Concrete Poetry','コンクリート・ポエトリー',T,
    '単語の意味と配置をひとつの図像にします。行長や空白で単語に形を与え、配置自体を読む体験に変えます。','視覚詩 文字組み 空白 反復','#eeeadd',
    repeat(14,i=>txt(200,32+i*13,12,('echo '.repeat(1+Math.min(i,13-i))).trim(),i%3===0?'#9b4432':ink,`text-anchor="middle" ${mono} letter-spacing="${1+i/7}"`))+
    line(23,210,377,210,ink)+txt(23,227,9,'POEM IN FOURTEEN LINES',ink,mono),
    ['#f3eee1','#302c25','#82412e','#f3eee1','#6e6658','0',code],
    '.demo .panel{border-width:1px 0}.demo h2{letter-spacing:.16em}.demo button{border:1px dashed currentColor;font-family:monospace}.demo summary{padding-inline-start:1.5em}');
  add('didone','Didone','ディドネ',T,
    '縦画と細い横画の強いコントラスト、細いセリフが特徴。大きな見出しで字形を見せ、細部の表示には余裕を持たせます。','モダンローマン セリフ ハイコントラスト ファッション','#f1c4b4',
    txt(8,199,209,'Aa',ink,`${serif} letter-spacing="-19"`)+line(282,20,282,219,ink)+txt(301,61,17,'HIGH',ink,serif)+txt(301,84,17,'CONTRAST',ink,serif)+
    txt(300,176,9,'THICK STEM',ink,small)+line(301,184,371,184,ink,4)+txt(300,207,9,'HAIRLINE',ink,small)+line(301,216,371,216,ink,.7),
    ['#f6ddd4','#221b19','#783c3a','#fbebe2','#8d6e67','0',book],
    '.demo .panel{border-width:1px 0}.demo h1,.demo h2{font-weight:400;letter-spacing:-.055em;font-family:Didot,"Bodoni MT",Georgia,serif}.demo button{border:1px solid var(--ink);letter-spacing:.12em}');
  add('wood-type','Wood Type','木活字ポスター',T,
    '太く大きな木活字を紙幅いっぱいに詰めるポスター表現。段ごとに字幅とサイズを変え、短い言葉を力強く伝えます。','木版 極太 活字 ポスター','#eecb87',
    txt(200,33,14,'★   P R I N T   H O U S E   ★','#713e29','text-anchor="middle" '+serif)+line(18,44,382,44,ink,3)+
    txt(200,136,101,'SHOW',ink,`text-anchor="middle" textLength="360" lengthAdjust="spacingAndGlyphs" font-weight="900" ${serif}`)+
    txt(200,200,60,'TIME','#8f3e28',`text-anchor="middle" textLength="356" lengthAdjust="spacingAndGlyphs" font-weight="900" ${serif}`)+line(18,212,382,212,ink,4)+line(18,219,382,219,ink),
    ['#ecd4a2','#392d20','#813e29','#f4dfb0','#574431','0',book],
    '.demo .panel{border:5px double var(--ink)}.demo h1,.demo h2{font-weight:900;letter-spacing:-.06em}.demo button{font-weight:900;border-block:4px double currentColor}');
  add('illuminated','Illuminated Manuscript','装飾写本',P,
    '彩色された頭文字と縁飾りで、文章の始まりを示す写本の表現。金色、深い青、赤を小さな装飾面に集めます。','写本 頭文字 金彩 装飾','#e9d7ac',
    rect(20,20,150,199,'#32526a','stroke="#b49046" stroke-width="5"')+
    repeat(6,i=>path(`M24 ${33+i*31}Q90 ${19+i*31} 164 ${39+i*31}`,'none','stroke="#bfa465" stroke-width="1.8"'))+
    txt(92,179,162,'A','#e3c079','text-anchor="middle" '+serif)+txt(185,63,22,'Liber artis','#794431',serif)+
    repeat(13,i=>line(186,78+i*10,i%5===0?325:375,78+i*10,i%4===0?'#8a5138':'#786a4b',2)),
    ['#eadbb7','#433726','#733d32','#f4e6c6','#9e7d43','3px',book],
    '.demo .panel{border:5px double var(--line);border-left:10px solid #36566b}.demo h2::first-letter{color:#823e31;font-size:1.5em}.demo button{border:3px double #cba85f;color:#fae8b5;background:#395264}');
  add('kinetic-type','Kinetic Typography','キネティック・タイポグラフィ',T,
    '文字を移動・伸縮させ、視線を時間の流れに沿って誘導。操作時の短い変化を用い、動きを減らす設定にも対応します。','動き 時間軸 伸縮 タイポグラフィ','#cfec44',
    repeat(7,i=>txt(22+i*7,81+i*17,62,'MOVE',i===6?ink:'none',`font-weight="900" letter-spacing="-4" stroke="#1b261e" stroke-width="${i===6?0:1.2}"`))+
    txt(380,219,10,'MOTION / TYPE',ink,'text-anchor="end" '+small),
    ['#d9ed71','#1b261d','#364e28','#e9f6a6','#34492e','0',sans],
    '.demo .panel{border:2px solid var(--line);border-left-width:8px}.demo h2{font-style:italic;letter-spacing:-.06em}.demo button{font-weight:850;transition:letter-spacing .18s,transform .18s}.demo button:hover,.demo button:focus-visible{letter-spacing:.12em;transform:translateX(3px)}@media(prefers-reduced-motion:reduce){.demo button{transition:none}.demo button:hover,.demo button:focus-visible{transform:none;letter-spacing:normal}}');
  add('zine','DIY Zine','DIYジン',P,
    'コピーの荒い黒、手書きの線、テープで留めた紙片を組み合わせます。手製の小冊子らしく、整いすぎない見出しで個性を出します。','自主出版 モノクロ コピー パンク','#dbd5c4',
    path('M-10 22l82-12 38 12 55-12 72 9 66-11 116 10v153l-59-8-48 7-80-12-66 10-74-10-102 9z',ink)+
    txt(28,121,79,'NOISE','#f2eee0','font-weight="950" font-style="italic" letter-spacing="-5" transform="rotate(-5 200 120)"')+
    rect(41,10,70,21,'#e2bd71','opacity=".85" transform="rotate(-12 60 21)"')+
    path('M126 196q37-23 62-8t47-2t60-1','none','stroke="#5c5a51" stroke-width="3"')+txt(24,217,14,'A CUT-AND-PASTE ZINE',ink,mono),
    ['#e4e0d4',ink,'#393932','#f7f4e8','#262621','0',code],
    '.demo .panel{border:2px dashed var(--ink);box-shadow:5px 3px var(--ink)}.demo h2{transform:rotate(-1.5deg);background:var(--ink);color:var(--paper);width:fit-content;padding:.12em .4em}.demo button{border:2px solid var(--ink);transform:rotate(.7deg)}');
  add('vertical-type','Vertical Typesetting','和文縦組み',T,
    '縦方向に流れる本文を右から左へ送り、余白や短い見出しで間を取ります。縦組みと横組みの接点に情報の階層が現れます。','日本語 縦書き 明朝 余白','#dfe3d6',
    circle(99,93,58,'#b95646')+
    txt(336,62,35,'余','#343932',serif)+txt(336,106,35,'白','#343932',serif)+txt(336,150,35,'の','#343932',serif)+txt(336,194,35,'庭','#343932',serif)+
    repeat(5,i=>txt(288,50+i*27,18,['風','を','読','む','。'][i],'#5a6657',serif))+
    line(268,28,268,211,'#536154')+txt(24,213,10,'SPACE BETWEEN WORDS','#414c42',small),
    ['#e8ebdf','#283a2c','#844838','#f5f4e9','#859280','0',book],
    '.demo .panel{border:0;border-inline-end:3px solid var(--line)}.demo .panel h2{writing-mode:vertical-rl;text-orientation:mixed;max-block-size:100%;margin-block:.3em .8em;letter-spacing:.12em}.demo button{border:1px solid var(--line);letter-spacing:.1em}');
  add('halftone','Halftone','ハーフトーン',P,
    '点の大きさや間隔で濃淡を再現する印刷技法。単色でも立体感が生まれ、粗い網点は画面上で強いグラフィックになります。','網点 スクリーン 印刷 階調','#f3cf52',
    repeat(280,i=>{const x=(i%28)*10+122,y=Math.floor(i/28)*15+23;return circle(x,y,1+6*(1+Math.sin(x/57+y/45))/2,'#242626')})+
    rect(0,136,251,83,'#f3cf52')+txt(15,190,52,'DOTS.',ink,heavy)+txt(19,212,10,'TONE INTO PATTERN',ink,small),
    ['#f6da74','#23241d','#49421f','#fff1bc','#47452e','0',sans],
    '.demo .panel{border:2px solid var(--ink);border-top:8px dotted var(--ink)}.demo h2{font-weight:900;letter-spacing:-.04em}.demo button{box-shadow:4px 4px var(--ink);border:2px solid var(--ink)}');
  window.printStyles=styles;
})();
