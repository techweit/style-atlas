const ticks = Array.from({length:31}, (_,i) => {
  const angle = -120 + i*8;
  return '<path transform="rotate('+angle+')" d="M0 -84v'+(i%5===0?13:6)+'"/>';
}).join('');
const numerals = Array.from({length:7}, (_,i) => {
  const angle = (-120+i*40)*Math.PI/180;
  return '<text x="'+(62*Math.sin(angle))+'" y="'+(-62*Math.cos(angle)+4)+'">'+i+'</text>';
}).join('');
const spokes = Array.from({length:8},(_,i)=>'<path d="M0 -14V-54" transform="rotate('+i*45+')"/>').join('');
module.exports = {
  title:'Aether Works｜飛行船の機関室',
  html:`<header class="maker"><b>AETHER WORKS</b><span>飛行船整備局</span></header>
  <section class="engine"><header class="plate"><small>ENGINE TELEGRAPH</small><h1>飛行船の機関室</h1><p>主蒸気弁を開き、圧力計と動輪の回転を確かめてください。</p></header>
  <div class="machines"><figure><svg viewBox="-106 -106 212 212" aria-label="蒸気圧力計"><circle r="99" fill="#b99a65" stroke="#695232" stroke-width="5"/><circle r="90" fill="#f0e2bf" stroke="#4c3c2c" stroke-width="3"/><g fill="none" stroke="#483e30" stroke-width="2">${ticks}</g><g fill="#433626" text-anchor="middle" font-size="13">${numerals}</g><g class="needle"><path d="M-5 12 0 -75 5 12Z" fill="#943f2b"/></g><circle r="8" fill="#4a392b"/><text y="58" text-anchor="middle" font-size="12" fill="#4d3829">PRESSURE · bar</text></svg><figcaption>蒸気圧 <output id="pressure">0.0 bar</output></figcaption></figure>
  <div class="pipe" aria-hidden="true"></div>
  <figure><svg viewBox="-80 -80 160 160" aria-label="機関の動輪"><circle r="74" fill="#19261f" stroke="#b1935b" stroke-width="4"/><g class="wheel" stroke="#bfa064" stroke-width="8"><circle r="54" fill="#26362f"/>${spokes}<circle r="13" fill="#675034"/><circle cx="0" cy="-54" r="4" fill="#e9d9a4" stroke="none"/></g></svg><figcaption>動輪 <output id="rpm">0 rpm</output></figcaption></figure></div>
  <div class="console"><label for="valve">主蒸気弁 <output id="opening">0%</output></label><input id="valve" type="range" min="0" max="100" step="5" value="0"><button type="button" id="shut">弁を閉じる</button></div></section>`,
  css:`.mock{background:repeating-linear-gradient(95deg,#26352d 0 2px,#28372f 3px 6px);font-family:Georgia,serif;color:#efddb5;padding:clamp(16px,4vw,52px)}.maker,.engine{max-width:920px;margin:auto}.maker{display:flex;justify-content:space-between;align-items:center;gap:1em;border-block:3px double #aa8e60;padding:.7em 0;color:#e0c08b;letter-spacing:.1em}.maker span,.plate small{font-size:.82rem}.engine{margin-block:clamp(24px,5vw,56px);padding:clamp(16px,3vw,36px);border:5px ridge #a78956;background:radial-gradient(circle at 9px 9px,#ad925e 2px,transparent 4px),radial-gradient(circle at calc(100% - 9px) 9px,#ad925e 2px,transparent 4px),#32433a;box-shadow:0 10px 24px #142019}.plate{text-align:center}.plate small{letter-spacing:.24em;color:#e1c18d}.plate h1{font-size:clamp(1.7rem,4vw,3rem);margin:.25em 0}.plate p{margin:.5em auto;line-height:1.7}.machines{display:grid;grid-template-columns:minmax(0,1fr) minmax(10px,1fr) minmax(0,1fr);align-items:center;max-width:660px;margin:2em auto}.machines figure{margin:0;min-width:0}.machines svg{width:100%;display:block}.machines figcaption,.console label{display:flex;gap:.4em;align-items:center;justify-content:center;flex-wrap:wrap}.machines output,.console output{font:600 1rem monospace;color:#fae3ad}.pipe{height:15px;background:linear-gradient(#725735,#e1c58d,#9f7947,#5e462d);border-inline:4px ridge #bf9d67}.console{display:flex;align-items:center;gap:15px;flex-wrap:wrap;border-top:3px double #a68e62;padding-top:1em}.console input{flex:1 1 130px;min-width:80px;accent-color:#c9a465}.console button{background:linear-gradient(#e8cda0,#b79a68);border:2px outset #c0a578;color:#2f291c;padding:.45em .85em}.needle{transform:rotate(-120deg);transition:transform .25s}.wheel{transform-origin:0 0}@media(max-width:470px){.machines{grid-template-columns:1fr 16px 1fr}.maker{letter-spacing:0}.machines figcaption{font-size:.85rem}}`,
  js:`const valve=document.querySelector('#valve'), wheel=document.querySelector('.wheel');
const motion=wheel.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:60000,iterations:Infinity});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function update(){
  const opening=Number(valve.value), speed=Math.round(opening*1.2);
  document.querySelector('#opening').textContent=opening+'%';
  document.querySelector('#pressure').textContent=(6*opening/100).toFixed(1)+' bar';
  document.querySelector('#rpm').textContent=speed+' rpm';
  document.querySelector('.needle').style.transform='rotate('+(-120+2.4*opening)+'deg)';
  if(speed && !reduced.matches){motion.updatePlaybackRate(speed);motion.play()}else motion.pause();
}
valve.oninput=update;reduced.addEventListener('change',update);document.querySelector('#shut').onclick=()=>{valve.value=0;update()};update();`
};
