// Dependency-free logic tests. Browser behavior is covered separately by smoke.cjs.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
class Element {
 constructor(){this.children=[];this.textContent='';this.value='';this.hidden=false;this.dataset={};this.classList={add(){},toggle(){}};}
 append(...els){this.children.push(...els);}
 replaceChildren(){this.children=[];}
 addEventListener(){}
 setAttribute(){}
 removeAttribute(){}
 checkValidity(){return true;}
 reset(){}
 focus(){}
 click(){}
}
const elements=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element()]));
for(const [id,val] of Object.entries({stock:'60',people:'4',dailyWater:'10',watts:'10',hours:'5',quantity:'2',battery:''})) elements.get(id).value=val;
const translated=[...html.matchAll(/data-i18n="([^"]+)">([^<]+)</g)].map(m=>Object.assign(new Element(),{dataset:{i18n:m[1]},textContent:m[2]}));
const store=new Map();
const document={getElementById:id=>{assert(elements.has(id),id);return elements.get(id);},querySelectorAll:q=>q==='[data-i18n]'?translated:[],createElement:()=>new Element(),documentElement:new Element()};
const sandbox={document,navigator:{onLine:true},window:{addEventListener(){}},location:{protocol:'file:',hostname:''},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Intl,Date,Math,JSON,console,confirm:()=>true};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),sandbox);
const run=code=>vm.runInContext(code,sandbox);
run("lang='en'; renderLanguage()");
assert.equal(document.documentElement.dir,'ltr');
elements.get('stock').value='120';run('calcWater()');assert.equal(elements.get('days').textContent,'3');
elements.get('battery').value='100';run('calcEnergy()');assert.equal(elements.get('energyWh').textContent,'100');assert.equal(elements.get('batteryHours').textContent,'5 hours');
elements.get('watts').value='0';run('calcEnergy()');assert.equal(elements.get('batteryHours').textContent,'—');
run("notes=[{id:'a',title:'Test',body:'Hello',updated:'2026-12-28T00:00:00Z'}]; saveNotes(); renderNotes()");
assert.equal(JSON.parse(store.get('gaza-offline-notes-v1'))[0].body,'Hello');
assert.equal(elements.get('notesList').children[0].children[2].textContent,'Hello');
assert.equal(run("validNote({id:'a',title:'',body:'Hello',updated:'2026-12-28'})"),false);
run("qIndex=0;selected=1;score=1;renderQuiz()");
assert.equal(elements.get('feedback').textContent,'Correct!');
run("lang='ar'; renderLanguage()");assert.equal(document.documentElement.dir,'rtl');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
for(const icon of manifest.icons)assert(fs.existsSync(path.join(root,icon.src)));
const events={};let cached=[];let fallback;
const cache={addAll:async items=>{cached=items;for(const item of items)assert(fs.existsSync(path.join(root,item)));},match:async key=>{fallback=key;return 'cached';}};
const sw={self:{location:{origin:'https://example.test'},addEventListener:(name,fn)=>events[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cache,keys:async()=>[]},fetch:async()=>{throw Error('offline');},URL};
vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),sw);
(async()=>{let p;events.install({waitUntil:x=>{p=x;}});await p;assert(cached.includes('./index.html'));events.fetch({request:{method:'GET',url:'https://example.test/gaza-offline/',mode:'navigate'},respondWith:x=>{p=x;}});assert.equal(await p,'cached');assert.equal(fallback,'./index.html');console.log('PASS: translations, calculations, zero-load behavior, note storage/rendering, validation, quiz feedback, manifest assets and service-worker fallback (mocked).');})().catch(e=>{console.error(e);process.exitCode=1;});
