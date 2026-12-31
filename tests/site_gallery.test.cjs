const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const privacy = fs.readFileSync(path.join(root, 'privacy.html'), 'utf8');
const legal = fs.readFileSync(path.join(root, 'legal.html'), 'utf8');
const keys = [...html.matchAll(/<img data-screenshot="([^"]+)" src="([^"]+)"/g)].map(m=>m[1]);
const locales = ['de','en','ar'];
const version = '20261231-3';
const primary = ['dashboard','overview','customize','calendar','charts'];
const extra = ['cash_forecast','financial_health','accounts','budgets','transactions','financial_tools','appearance'];
const expected = ['dashboard',...primary,...extra];
const extension=key=>key==='cash_forecast'?'webp':'jpg';
const url=(lang,key)=>'assets/screenshots/'+lang+'/'+key+'.'+extension(key)+'?v='+version;
test('hero and selected primary five, with seven unique optional screenshots in distinct order', ()=>{
  assert.deepEqual(keys,expected);
  assert.match(html,/class="phone hero-phone"><img data-screenshot="dashboard" src="assets\/screenshots\/de\/dashboard\.jpg\?v=20261231-3"/);
  const gallery=id=>html.match(new RegExp('id="'+id+'" data-gallery-track>([\\s\\S]*?)</div><div class="gallery-nav"'))[1];
  const readKeys=id=>[...gallery(id).matchAll(/data-screenshot="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(readKeys('primary-gallery'),primary);
  assert.deepEqual(readKeys('extra-gallery'),extra);
  assert.equal(new Set([...primary,...extra]).size,12);
  assert.equal((html.match(/<figcaption data-i="shot_/g)||[]).length,12);
  assert.match(html,/<details class="gallery-more" id="more-screens"><summary>/);
  assert.match(html,/data-i="galleryMore">Mehr/);
  assert.match(html,/data-i="galleryLess">Weniger/);
});
function mockPage(initial){
  const images=keys.map(key=>({dataset:{screenshot:key},src:url('de',key),getAttribute(name){return this[name];}}));
  const captions=[...keys.slice(1).map(key=>({dataset:{i:'shot_'+key},innerHTML:''})),...['galleryMore','galleryLess','galleryPrev','galleryNext'].map(i=>({dataset:{i},innerHTML:''}))];
  const select={value:'de',addEventListener(){}};
  const page={documentElement:{},querySelectorAll(sel){return sel==='img[data-screenshot]'?images:sel==='[data-i]'?captions:[];},getElementById(id){return id==='language'?select:{textContent:''};}};
  const ctx=vm.createContext({document:page,navigator:{language:initial},localStorage:{getItem(){return null;},setItem(){}}});
  vm.runInContext(script,ctx);
  return {images,captions,page,ctx};
}
for(const lang of locales)test('locale '+lang+' resolves twelve distinct images, correct formats and translated controls', ()=>{
  const {images,captions,page,ctx}=mockPage(lang);
  assert.equal(page.documentElement.lang,lang);
  assert.equal(page.documentElement.dir,lang==='ar'?'rtl':'ltr');
  for(const image of images){
    assert.equal(image.src,url(lang,image.dataset.screenshot));
    assert.ok(fs.statSync(path.join(root,image.src.split('?')[0])).size>20000);
    assert.ok(image.alt.startsWith('Mizani Plus – '));
  }
  assert.equal(new Set(images.slice(1).map(i=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,i.src.split('?')[0]))).digest('hex'))).size,12);
  assert.ok(captions.every(c=>c.innerHTML.length>0));
  const label=captions.find(c=>c.dataset.i==='galleryMore').innerHTML;
  assert.equal(label,{de:'Mehr',en:'More',ar:'المزيد'}[lang]);
  vm.runInContext("setLanguage('en'); setLanguage('ar'); setLanguage('de');",ctx);
  assert.ok(images.every(img=>img.src.startsWith('assets/screenshots/de/')));
});
test('fallback uses the same revision and original format (including WebP) without an error loop', ()=>{
  const {images}=mockPage('ar');
  for(const key of ['financial_tools','cash_forecast']){const img=images.find(x=>x.dataset.screenshot===key);img.onerror();assert.equal(img.src,url('de',key));assert.equal(img.onerror,null);}
});
test('initial URLs and uniquely named script and stylesheet use the release revision', ()=>{
  const urls=[...html.matchAll(/<img data-screenshot="[^"]+" src="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(urls.length,13);
  assert.ok(urls.every(u=>u.endsWith('?v='+version)));
  assert.ok(html.includes('src="script-'+version+'.js"'));
  assert.ok(html.includes('href="styles.css?v='+version+'"'));
  assert.equal(fs.readFileSync(path.join(root,'script-'+version+'.js'),'utf8'),script);
  assert.ok(script.includes('const screenshotVersion = "'+version+'"'));
});
test('mobile track uses one full-width card, mandatory snap, and mobile navigation', ()=>{
  assert.match(styles,/@media \(max-width:767px\)\{[\s\S]*?\.screen-grid\{[^}]*scroll-snap-type:x mandatory/);
  assert.match(styles,/\.screen-grid figure\{flex:0 0 100%;width:100%;[^}]*scroll-snap-stop:always/);
  assert.match(styles,/\.gallery-nav\{display:flex;align-items:center/);
  assert.match(styles,/\.gallery-more\[open\] \.gallery-less-label\{display:inline\}/);
});
for(const rtl of [false,true])test('next and previous move exactly one slide and update controls in '+(rtl?'RTL':'LTR'),()=>{
  const {ctx}=mockPage(rtl?'ar':'en');
  const callbacks={};
  const prev={addEventListener(_,fn){callbacks.prev=fn;}},next={addEventListener(_,fn){callbacks.next=fn;}},progress={textContent:''};
  const nav={querySelector(q){return q==='[data-gallery-prev]'?prev:q==='[data-gallery-next]'?next:progress;}};
  const track={clientWidth:320,scrollLeft:0,nextElementSibling:nav,getBoundingClientRect(){return {left:0,width:320};},querySelectorAll(){return slides;},addEventListener(_,fn){callbacks.scroll=fn;},closest(){return null;},scrollTo(o){this.scrollLeft=o.left;callbacks.scroll();}};
  const slides=Array.from({length:5},(_,i)=>({getBoundingClientRect(){return {left:(rtl?-1:1)*i*320-track.scrollLeft,width:320};}}));
  ctx.track=track;ctx.window={matchMedia(){return {matches:true};},addEventListener(){}};
  vm.runInContext('setupGallery(track)',ctx);
  assert.equal(progress.textContent,'1 / 5');assert.equal(prev.disabled,true);
  callbacks.next();assert.equal(track.scrollLeft,rtl?-320:320);assert.equal(progress.textContent,'2 / 5');
  callbacks.next();callbacks.next();callbacks.next();assert.equal(progress.textContent,'5 / 5');assert.equal(next.disabled,true);
  callbacks.prev();assert.equal(progress.textContent,'4 / 5');assert.equal(next.disabled,false);
});
test('public copy discloses free-tier offline limit, testing and unverified purchase status', ()=>{
  assert.match(html,/24-stündigen Offline-Frist/);
  assert.match(script,/24-hour offline grace period/);
  assert.match(script,/مهلة 24 ساعة/);
  assert.match(privacy,/www\.google\.com\/generate_204/);
  assert.match(privacy,/api\.frankfurter\.dev/);
  assert.match(privacy,/AES-256-GCM/);
  assert.match(privacy,/User Messaging Platform/);
  assert.match(privacy,/Kaufprüfung ist derzeit nicht verbunden/);
  assert.match(privacy,/id="closed-testing"/);
  assert.match(privacy,/Schaltflächen zu Facebook, TikTok und YouTube sind im aktuellen V1\.0-Quellstand ausgeblendet/);
  assert.match(legal,/geschlossenen Test vorbereitet/);
});
