// Material choices are emitted only for the current page.
const materials=[
  ['swiss bauhaus de-stijl constructivism suprematism newspaper zine dada op-art wood-type wireframe halftone kinetic-type metro flat',
    '--knob:0;--thumb-width:12px;--rail:3px;--grip-shadow:none;--modal-border:3px solid var(--ink);--field-edge:2px solid var(--ink);--check-shape:0;--tool-border:1px solid currentColor;'],
  ['editorial letterpress vertical-type didone concrete-poetry art-nouveau arts-crafts illuminated wood-type foil art-deco',
    '--rail:2px;--grip:var(--panel);--edge:2px solid var(--signal);--grip-shadow:0 0 0 2px var(--panel),0 0 0 3px var(--signal);--modal-border:4px double var(--signal);--tool-border:1px solid transparent;'],
  ['pixel desktop-95 bitmap-mac teletext early-web gameboy-lcd vhs arcade flip-dot terminal ascii',
    '--knob:0;--thumb-width:14px;--rail:8px;--check-shape:0;--signal:var(--ink);--edge:2px solid var(--ink);--grip:var(--panel);--grip-shadow:3px 3px var(--ink);--modal-border:3px solid var(--ink);--modal-shadow:6px 6px var(--ink);--tool-border:1px solid currentColor;'],
  ['synthwave hud thermal phosphor oscilloscope radial-menu wireframe-3d glitch terminal blueprint arcade',
    '--signal:var(--ink);--knob:2px;--thumb-width:10px;--rail:3px;--grip-shadow:0 0 12px var(--signal);--modal-border:1px solid var(--signal);--modal-shadow:inset 0 0 20px var(--groove),0 0 24px #0006;--tool-border:1px solid currentColor;'],
  ['neubrutalism memphis risograph zine dada',
    '--field-edge:2px solid var(--ink);--tool-border:2px solid currentColor;--modal-border:3px solid var(--ink);--modal-shadow:8px 8px var(--ink);--tool-shadow:3px 3px currentColor;--field-shadow:3px 3px var(--ink);--grip:var(--accent);--edge:2px solid var(--ink);--grip-shadow:3px 3px var(--ink);--rail:8px;'],
  ['steampunk skeuomorphism patchbay oscilloscope',
    '--rail:9px;--track-shadow:inset 0 2px 4px #000b,0 1px 1px #fff7;--knob:3px;--grip:linear-gradient(90deg,#817866,#fff1ce 20%,#b2a895 49%,#393022 50% 55%,#beb098 56%,#95856b);--edge:1px solid #282519;--grip-shadow:0 2px 4px #0009;--field-shadow:inset 1px 2px 4px #0004;--tool-shadow:inset 0 1px #fff5,0 2px 3px #0005;'],
  ['clay neumorphism ceramic',
    '--field-shadow:inset 3px 3px 6px #4c354627,inset -3px -3px 6px #fff9;--field-edge:1px solid #0002;--tool-border:1px solid #fff8;--tool-shadow:3px 5px 9px #4c354622,-3px -3px 8px #fff7;--grip:radial-gradient(circle at 30% 24%,#fff9,transparent 62%),var(--accent);--rail:10px;--track-shadow:var(--field-shadow);--modal-shadow:inset 4px 6px 10px #fff9,inset -5px -8px 12px #58304533,0 18px 42px #472b363d;--check-shape:40%;'],
  ['spatial glass',
    '--tool-face:#ffffff4d;--tool-border:1px solid #fffc;--tool-shape:24px;--field-edge:1px solid #fffc;--field-face:#ffffff80;--field-shadow:0 2px 9px #30325515;--modal-border:1px solid #ffffffd9;--modal-face:linear-gradient(120deg,#ffffffae,#f5f4ff75);--modal-shadow:0 26px 88px #25275b35,inset 1px 1px #fff9;--veil:rgba(36,37,85,.24);--frost:blur(24px) saturate(155%);--rail:6px;--grip:#fff;--edge:1px solid #fffe;--grip-shadow:0 2px 6px #1c174960;--groove:#fffb;'],
  ['art-deco foil steampunk','--signal:#e4bf73;--tool-border:1px solid #dfbf76;--modal-border:5px double #d6af69;--modal-shadow:inset 0 0 0 5px var(--panel),inset 0 0 0 6px #ceaf6999,0 18px 56px #0007;'],
  ['bento desktop-95','--foot:var(--panel);'],
  ['desktop-95','--field-face:#fff;--tool-face:#c4c3bb;--tool-shadow:inset 1px 1px white,inset -2px -2px #444;--field-shadow:inset 2px 2px #666;--grip-shadow:inset 2px 2px #fff,inset -2px -2px #555;--grip:#c0c0c0;--signal:#102c88;'],
  ['stitched wireframe','--field-edge:2px dashed var(--ink);--tool-border:1px dashed currentColor;--modal-border:2px dashed var(--ink);'],
  ['vaporwave','--field-face:linear-gradient(90deg,#bafafa,#fac6f3);--tool-shadow:3px 3px #874ca4;--modal-shadow:8px 7px #38c8d9;--grip-shadow:3px 3px #34cfeb;--knob:0;']
];
const banners={
  swiss:'.mock .scene-mast{border-bottom:5px solid var(--accent)}.mast>b{color:var(--accent)}',
  bauhaus:'.mast>b:before{content:"";display:inline-block;width:1em;height:1em;border-radius:50%;background:#ca331f;box-shadow:1.25em 0 #214b83;margin-right:1.7em}',
  editorial:'.mock .mast>b{font:700 1.08rem var(--font);letter-spacing:.12em}.mock .mast{border-block:1px solid;padding-block:.6rem}',
  'art-deco':'.mock .mast{border-block:4px double var(--accent);padding:12px 0}.mast>b{font:1.2rem var(--font);letter-spacing:.1em}',
  ascii:'.mock .raster pre{font-size:clamp(8px,2.5vw,18px);line-height:1.06;overflow:visible;letter-spacing:.04em;padding:4px 0}',
  'desktop-95':'body[data-scene=desktop-95] .mock{grid-template-rows:auto 1fr}.mock .station-head{color:#131313;background:#c4c3bb;margin:0;padding:6px 12px;border-bottom:2px outset #ddd}.mock .desk{min-height:70vh}',
  'bitmap-mac':'.mock .station-head{background:white;padding:6px 14px;border:2px solid}',
  teletext:'.mock .station-head{background:#2237a1;color:white;padding:8px;border:0}',
  'early-web':'.mock .station-head{color:#241645;border-block:4px ridge #ead1f1;padding-block:8px}',
  'synthwave':'.mock .station-head{border-color:#ff81dd;color:#ffbcf7;text-shadow:0 0 8px #fa5cf4}',
  steampunk:'.mock .maker{padding-block:14px;border-block:4px double #c6a260;color:#f4db9c}',
  bento:'.mx.bento>header{color:#f5f8e9}.site-colophon .atlas-kit.demo{background:#e2edab;color:#21221e}',
  'split-screen':'.mx.split-screen>header.scene-mast{background:#fae9d8;color:#293440}',
  spatial:'.mx.spatial .room{flex:1;align-items:stretch;min-height:0}.mx.spatial .room .workspace{width:min(94%,1120px);min-height:clamp(525px,67dvh,820px);margin:20px auto}.mx.spatial .workspace figure{max-width:660px}.mx.spatial .workspace figcaption small{font-size:.78rem}.mx.spatial .workspace .dock{bottom:2%}.mx.spatial .workspace .float{background:#fafef1c7;box-shadow:0 12px 24px #36564737,inset 0 1px #fff,0 2px 6px #373d4115}.mx.spatial .workspace .zoom{width:134px}.mx.spatial .workspace .zoom input{width:105px}@media(max-width:880px){.mx.spatial .room .workspace{min-height:490px}.mx.spatial .workspace .zoom{width:112px}.mx.spatial .workspace .zoom input{width:86px}}@media(max-width:750px){.mx.spatial .room .workspace{min-height:clamp(465px,65dvh,665px);padding:72px 0 130px}.mx.spatial .workspace .zoom{width:auto;bottom:74px;right:1%}.mx.spatial .workspace .dock{left:1%;bottom:6px}.mx.spatial .workspace .tools{top:5px}.mx.spatial .workspace .zoom input{width:clamp(88px,30vw,170px)}}',
  'layered-map':'.mx.layered-map .legend{max-width:24rem}@media(min-width:551px) and (max-width:920px){.mx.layered-map .legend{position:static;max-width:none}}',
  'neubrutalism':'.mx.neubrutalism form label{display:grid;gap:.45em}.mx.neubrutalism form label select{width:100%}',
  glass:'.site-colophon .atlas-kit .panel{background:#ffffff52;border:1px solid #fff9;backdrop-filter:blur(16px)}'
};
module.exports=id=>':root{'+materials.filter(([ids])=>ids.split(' ').includes(id)).map(x=>x[1]).join('')+'}\n'+(banners[id]||'');
