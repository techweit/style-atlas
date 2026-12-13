'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const dist=path.join(root,'dist');
// dist is disposable. Do not include source modules in the Pages artifact.
fs.rmSync(dist,{recursive:true,force:true});
fs.cpSync(path.join(root,'public'),dist,{recursive:true});
fs.mkdirSync(path.join(dist,'specimens'));
const ids=new Set();
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const esc=text=>text.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const baseCSS=read('base.css'),renderKit=require('./kit.cjs'), controls=read('controls.css'),kitJS=read('kit.js');
let count=0;
const catalog={};
for(const group of ['surface','print','digital']){
  const styles={};vm.runInNewContext(fs.readFileSync(path.join(root,'styles',group+'.js'),'utf8'),{window:styles});
  catalog[group]=[];
  const mocks=require('../mocks/'+group+'.cjs');
  for(const style of styles[group+'Styles']){
    const mock=require('../mocks/editions.cjs')(mocks[style.id],style.id,group);
    if(!mock?.title||!mock.html||!mock.css||typeof mock.js!=='string')throw Error('Missing mock for '+style.id);
    const {id,en,ja,cat,desc,tags}=style;
    if(!/^[a-z0-9-]+$/.test(id)||ids.has(id))throw Error('Invalid or duplicate id: '+id);
    ids.add(id);
    fs.writeFileSync(path.join(dist,'specimens',id+'.svg'),style.art);
    catalog[group].push({id,en,ja,cat,desc,tags,example:mock.title});
    const dir=path.join(dist,'examples',style.id);
    fs.mkdirSync(dir,{recursive:true});
    const write=(name,value)=>fs.writeFileSync(path.join(dir,name),value);
    const photo=path.join(root,'mocks','photos',id+'.webp');
    if(fs.existsSync(photo))fs.copyFileSync(photo,path.join(dir,'photo.webp'));
    const kit=renderKit(mock.html,mock.js);
    // Keep the exported document easy to navigate in an editor.
    const markup=mock.html.replace(/>(?=<\/?(?:article|section|header|footer|aside|nav|figure|form|fieldset|table|details|div|h[1-6]|ul|ol|dl|p)\b)/g,'>\n');
    const doc='<!doctype html>\n<html lang="ja">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>'+esc(mock.title)+' — '+esc(style.en)+'</title>\n  <link rel="stylesheet" href="./style.css">\n</head>\n<body data-scene="'+id+'" data-family="'+group+'">\n<main class="mock">\n'+markup+'\n</main>\n'+kit.replaceAll('{{desc}}',esc(style.desc)).replaceAll('{{brand}}',esc(mock.title.split('｜')[0]))+'\n<script src="./demo.js"></script>\n</body>\n</html>\n';
    write('index.html',doc);
    const vars=style.css.match(/\.demo\{([^}]+)\}/)[1].split(';').filter(v=>v.startsWith('--')).join(';');
    const formatRules=css=>css.replace(/}(?=[.#@])/g,'}\n');
    write('style.css',':root{'+vars+'}\n'+baseCSS+'\n/* Mock website */\n'+formatRules(mock.css)+'\n/* Component examples */\n'+formatRules(style.css)+'\n'+controls+'\n'+require('./finish.cjs')(id).trimEnd()+'\n');
    const script='/* '+mock.title+' */\n(()=>{\n'+mock.js+'\n})();\n'+kitJS;
    new vm.Script(script);write('demo.js',script);
    write('specimen.svg',style.art);
    count++;
  }
}
fs.writeFileSync(path.join(dist,'catalog.js'),'window.atlasCatalog='+JSON.stringify(catalog,null,2)+';\n');
const order=require('../public/order.js')(catalog);
const nav=read('demo-navigation.html').replace('{{navCss}}',read('demo-nav.css'));
const references={
  swiss:['スイス国立図書館「The International style」','https://www.nb.admin.ch/en/the-international-style-1950-1970'],
  glass:['Nielsen Norman Group「Glassmorphism」','https://www.nngroup.com/articles/glassmorphism/']
};
order.forEach((style,i)=>{
  const {id}=style;
  const previous=order[(i+order.length-1)%order.length],next=order[(i+1)%order.length];
  const fields={...style,prevId:previous.id,prevName:previous.en,nextId:next.id,nextName:next.en};
  const ref=references[id];
  const header=nav.replace('<atlas-navigation>', '<atlas-navigation data-style="'+id+'">')
    .replace('{{reference}}',ref?'<p><a class="ref" href="'+ref[1]+'">'+esc(ref[0])+'</a></p>':'')
    .replace(/{{(\w+)}}/g,(_,key)=>esc(fields[key]));
  const publicPage=fs.readFileSync(path.join(dist,'examples',id,'index.html'),'utf8')
    .replace(/(src|href)="\.\//g,'$1="../../examples/'+id+'/')
    .replace('</head>','  <script src="../../atlas-theme.js"></script>\n</head>')
    .replace('</header>',()=>header+'\n</header>')
    .replace('</body>','<script src="../../demo-navigation.js"></script>\n</body>');
  const pageDir=path.join(dist,'demo',id);
  fs.mkdirSync(pageDir,{recursive:true});
  fs.writeFileSync(path.join(pageDir,'index.html'),publicPage);
});
execFileSync('python3',[path.join(__dirname,'zip-examples.py'),dist]);
console.log('Generated '+count+' independent examples.');
