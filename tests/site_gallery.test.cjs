const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const privacy = fs.readFileSync(path.join(root, 'privacy.html'), 'utf8');
const legal = fs.readFileSync(path.join(root, 'legal.html'), 'utf8');
const keys = [...html.matchAll(/<img data-screenshot="([^"]+)" src="([^"]+)"/g)].map(m=>m[1]);
const locales = ['de','en','ar'];
const version = '20261231-2';
const expected = ['dashboard','dashboard','overview','customize','accounts','budgets','transactions','calendar','charts','financial_tools','appearance'];
test('hero and ten gallery cards preserve order and semantic keys', ()=>{
  assert.deepEqual(keys,expected);
  assert.match(html,/class="phone hero-phone"><img data-screenshot="dashboard" src="assets\/screenshots\/de\/dashboard\.jpg\?v=20261231-2"/);
  assert.equal((html.match(/<figcaption data-i="shot_/g)||[]).length,10);
});
function mockPage(initial){
  const images=keys.map(key=>({
    dataset:{screenshot:key},src:'assets/screenshots/de/'+key+'.jpg',
    getAttribute(name){return this[name];}
  }));
  const captions=keys.slice(1).map(key=>({dataset:{i:'shot_'+key},innerHTML:''}));
  const select={value:'de',addEventListener(){}};
  const page={documentElement:{},querySelectorAll(sel){return sel==='img[data-screenshot]'?images:captions;},
    getElementById(id){return id==='language'?select:{textContent:''};}};
  const ctx=vm.createContext({document:page,navigator:{language:initial},localStorage:{getItem(){return null;},setItem(){}}});
  vm.runInContext(script,ctx);
  return {images,captions,page,ctx};
}
for(const lang of locales)test('locale '+lang+' resolves correct complete gallery and captions', ()=>{
  const {images,captions,page,ctx}=mockPage(lang);
  assert.equal(page.documentElement.lang,lang);
  assert.equal(page.documentElement.dir,lang==='ar'?'rtl':'ltr');
  for(const image of images){
    assert.equal(image.src,'assets/screenshots/'+lang+'/'+image.dataset.screenshot+'.jpg?v='+version);
    assert.ok(fs.statSync(path.join(root,image.src.split('?')[0])).size>100000);
    assert.ok(image.alt.startsWith('Mizani Plus – '));
  }
  assert.ok(captions.every(c=>c.innerHTML.length>0));
  vm.runInContext("setLanguage('en'); setLanguage('ar'); setLanguage('de');",ctx);
  assert.ok(images.every(img=>img.src.startsWith('assets/screenshots/de/')));
});
test('failed localized image falls back to German without an error loop', ()=>{
  const {images}=mockPage('ar');const img=images.find(x=>x.dataset.screenshot==='financial_tools');
  img.onerror();assert.equal(img.src,'assets/screenshots/de/financial_tools.jpg?v='+version);assert.equal(img.onerror,null);
});
test('initial image and script URLs use the same release revision', ()=>{
  const urls=[...html.matchAll(/<img data-screenshot="[^"]+" src="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(urls.length,11);
  assert.ok(urls.every(url=>url.endsWith('?v='+version)));
  assert.ok(html.includes('src="script-'+version+'.js"'));
  assert.equal(fs.readFileSync(path.join(root,'script-'+version+'.js'),'utf8'),script);
  assert.ok(script.includes('const screenshotVersion = "'+version+'"'));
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

