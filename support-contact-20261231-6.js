(function(){
"use strict";
const copy={
  "de": {
    "home": "← Startseite",
    "title": "Kontakt & Support",
    "lead": "Haben Sie Fragen, einen Fehlerbericht oder Feedback zum geschlossenen Test? Nennen Sie bitte App-Version, Sprache, Android-Version und Schritte zum Nachvollziehen des Problems. Nutzen Sie Beispieldaten und anonymisieren Sie Screenshots.",
    "direct": "Direkt per E-Mail",
    "address": "Support-Adresse:",
    "emailWrite": "✉ E-Mail schreiben",
    "formTitle": "Nachricht senden",
    "formLead": "Fülle das Formular aus und sende deine Nachricht direkt. Die Sicherheitsprüfung startet erst beim Senden. Alternativ kannst du dein E-Mail-Programm verwenden.",
    "name": "Name",
    "email": "Ihre E-Mail-Adresse",
    "topic": "Thema",
    "general": "Allgemeine Frage",
    "technical": "Technisches Problem",
    "feedback": "Feedback / Verbesserungsvorschlag",
    "premium": "Premium / Kauf",
    "privacyTopic": "Datenschutz",
    "message": "Ihre Nachricht",
    "warning": "Bitte senden Sie keine Passwörter, Bankdaten oder vertraulichen Finanzinformationen. Hinweise zur Datenverarbeitung finden Sie in unserer",
    "privacyLink": "Datenschutzerklärung",
    "openEmail": "✉ E-Mail öffnen",
    "send": "✉ Nachricht senden",
    "privacyNav": "Datenschutz",
    "back": "← Zurück zur Startseite",
    "active": "",
    "verify": "Bitte schließe die Sicherheitsprüfung ab, falls sie angezeigt wird.",
    "sending": "Nachricht wird gesendet …",
    "success": "Deine Nachricht wurde zum Versand angenommen.",
    "failed": "Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder nutzen Sie den E-Mail-Link oben.",
    "checking": "Sicherheitsprüfung läuft …",
    "loading": "Sicherer Versand wird vorbereitet …",
    "unavailable": "Direktversand ist derzeit nicht verfügbar. Verwende bitte die E-Mail-Option.",
    "retry": "Neue Sicherheitsprüfung läuft …",
    "fallback": "E-Mail-Programm verwenden",
    "mailOpened": "Die Nachricht wurde nicht automatisch versendet. Sende sie in deinem E-Mail-Programm."
  },
  "ar": {
    "home": "الرئيسية →",
    "title": "التواصل والدعم",
    "lead": "هل لديك سؤال أو خطأ تقني أو ملاحظات عن الاختبار المغلق؟ يرجى ذكر إصدار التطبيق واللغة وإصدار Android وخطوات تكرار المشكلة، واستخدام بيانات افتراضية وإخفاء المعلومات الشخصية في الصور.",
    "direct": "التواصل عبر البريد الإلكتروني",
    "address": "بريد الدعم:",
    "emailWrite": "✉ إرسال بريد إلكتروني",
    "formTitle": "إرسال رسالة",
    "formLead": "املأ النموذج لإرسال رسالتك مباشرة. يبدأ التحقق الأمني عند الإرسال فقط. ويمكنك أيضًا استخدام تطبيق البريد الإلكتروني.",
    "name": "الاسم",
    "email": "بريدك الإلكتروني",
    "topic": "الموضوع",
    "general": "استفسار عام",
    "technical": "مشكلة تقنية",
    "feedback": "ملاحظات أو اقتراح تحسين",
    "premium": "النسخة المميزة / الشراء",
    "privacyTopic": "الخصوصية",
    "message": "رسالتك",
    "warning": "يرجى عدم إرسال كلمات المرور أو البيانات المصرفية أو المعلومات المالية السرية. تجد تفاصيل معالجة البيانات في",
    "privacyLink": "سياسة الخصوصية",
    "openEmail": "✉ فتح البريد الإلكتروني",
    "send": "✉ إرسال الرسالة",
    "privacyNav": "الخصوصية",
    "back": "العودة إلى الرئيسية →",
    "active": "",
    "verify": "أكمل التحقق الأمني إن ظهر لك.",
    "sending": "جارٍ إرسال الرسالة…",
    "success": "تم قبول رسالتك للإرسال إلى الدعم.",
    "failed": "تعذّر إرسال الرسالة. حاول مجددًا أو استخدم رابط البريد الإلكتروني أعلاه.",
    "checking": "جارٍ التحقق الأمني…",
    "loading": "جارٍ تجهيز الإرسال الآمن…",
    "unavailable": "الإرسال المباشر غير متاح حاليًا. يرجى استخدام خيار البريد الإلكتروني.",
    "retry": "جارٍ إجراء تحقق أمني جديد…",
    "fallback": "استخدام تطبيق البريد الإلكتروني",
    "mailOpened": "لم تُرسل الرسالة تلقائيًا. أرسلها من تطبيق بريدك الإلكتروني."
  },
  "en": {
    "home": "← Home",
    "title": "Contact & support",
    "lead": "Have a question, a bug report or closed-test feedback? Please include the app version, language, Android version and steps to reproduce the issue; use example data and hide personal information in screenshots.",
    "direct": "Contact us by email",
    "address": "Support email:",
    "emailWrite": "✉ Write an email",
    "formTitle": "Send a message",
    "formLead": "Complete the form to send your message directly. The security check starts only when you submit. You can also use your email app.",
    "name": "Name",
    "email": "Your email address",
    "topic": "Subject",
    "general": "General question",
    "technical": "Technical issue",
    "feedback": "Feedback / suggestion",
    "premium": "Premium / purchase",
    "privacyTopic": "Privacy",
    "message": "Your message",
    "warning": "Please do not send passwords, banking details, or confidential financial information. Learn about data processing in our",
    "privacyLink": "privacy policy",
    "openEmail": "✉ Open email app",
    "send": "✉ Send message",
    "privacyNav": "Privacy",
    "back": "← Back to home",
    "active": "",
    "verify": "Complete the security check if prompted.",
    "sending": "Sending message…",
    "success": "Your message was accepted for delivery.",
    "failed": "Sending failed. Please try again or use the email link above.",
    "checking": "Checking security …",
    "loading": "Preparing secure sending …",
    "unavailable": "Direct sending is temporarily unavailable. Please use the email option.",
    "retry": "Performing a fresh security check …",
    "fallback": "Use email app",
    "mailOpened": "The message has not been sent automatically. Send it in your email app."
  }
};
const errorMessages={
  "de": {
    "not_configured": "Der Versanddienst ist derzeit nicht eingerichtet.",
    "forbidden": "Diese Anfrage wurde aus Sicherheitsgründen abgelehnt.",
    "too_large": "Die Nachricht ist zu groß.",
    "invalid_json": "Die Anfrage konnte nicht verarbeitet werden.",
    "invalid_fields": "Bitte prüfen Sie Ihre Eingaben und versuchen Sie es erneut.",
    "verification_unavailable": "Die Sicherheitsprüfung ist derzeit nicht erreichbar. Bitte erneut versuchen.",
    "verification_failed": "Die Sicherheitsprüfung wurde abgelehnt. Bitte erneut versuchen oder per E-Mail schreiben.",
    "delivery_failed": "Der E-Mail-Dienst hat die Nachricht abgelehnt. Bitte verwenden Sie vorerst den E-Mail-Link oben.",
    "delivery_unavailable": "Der Versandstatus konnte nicht bestätigt werden. Bitte prüfe ihn beim Support, bevor du erneut sendest.",
    "network_error": "Verbindungsfehler. Bitte prüfen Sie Ihre Internetverbindung.",
    "unexpected_response": "Der Server hat keine gültige Bestätigung gesendet.",
    "verification_configuration": "Die Sicherheitsprüfung ist derzeit nicht korrekt eingerichtet. Kontaktiere den Support bitte per E-Mail.",
    "verification_retry": "Die Sicherheitsprüfung ist abgelaufen. Bitte erneut senden."
  },
  "ar": {
    "not_configured": "خدمة الإرسال غير مهيأة حاليًا.",
    "forbidden": "تم رفض الطلب لأسباب أمنية.",
    "too_large": "حجم الرسالة كبير جدًا.",
    "invalid_json": "تعذرت معالجة الطلب.",
    "invalid_fields": "يرجى مراجعة البيانات والمحاولة مجددًا.",
    "verification_unavailable": "خدمة التحقق الأمني غير متاحة حاليًا. حاول مجددًا.",
    "verification_failed": "تم رفض التحقق الأمني. حاول مجددًا أو استخدم البريد الإلكتروني.",
    "delivery_failed": "رفضت خدمة البريد إرسال الرسالة. استخدم رابط البريد أعلاه مؤقتًا.",
    "delivery_unavailable": "تعذر تأكيد حالة الإرسال. تحقق مع الدعم قبل إعادة إرسال الرسالة.",
    "network_error": "تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت.",
    "unexpected_response": "لم يرسل الخادم تأكيدًا صالحًا.",
    "verification_configuration": "التحقق الأمني غير مهيأ بشكل صحيح حاليًا. يرجى التواصل مع الدعم عبر البريد الإلكتروني.",
    "verification_retry": "انتهت صلاحية التحقق الأمني. أعد الإرسال."
  },
  "en": {
    "not_configured": "The sending service is not configured right now.",
    "forbidden": "This request was rejected for security reasons.",
    "too_large": "The message is too large.",
    "invalid_json": "The request could not be processed.",
    "invalid_fields": "Please check the form fields and try again.",
    "verification_unavailable": "The security verification service is temporarily unavailable.",
    "verification_failed": "Security verification was rejected. Please try again or use email.",
    "delivery_failed": "The email provider rejected the message. Please use the email link above for now.",
    "delivery_unavailable": "Delivery could not be confirmed. Please check with support before sending again.",
    "network_error": "Connection failed. Please check your internet connection.",
    "unexpected_response": "The server did not return a valid confirmation.",
    "verification_configuration": "The security check is not configured correctly. Please contact support by email.",
    "verification_retry": "The security check expired. Please submit again."
  }
};
const form=document.getElementById('support-form');
const button=document.getElementById('contact-submit');
const fallback=document.getElementById('contact-fallback');
const status=document.getElementById('contact-status');
const language=document.getElementById('support-language');
const fieldIds=['contact-name','contact-email','contact-topic','contact-message','contact-website'];
let lang='de',siteKey=null,ready=false,loading=true,current=null,lastError=null;
try{lang=localStorage.getItem('mizani-site-lang')||((navigator.language||'de').toLowerCase().startsWith('ar')?'ar':(navigator.language||'de').toLowerCase().startsWith('en')?'en':'de');}catch{}
const tr=k=>copy[lang][k];
function setStatus(key){
  lastError=null;
  status.dataset.state=key;
  status.textContent=tr(key)||'';
  status.style.color=key==='success'?'#087d61':key==='unavailable'?'#b42318':'';
}
function setError(code){
  lastError=code;
  status.dataset.state='error';
  status.textContent=errorMessages[lang][code]||tr('failed');
  status.style.color='#b42318';
}
function updateButtons(){
  button.disabled=loading||!ready||!!current;
  fallback.disabled=!!current;
  form.setAttribute('aria-busy',String(!!current));
  for(const id of fieldIds)document.getElementById(id).disabled=!!current;
  language.disabled=!!current;
}
function applyLanguage(next){
  lang=copy[next]?next:'de';
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(el=>{
    const value=tr(el.dataset.t);
    if(value!==undefined)el.textContent=value;
  });
  language.value=lang;
  document.title=tr('title')+' – Mizani Plus';
  if(status.dataset.state==='error')setError(lastError);
  else if(status.dataset.state)setStatus(status.dataset.state);
  try{localStorage.setItem('mizani-site-lang',lang);}catch{}
}
function readFields(){
  return {name:document.getElementById('contact-name').value.trim(),email:document.getElementById('contact-email').value.trim(),topic:document.getElementById('contact-topic').value,message:document.getElementById('contact-message').value.trim(),website:document.getElementById('contact-website').value};
}
function openEmail(){
  const d=readFields();
  const subject='Mizani Plus – '+d.topic;
  const body='Name: '+d.name+'\nE-Mail: '+d.email+'\nThema: '+d.topic+'\n\nNachricht:\n'+d.message;
  setStatus('mailOpened');
  window.location.href='mailto:support@mizaniplus.de?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
fallback.addEventListener('click',()=>{if(!current)openEmail();});
language.addEventListener('change',e=>applyLanguage(e.target.value));
applyLanguage(lang);
setStatus('loading');
updateButtons();
async function prepare(){
  try{
    const response=await fetch('/api/contact',{cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error('configuration');
    const config=await response.json();
    if(!config.ready||typeof config.siteKey!=='string'||!config.siteKey.trim())throw Error('configuration');
    siteKey=config.siteKey;
    // Load the library now, but do not render or execute a challenge until submit.
    await new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const timer=setTimeout(()=>reject(Error('timeout')),12000);
      script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async=true;
      script.onload=()=>{clearTimeout(timer);window.turnstile?resolve():reject(Error('script'));};
      script.onerror=()=>{clearTimeout(timer);reject(Error('script'));};
      document.head.appendChild(script);
    });
    ready=true;
    setStatus('active');
  }catch{ready=false;setStatus('unavailable');}
  finally{loading=false;updateButtons();}
}
function removeWidget(attempt){
  clearTimeout(attempt.timer);
  if(attempt.widget!==null){
    try{window.turnstile.remove(attempt.widget);}catch{}
    attempt.widget=null;
  }
}
function finish(attempt,code){
  if(current!==attempt)return;
  // Invalidate pending callbacks before removing the widget.
  current=null;
  removeWidget(attempt);
  if(code)setError(code);
  else{form.reset();setStatus('success');}
  updateButtons();
}
function beginChallenge(attempt,retry=false){
  if(current!==attempt)return;
  // Per-challenge generation rejects stale callbacks even on the one permitted retry.
  const generation=++attempt.generation;
  removeWidget(attempt);
  attempt.phase='checking';
  setStatus(retry?'retry':'checking');
  const valid=()=>current===attempt&&attempt.generation===generation&&attempt.phase==='checking';
  const fail=()=>{if(valid())finish(attempt,'verification_failed');};
  try{
    attempt.widget=window.turnstile.render('#contact-turnstile',{
      sitekey:siteKey,theme:'auto',language:lang,size:window.innerWidth<480?'compact':'flexible',
      action:'contact',execution:'execute',appearance:'interaction-only',
      retry:'never','refresh-expired':'never','refresh-timeout':'never',
      callback:token=>{if(valid()&&typeof token==='string'&&token.trim())void send(attempt,token);},
      'expired-callback':fail,'timeout-callback':fail,
      'error-callback':()=>{fail();return true;},
      'before-interactive-callback':()=>{if(valid())setStatus('verify');}
    });
    attempt.timer=setTimeout(fail,120000);
    window.turnstile.execute('#contact-turnstile');
  }catch{finish(attempt,'verification_unavailable');}
}
async function send(attempt,token){
  if(current!==attempt||attempt.phase!=='checking')return;
  attempt.phase='sending';
  clearTimeout(attempt.timer);
  setStatus('sending');
  try{
    const response=await fetch('/api/contact',{
      method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({...attempt.fields,turnstileToken:token,requestId:attempt.id}),
      signal:AbortSignal.timeout(35000)
    });
    const result=await response.json();
    if(current!==attempt)return;
    if(response.ok&&result.ok===true){finish(attempt,null);return;}
    // Only retry a token rejected before email delivery. Never automatically repeat a send.
    if(result.error==='verification_retry'&&attempt.retries===0){
      attempt.retries++;
      beginChallenge(attempt,true);
      return;
    }
    finish(attempt,Object.hasOwn(errorMessages.en,result.error)?result.error:'unexpected_response');
  }catch{finish(attempt,'delivery_unavailable');}
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  if(loading||!ready||current||!form.reportValidity())return;
  const fields=readFields();
  const attempt={fields,id:window.crypto?.randomUUID?.()||'',widget:null,timer:null,generation:0,retries:0,phase:'starting'};
  current=attempt;updateButtons();
  beginChallenge(attempt);
});
void prepare();
})();
