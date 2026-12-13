module.exports={
  title:'Iris Wallet｜メンバーカード',
  html:`<div class="mx glass">
  <header><b><i></i>Iris Wallet</b><small>MEMBERSHIP</small></header>
  <section class="wallet">
    <div class="balance">
      <p class="eyebrow">MY WALLET　 /　 01</p>
      <h1>マイカード</h1>
      <figure>
        <div class="line"><b><i></i> iris</b><span id="state">● 利用中</span></div>
        <div class="points"><small>利用可能なポイント</small><br>12,480 <span>pt</span></div>
        <div class="line"><span id="digits">••••　••••　••••　0168</span><button id="reveal" aria-pressed="false">表示</button></div>
        <div class="line"><small>AOI HAYASE</small><small>PEARL　 /　 04.28</small></div>
      </figure>
      <p class="expiry">うち 320 pt の有効期限は 2027年1月31日です。</p>
      <div class="security"><div class="line"><div>利用通知<small id="notice">決済ごとにお知らせ</small></div><button id="notify" role="switch" aria-label="利用通知" aria-checked="true"></button></div>
      <div class="line"><div>カードの管理<small>紛失時には一時停止できます</small></div><button id="lock">一時停止</button></div></div>
    </div>
    <section class="ledger">
      <div class="line"><h2>利用履歴</h2><select aria-label="履歴の種類"><option value="all">すべて</option><option value="plus">獲得</option><option value="minus">利用</option></select></div>
      <p class="month">2026年　12月</p>
      <ul>${[
        ['11','森の書店 代々木店','書籍・雑誌',48,'M'],['09','Lino Coffee','カフェ',-500,'L'],['07','Iris 冬のありがとう特典','会員特典',1000,'✳'],['05','SUNDAY MARKET','食品・日用品',132,'S'],['02','港町シネマ','映画',-800,'港'],['01','Lino Coffee','カフェ',14,'L']
      ].map(([day,name,type,pts,icon],i)=>'<li data-kind="'+(pts>0?'plus':'minus')+'"><button data-idx="'+i+'"><em>'+icon+'</em><span>'+name+'<small>12月'+day+'日 ・ '+type+'</small></span><strong>'+(pts>0?'+':'−')+Math.abs(pts).toLocaleString('en-US')+' pt</strong></button></li>').join('')}</ul>
      <details class="fold"><summary>ポイントの使い方</summary><p>お会計の前に、使いたいポイント数をスタッフにお伝えください。加盟店で 1 pt から、1 pt ＝ 1 円として使えます。</p></details>
    </section>
  </section>
  <dialog aria-labelledby="walletTitle"><small>IRIS　 /　 PEARL</small><h2 id="walletTitle"></h2><p id="reason"></p><form method="dialog" class="line"><button value="back" autofocus>閉じる</button><button class="primary" value="ok"></button></form></dialog>
</div>`,
  css:`
.glass{min-height:100%;padding:0 clamp(16px,5vw,90px) clamp(40px,7vw,110px);position:relative;isolation:isolate;background:radial-gradient(ellipse at 5% 20%,#fff2eb,transparent 44%),radial-gradient(ellipse at 78% 90%,#98e5e9,transparent 56%),linear-gradient(125deg,#ebd1f5,#b0afea 62%,#dce5fe);overflow:hidden;color:#232342}
.glass:before,.glass:after{content:'';width:55vw;aspect-ratio:1.13;position:absolute;z-index:-1;top:10%;left:6%;border-radius:48% 62% 40% 64%;background:radial-gradient(circle at 25% 18%,#ffdecf,#f4a7cd 21%,#ad98fa 49%,#566be7 69%,#8ccfff 85%);transform:rotate(-33deg);box-shadow:inset 12px -26px 70px #fff8,0 40px 95px #51419447}
.glass:after{width:37vw;left:78%;top:42%;background:radial-gradient(circle at 22% 25%,#fff4d9,#81f4e4 44%,#799de7 74%,#cadbff)}
.glass h1,.glass h2,.glass p,.glass figure,.glass ul{margin:0}
.glass .scene-mast{padding:20px 0;border-bottom:1px solid #fffa}
.glass b{display:inline-flex;align-items:center;gap:10px;font-size:1.34rem;letter-spacing:-.04em}
.glass i{width:1.25em;height:1.25em;border-radius:50%;display:inline-block;background:conic-gradient(#7958db,#78d7fa,#fff4d0,#e699ce,#7958db);box-shadow:inset 0 1px 3px #fff;transform:rotate(-35deg)}
.glass i:after{content:'';display:block;background:#fff9;width:40%;height:80%;margin:10% auto;border-radius:50%}
.glass .wallet{max-width:1110px;display:grid;grid-template-columns:1fr 1.07fr;gap:clamp(30px,6vw,95px);margin:clamp(36px,6vw,96px) auto 0;align-items:center}
.glass .wallet>*{min-width:0}
.glass .eyebrow,.glass .month,.glass .line>small{font-size:.76rem;font-weight:600;letter-spacing:.15em}
.glass h1{font-size:clamp(1.9rem,4vw,3rem);line-height:1.3;margin:.22em 0 .65em;letter-spacing:-.04em}
.glass :is(figure,.ledger,.security){background:linear-gradient(125deg,#fff8,#ffffff38);backdrop-filter:blur(24px) saturate(140%);border:1px solid #ffffffd9;box-shadow:0 20px 54px #3539651c,inset 1px 1px 1px #fff5;border-radius:28px;padding:clamp(18px,2.5vw,36px)}
.glass figure{background:linear-gradient(125deg,#ffffffad,#ffffff32 47%,#e9eaff77);position:relative;isolation:isolate;overflow:hidden}
.glass figure:before{content:'';position:absolute;inset:-50% -55% 0 45%;z-index:-1;border:1px solid #fff9;border-radius:50%;box-shadow:0 0 0 12px #fff2,0 0 0 24px #fff2,0 0 0 36px #fff2,0 0 0 48px #fff2,0 0 0 60px #fff2,0 0 0 72px #fff2}
.glass .line,.glass li button{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.glass .points{font-size:clamp(2.9rem,5vw,4.6rem);font-weight:600;line-height:1.1;letter-spacing:-.05em;margin:26px 0}
.glass .points small{font-size:.85rem;letter-spacing:.03em;display:inline-block;vertical-align:bottom}
.glass .points span{font-size:.42em}
.glass figure .line:last-child{margin-top:18px}
.glass #digits{font:500 clamp(.84rem,1.25vw,1rem)/1.6 monospace}
.glass #state,.glass button{border:1px solid #fffd;border-radius:40px;background:#fff6;color:inherit;font-size:.86rem;padding:.5em 1em}
.glass button:hover{background-color:#fff9}
.glass .expiry{font-size:.8rem;margin:14px 0 22px}
.glass .security{padding-block:6px}
.glass .security .line{padding:14px 0;font-size:.95rem}
.glass .security .line+.line{border-top:1px solid #fffa}
.glass :is(.security,li) small{display:block;font-size:.76rem;color:#434369;margin-top:4px}
.glass #notify{width:49px;padding:3px;background:#63617f61}
.glass #notify:after{display:block;content:'';background:#fff;width:21px;height:21px;box-shadow:0 2px 4px #29225030;border-radius:50%;transition:transform .2s}
.glass #notify[aria-checked=true]{background:#5746af}
.glass #notify[aria-checked=true]:after{transform:translateX(20px)}
.glass .month{padding:32px 0 2px}
.glass ul{list-style:none;padding:0}
.glass li+li{border-top:1px solid #fffa}
.glass li button{padding:18px 0;width:100%;background:none;border:0;text-align:left;flex-wrap:nowrap;border-radius:9px;font-weight:600;font-size:.98rem}
.glass li span{flex:1;min-width:0;overflow-wrap:anywhere}
.glass li strong{font-variant-numeric:tabular-nums;white-space:nowrap}
.glass li[data-kind=plus] strong{color:#285c55}
.glass em{font:600 1.12rem Georgia;color:#51447c;background:#fff8;border:1px solid white;width:42px;aspect-ratio:1;flex:none;border-radius:50%;display:grid;place-items:center}
.glass li:nth-child(2n) em{background:#ffe7dfaa}
.glass .fold{margin-top:14px;font-size:.9rem}
.glass dialog h2{margin:20px 0 12px}
.glass dialog p{margin-bottom:30px;white-space:pre-line;line-height:1.9}
.glass button.primary{background:#3f337dee;color:white;padding:.75em 1.4em}
@media(max-width:820px){.glass .wallet{grid-template-columns:100%;max-width:530px}.glass:before{width:125vw;left:-23%}.glass:after{top:55%;width:100vw;left:33%}}
@media(max-width:430px){.glass .line>small{letter-spacing:.02em}.glass li button{font-size:.85rem}.glass li em{width:32px}.glass .security small{font-size:.71rem}.glass .security .line{gap:6px}.glass .points{margin:14px 0 23px}.glass .points small{line-height:1.7}.glass figure,.glass .ledger{padding:16px}.glass .security{padding-inline:14px}}
`,
  js:'('+function(){
    const root=document.querySelector('.glass'),q=s=>root.querySelector(s);
    let locked=false,shown=false;
    q('#reveal').onclick=e=>{
      shown=!shown;q('#digits').textContent=shown?'5086　2017　7953　0168':'••••　••••　••••　0168';
      e.currentTarget.textContent=shown?'隠す':'表示';e.currentTarget.setAttribute('aria-pressed',shown);
    };
    q('#notify').onclick=e=>{
      const on=e.currentTarget.getAttribute('aria-checked')!=='true';
      e.currentTarget.setAttribute('aria-checked',on);q('#notice').textContent=on?'決済ごとにお知らせ':'通知はオフです';
    };
    q('select').onchange=e=>root.querySelectorAll('li').forEach(li=>li.hidden=e.target.value!=='all'&&e.target.value!==li.dataset.kind);
    function show(title,reason,confirm){
      q('#walletTitle').textContent=title;q('#reason').textContent=reason;
      q('.primary').hidden=!confirm;q('.primary').textContent=confirm||'';
      const modal=q('dialog');modal.returnValue='';modal.showModal();
    }
    q('#lock').onclick=()=>show(locked?'カードを再開しますか？':'カードを一時停止しますか？',locked?'加盟店でのポイントの付与と利用を再開します。':'停止中はポイントを獲得・利用できません。残高はそのまま保持され、いつでも再開できます。',locked?'再開する':'停止する');
    q('dialog').onclose=e=>{
      if(e.target.returnValue!=='ok')return;
      locked=!locked;q('#state').textContent=locked?'Ⅱ 一時停止中':'● 利用中';q('#lock').textContent=locked?'利用再開':'一時停止';
    };
    root.querySelectorAll('[data-idx]').forEach(btn=>btn.onclick=()=>{
      const i=Number(btn.dataset.idx);
      show(btn.querySelector('span').firstChild.data,btn.querySelector('small').textContent+'　'+['16:24','08:17','10:00','13:52','19:05','08:41'][i]+'\n'+(btn.closest('li').dataset.kind==='plus'?'獲得　':'利用　')+btn.querySelector('strong').textContent+'\n取引番号　IR-2612-0'+(963-i*71));
    });
  }.toString()+')();'
};
