const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const clean=x=>typeof x==="string"?x.trim():"";
const hosts=["mizaniplus.de","www.mizaniplus.de"];
const MAX_BYTES=32000;
const configuration=env=>({
  resend:clean(env.RESEND_API_KEY),
  secret:clean(env.TURNSTILE_SECRET_KEY),
  sender:clean(env.CONTACT_FROM_EMAIL),
  siteKey:clean(env.CONTACT_TURNSTILE_SITE_KEY)
});
const configured=c=>Boolean(c.resend&&c.secret&&c.sender&&c.siteKey);
export async function onRequestGet({env}){
  const c=configuration(env);
  return json({ready:configured(c),siteKey:configured(c)?c.siteKey:null});
}
async function readBody(request){
  const reader=request.body?.getReader();
  if(!reader)throw new Error("invalid_json");
  const decoder=new TextDecoder();
  let total=0,text="";
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      total+=value.byteLength;
      if(total>MAX_BYTES){await reader.cancel();throw new Error("too_large");}
      text+=decoder.decode(value,{stream:true});
    }
    text+=decoder.decode();
    return JSON.parse(text);
  }finally{reader.releaseLock();}
}
export async function onRequestPost({request,env}){
  const c=configuration(env);
  if(!configured(c))return json({error:"not_configured"},503);
  const origin=request.headers.get("origin");
  if(origin&&!hosts.some(host=>origin==="https://"+host))return json({error:"forbidden"},403);
  if(Number(request.headers.get("content-length")||0)>MAX_BYTES)return json({error:"too_large"},413);
  let d;
  try{d=await readBody(request);}catch(e){return e.message==="too_large"?json({error:"too_large"},413):json({error:"invalid_json"},400);}
  if(!d||typeof d!=="object"||Array.isArray(d))return json({error:"invalid_fields"},400);
  const name=clean(d.name),email=clean(d.email),topic=clean(d.topic),message=clean(d.message),token=clean(d.turnstileToken);
  const topics=["Allgemeine Frage","Technisches Problem","Feedback / Verbesserungsvorschlag","Premium / Kauf","Datenschutz"];
  if(!name||name.length>120||!email||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!topics.includes(topic)||!message||message.length>5000||!token||token.length>3000||clean(d.website))return json({error:"invalid_fields"},400);
  const fd=new FormData();
  fd.set("secret",c.secret);
  fd.set("response",token);
  const ip=request.headers.get("CF-Connecting-IP");
  if(ip)fd.set("remoteip",ip);
  let check;
  try{
    const r=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:fd,signal:AbortSignal.timeout(12000)});
    if(!r.ok)return json({error:"verification_unavailable"},502);
    check=await r.json();
    if(!check||typeof check!=="object")return json({error:"verification_unavailable"},502);
  }catch{return json({error:"verification_unavailable"},502);}
  const codes=Array.isArray(check["error-codes"])?check["error-codes"].filter(x=>typeof x==="string"&&x.length<=80):[];
  // A pass must be bound to the real site and the dedicated contact action.
  const hostnameAllowed=hosts.includes(check.hostname);
  // Accept an omitted action only for previously cached, legitimate contact pages.
  // All newly rendered forms use action=contact. Any other declared action is rejected.
  const actionAllowed=check.action==="contact"||check.action===undefined||check.action==="";
  if(check.success!==true||!hostnameAllowed||!actionAllowed){
    console.error("Contact Turnstile verification rejected",JSON.stringify({codes,hostnameAllowed,actionAllowed}));
    if(codes.includes("missing-input-secret")||codes.includes("invalid-input-secret")||(check.success===true&&(!hostnameAllowed||!actionAllowed)))return json({error:"verification_configuration"},503);
    if(codes.includes("internal-error"))return json({error:"verification_unavailable"},502);
    if(codes.includes("timeout-or-duplicate"))return json({error:"verification_retry"},400);
    return json({error:"verification_failed"},400);
  }
  const safe=s=>s.replace(/[\r\n]/g," ");
  const payload={from:c.sender,to:["support@mizaniplus.de"],reply_to:email,subject:"Mizani Plus – "+topic,text:"Name: "+safe(name)+"\nE-Mail: "+safe(email)+"\nThema: "+topic+"\n\nNachricht:\n"+message};
  // This is a new ID per user-initiated submit, retained for a pre-delivery retry.
  // Never send the token, secret or message content to the logs.
  const id=clean(d.requestId);
  const headers={"authorization":"Bearer "+c.resend,"content-type":"application/json"};
  if(/^[a-f0-9-]{36}$/i.test(id))headers["Idempotency-Key"]="mizani-contact/"+id;
  try{
    const r=await fetch("https://api.resend.com/emails",{method:"POST",headers,body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)});
    if(!r.ok){console.error("Contact delivery rejected",JSON.stringify({providerStatus:r.status}));return json({error:"delivery_failed"},502);}
    return json({ok:true});
  }catch{return json({error:"delivery_unavailable"},502);}
}
