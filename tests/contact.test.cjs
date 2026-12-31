const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const serverSource=fs.readFileSync(path.join(root,'functions/api/contact.js'),'utf8');
const clientSource=fs.readFileSync(path.join(root,'support-contact-20261231-6.js'),'utf8');
const html=fs.readFileSync(path.join(root,'support.html'),'utf8');
const server=import('data:text/javascript;base64,'+Buffer.from(serverSource).toString('base64'));
const env={RESEND_API_KEY:' test-resend ',TURNSTILE_SECRET_KEY:' test-secret ',CONTACT_FROM_EMAIL:' sender@example.test ',CONTACT_TURNSTILE_SITE_KEY:' test-site '};
const body={name:'Example',email:'person@example.test',topic:'Allgemeine Frage',message:'Example test, not submitted to a real service',website:'',turnstileToken:'token-1',requestId:'00000000-0000-4000-8000-000000000001'};
const okCheck={success:true,hostname:'mizaniplus.de',action:'contact'};
async function post(check,opts={}){
  const calls=[];
  const old=global.fetch;
  global.fetch=async (url,init)=>{
    calls.push({url,init});
    if(url.includes('siteverify')){
      if(opts.verifyNetwork)throw Error('offline');
      return Response.json(check,{status:opts.verifyStatus||200});
    }
    if(opts.mailNetwork)throw Error('offline');
    return Response.json({id:'simulated'},{status:opts.mailStatus||200});
  };
  try{
    const module=await server;
    const r=await module.onRequestPost({env:opts.env||env,request:new Request('https://mizaniplus.de/api/contact',{method:'POST',headers:{'origin':opts.origin||'https://mizaniplus.de','content-type':'application/json'},body:JSON.stringify(opts.body===undefined?body:opts.body)})});
    return {status:r.status,result:await r.json(),calls};
  }finally{global.fetch=old;}
}
test('GET exposes only the public key and readiness, never secrets',async()=>{
  const module=await server;
  let r=await module.onRequestGet({env});assert.deepEqual(await r.json(),{ready:true,siteKey:'test-site'});
  r=await module.onRequestGet({env:{...env,TURNSTILE_SECRET_KEY:' '}});assert.deepEqual(await r.json(),{ready:false,siteKey:null});
});
test('successful verification must precede exactly one Resend request',async()=>{
  const r=await post(okCheck);
  assert.deepEqual(r.result,{ok:true});assert.equal(r.calls.length,2);
  assert.equal(r.calls[0].init.body.get('secret'),'test-secret');
  assert.equal(r.calls[0].init.body.get('response'),'token-1');
  assert.equal(r.calls[0].init.body.has('remoteip'),false);
  assert.equal(r.calls[1].init.headers['Idempotency-Key'],'mizani-contact/'+body.requestId);
  const message=JSON.parse(r.calls[1].init.body);
  assert.deepEqual(message.to,['support@mizaniplus.de']);
  assert.equal(message.reply_to,body.email);
  assert.ok(!JSON.stringify(message).includes('token-1'));
});
for(const [name,check,error] of [
  ['expired token',{success:false,'error-codes':['timeout-or-duplicate']},'verification_retry'],
  ['invalid secret',{success:false,'error-codes':['invalid-input-secret']},'verification_configuration'],
  ['invalid token',{success:false,'error-codes':['invalid-input-response']},'verification_failed'],
  ['provider internal error',{success:false,'error-codes':['internal-error']},'verification_unavailable'],
  ['wrong hostname',{success:true,hostname:'other.example',action:'contact'},'verification_configuration'],
  ['missing hostname',{success:true,action:'contact'},'verification_configuration'],
  ['wrong action',{success:true,hostname:'mizaniplus.de',action:'login'},'verification_configuration'],
  ['nonboolean success',{success:'true',hostname:'mizaniplus.de'},'verification_failed']
])test(name+' never reaches email provider',async()=>{const r=await post(check);assert.equal(r.result.error,error);assert.equal(r.calls.length,1);});
test('temporarily supports old legitimate contact page without an action',async()=>{const r=await post({success:true,hostname:'mizaniplus.de'});assert.deepEqual(r.result,{ok:true});});
test('invalid form, honeypot, foreign origin and missing config call neither provider',async()=>{
  for(const opts of [{body:{...body,website:'spam'}},{body:{...body,turnstileToken:''}},{body:null},{body:{...body,email:'a@b@c.test'}},{origin:'https://other.example'},{env:{...env,TURNSTILE_SECRET_KEY:' '}}]){
    const r=await post(okCheck,opts);assert.ok(r.status>=400);assert.equal(r.calls.length,0);
  }
});
test('actual streamed byte limit works without content-length',async()=>{
  const r=await post(okCheck,{body:{...body,message:'x'.repeat(33000)}});assert.equal(r.status,413);assert.equal(r.calls.length,0);
});
test('verification and delivery failures produce different errors',async()=>{
  let r=await post(okCheck,{verifyNetwork:true});assert.equal(r.result.error,'verification_unavailable');assert.equal(r.calls.length,1);
  r=await post(okCheck,{mailStatus:429});assert.equal(r.result.error,'delivery_failed');assert.equal(r.calls.length,2);
  r=await post(okCheck,{mailNetwork:true});assert.equal(r.result.error,'delivery_unavailable');assert.equal(r.calls.length,2);
});
function mockClient({ready=true,scriptFails=false,results=[{ok:true}],lang='ar'}={}){
  const ids={},events={},requests=[],widgets=[],execs=[],removed=[];
  const node=id=>ids[id]||(ids[id]={id,dataset:{},style:{},value:'',disabled:false,textContent:'',addEventListener(e,fn){events[id+':'+e]=fn;},setAttribute(){},reportValidity(){return true;},reset(){this.resetCount=(this.resetCount||0)+1;}});
  for(const [id,value] of Object.entries({'contact-name':'Example','contact-email':'test@example.test','contact-topic':'Allgemeine Frage','contact-message':'example test','contact-website':''}))node(id).value=value;
  const form=node('support-form');
  const doc={getElementById:node,documentElement:{},querySelectorAll(){return [];},createElement(){return {};},head:{appendChild(s){queueMicrotask(()=>scriptFails?s.onerror():s.onload());}}};
  const turnstile={render(sel,opts){widgets.push(opts);return widgets.length;},execute(sel){execs.push(sel);},remove(id){removed.push(id);}};
  const window={turnstile,location:{href:''},crypto:{randomUUID(){return body.requestId;}}};
  const fetch=async (url,opts)=>{
    requests.push({url,opts});
    if(!opts.method)return {ok:true,json:async()=>({ready,siteKey:ready?'public-site':null})};
    const result=results.shift();
    if(result instanceof Error)throw result;
    return {ok:result?.ok===true,json:async()=>result};
  };
  vm.runInNewContext(clientSource,{window,document:doc,navigator:{language:lang},localStorage:{getItem(){return lang;},setItem(){}},fetch,AbortSignal,setTimeout:()=>123,clearTimeout(){},encodeURIComponent,Object,JSON,console});
  const tick=()=>new Promise(r=>setImmediate(r));
  const submit=()=>events['support-form:submit']({preventDefault(){}});
  return {ids,events,form,requests,widgets,execs,removed,tick,submit,window};
}
test('markup has explicit fallback and versioned script, no auto-rendered challenge',()=>{
  assert.match(html,/id="contact-fallback" type="button"/);assert.match(html,/support-contact-20261231-6\.js/);
  assert.ok(!html.includes('turnstile.render'));
});
test('load library without rendering; submit executes a fresh hidden-until-needed challenge; one callback, one send',async()=>{
  const c=mockClient();await c.tick();
  assert.equal(c.widgets.length,0);assert.equal(c.ids['contact-submit'].disabled,false);
  c.submit();c.submit();assert.equal(c.widgets.length,1);assert.equal(c.execs.length,1);
  const w=c.widgets[0];assert.equal(w.execution,'execute');assert.equal(w.appearance,'interaction-only');assert.equal(w.action,'contact');
  assert.equal(c.ids['contact-submit'].disabled,true);assert.equal(c.ids['contact-fallback'].disabled,true);
  w.callback('fresh');w.callback('duplicate');await c.tick();
  assert.equal(c.requests.length,2);assert.equal(JSON.parse(c.requests[1].opts.body).turnstileToken,'fresh');
  assert.equal(c.form.resetCount,1);assert.equal(c.ids['contact-status'].dataset.state,'success');assert.equal(c.ids['contact-submit'].disabled,false);
});
test('an expired or duplicated server token triggers one fresh challenge, stale callbacks ignored',async()=>{
  const c=mockClient({results:[{error:'verification_retry'},{ok:true}]});await c.tick();c.submit();
  const first=c.widgets[0];first.callback('old');await c.tick();assert.equal(c.widgets.length,2);
  first.callback('late-old');c.widgets[1].callback('fresh');await c.tick();
  assert.equal(c.requests.length,3);assert.equal(JSON.parse(c.requests[2].opts.body).turnstileToken,'fresh');assert.equal(c.form.resetCount,1);
});
test('repeated expired token ends after one retry and preserves form data',async()=>{
  const c=mockClient({results:[{error:'verification_retry'},{error:'verification_retry'}]});await c.tick();c.submit();
  c.widgets[0].callback('a');await c.tick();c.widgets[1].callback('b');await c.tick();
  assert.equal(c.widgets.length,2);assert.equal(c.requests.length,3);assert.equal(c.form.resetCount,undefined);
  assert.equal(c.ids['contact-message'].value,'example test');assert.equal(c.ids['contact-submit'].disabled,false);assert.equal(c.ids['contact-status'].dataset.state,'error');
});
test('configuration failure, provider timeout and challenge timeout do not auto-send or clear fields',async()=>{
  for(const result of [{error:'verification_configuration'},new Error('network')]){
    const c=mockClient({results:[result]});await c.tick();c.submit();c.widgets[0].callback('token');await c.tick();
    assert.equal(c.widgets.length,1);assert.equal(c.requests.length,2);assert.equal(c.form.resetCount,undefined);assert.equal(c.ids['contact-fallback'].disabled,false);
  }
  const c=mockClient();await c.tick();c.submit();c.widgets[0]['timeout-callback']();c.widgets[0].callback('late');await c.tick();
  assert.equal(c.requests.length,1);assert.equal(c.ids['contact-submit'].disabled,false);
});
test('unavailable service and blocked script allow only explicit email fallback; no unverified direct send',async()=>{
  for(const opts of [{ready:false},{scriptFails:true}]){
    const c=mockClient(opts);await c.tick();assert.equal(c.ids['contact-submit'].disabled,true);c.submit();assert.equal(c.widgets.length,0);
    c.events['contact-fallback:click']();assert.ok(c.window.location.href.startsWith('mailto:support@mizaniplus.de'));
    assert.equal(c.requests.length,1);assert.equal(c.ids['contact-status'].dataset.state,'mailOpened');
  }
});
