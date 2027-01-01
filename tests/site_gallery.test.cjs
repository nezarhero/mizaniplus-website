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
const version = '20261231-7';
const featureRevision = '20270101-features';
const primary = ['dashboard','overview','customize','calendar','financial_health'];
const extra = ['cash_forecast','charts','accounts','budgets','transactions','financial_tools','appearance'];
const expected = ['dashboard',...primary,...extra];
const extension=key=>key==='cash_forecast'?'webp':'jpg';
const url=(lang,key)=>'assets/screenshots/'+lang+'/'+key+'.'+extension(key)+'?v='+version;
test('hero and selected primary five, with seven unique optional screenshots in distinct order', ()=>{
  assert.deepEqual(keys,expected);
  assert.match(html,/class="phone hero-phone"><img data-screenshot="dashboard" src="assets\/screenshots\/de\/dashboard\.jpg\?v=20261231-7"/);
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
  assert.ok(html.includes('src="script-'+featureRevision+'.js"'));
  assert.ok(html.includes('href="styles.css?v='+featureRevision+'"'));
  assert.equal(fs.readFileSync(path.join(root,'script-'+featureRevision+'.js'),'utf8'),script);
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

test('home has the approved slogan, nine feature cards, ten FAQs, canonical metadata and sitemap discovery',()=>{
  assert.equal((html.match(/<article class="feature">/g)||[]).length,9);
  assert.equal((html.match(/<summary data-i="q\d+">/g)||[]).length,10);
  assert.match(html,/<h1 data-i="heroTitle">Sei der Finanzmanager<br><em>deines Lebens\.<\/em>/);
  assert.match(html,/<link rel="canonical" href="https:\/\/mizaniplus\.de\/"\s*>/);
  assert.match(html,/<meta property="og:title"/);
  assert.match(fs.readFileSync(path.join(root,'robots.txt'),'utf8'),/Sitemap: https:\/\/mizaniplus\.de\/sitemap\.xml/);
});
for(const lang of locales)test('updated content is complete, localized and accurately distinguishes Premium and the 30-day ad period in '+lang,()=>{
  const {ctx}=mockPage(lang);
  const t=vm.runInContext('translations['+JSON.stringify(lang)+']',ctx);
  for(let i=1;i<=10;i++){assert.ok(t['q'+i].length>5);assert.ok(t['a'+i].length>30);}
  for(let i=1;i<=9;i++){assert.ok(t['f'+i+'t']);assert.ok(t['f'+i+'d']);}
  assert.equal(new Set(Array.from({length:10},(_,i)=>t['q'+(i+1)])).size,10);
  assert.equal(t.footerTag,{de:'Sei der Finanzmanager deines Lebens.',en:'Be the CFO of your life.',ar:'كن المدير المالي لحياتك'}[lang]);
  assert.match(t.a2,/CSV/);assert.match(t.a2,/Premium/);assert.match(t.a3,/30/);assert.match(t.a3,/Premium/);
  assert.ok(t.a5.includes('privacy.html'));assert.ok(t.a10.includes('support.html'));
  assert.ok(t.seoTitle.includes('Mizani Plus'));assert.ok(t.seoDescription.length<200);
  assert.match(t.a3,{de:/keine Premium-Funktionen frei/,en:/do not unlock Premium features/,ar:/لا تفتح مزايا Premium/}[lang]);
  assert.match(t.a6,/MZB/);assert.match(t.a4,/24/);
});

test('FAQ has exactly five primary and five optional questions in the selected order, collapsed by default',()=>{
  const primary=html.match(/<div id="primary-faq">([\s\S]*?)<\/div><details id="more-faq" class="faq-more">/);
  const extra=html.match(/<div id="extra-faq">([\s\S]*?)<\/div><\/details><\/section>/);
  assert.ok(primary);assert.ok(extra);
  const keys=s=>Array.from(s.matchAll(/data-i="q(\d+)"/g),m=>Number(m[1]));
  assert.deepEqual(keys(primary[1]),[1,2,4,5,10]);
  assert.deepEqual(keys(extra[1]),[3,6,7,8,9]);
  assert.equal(new Set([...keys(primary[1]),...keys(extra[1])]).size,10);
  assert.match(html,/<details id="more-faq" class="faq-more"><summary>/);
  assert.match(styles,/\.faq \.faq-more\[open\] \.faq-more-label\{display:none\}/);
  assert.match(styles,/\.faq \.faq-more\[open\] \.faq-less-label\{display:inline\}/);
});
test('Arabic headline has three meaningful lines and German/English are unchanged',()=>{
  const {ctx}=mockPage('ar');
  const t=vm.runInContext('translations',ctx);
  assert.equal(t.ar.heroTitle,'<span class="ar-hero-intro">كن</span> <span class="ar-hero-main">المدير المالي</span> <em class="ar-hero-accent">لحياتك</em>');
  assert.equal(t.de.heroTitle,'Sei der Finanzmanager<br><em>deines Lebens.</em>');
  assert.equal(t.en.heroTitle,'Be the CFO<br><em>of your life.</em>');
  for(const lang of locales){assert.ok(t[lang].faqMore);assert.ok(t[lang].faqLess);}
  assert.match(styles,/\[lang="ar"\] \.hero h1 \.ar-hero-intro[^}]*display:block/);
  assert.match(styles,/max-width:767px\)\{\[lang="ar"\] \.hero h1\{text-align:center/);
});

test('feature cards use nine distinct accessible icons, health first, and localized Premium disclosure',()=>{
  const section=html.match(/<section id="features"[\s\S]*?<\/section>/)[0];
  const cards=[...section.matchAll(/<article class="feature">([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length,9);
  assert.match(cards[0][1],/data-i="f7t"/);
  const icons=cards.map(c=>c[1].match(/<svg [\s\S]+?<\/svg>/)[0]);
  assert.equal(new Set(icons).size,9);
  assert.ok(cards.every(c=>c[1].includes('aria-hidden="true"')&&c[1].includes('focusable="false"')));
  const keys=[...section.matchAll(/data-i="([^"]+)">([^<]+)</g)];
  for(const lang of locales){
    const {ctx}=mockPage(lang);
    const t=vm.runInContext('translations['+JSON.stringify(lang)+']',ctx);
    assert.ok(keys.every(k=>typeof t[k[1]]==='string'&&t[k[1]].length>0));
    if(lang==='de')assert.ok(keys.every(k=>t[k[1]]===k[2].replaceAll('&amp;','&')));
    assert.match(t.featuresPremiumNote,/Premium/);
    assert.match(t.f6d,/CSV/);
    assert.match(t.f6d,/PDF/);
    assert.match(t.f7d,/Premium/);
    assert.match(t.f8d,/Premium/);
    assert.match(t.featuresPremiumNote,{de:/noch nicht freigeschaltet/,en:/not yet enabled/,ar:/لم تُفعّل بعد/}[lang]);
  }
});
