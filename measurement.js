// Only public pages in the sitemap load this file. Never collect form values or outbound URLs.
(() => {
  const id='G-2N5182X1SG', key='clinic-analytics-v1';
  const canonical=document.querySelector('link[rel="canonical"]')?.href;
  if (!canonical || location.hostname!=='www.thecardboardclinic.com' || location.origin+location.pathname!==canonical) return;
  const privateView=()=>/^#(?:admin|portal|privacy|terms|access_token|recovery|reset)/i.test(location.hash) ||
    /(?:token|code|password|email|error_description)=/i.test(location.search+location.hash) ||
    !!document.querySelector('#portalView:not([hidden]),#adminView:not([hidden])');
  if(privateView()) return;
  let choice;
  try{choice=localStorage.getItem(key)||sessionStorage.getItem(key)}catch{}
  const settings=document.createElement('button'), panel=document.createElement('section');
  settings.type='button';
  settings.textContent='Analytics preferences';
  settings.style.cssText='display:block;margin:12px auto 28px;background:#f8f6f0;color:#164d49;border:0;border-radius:8px;text-decoration:underline;padding:9px;cursor:pointer;font:14px system-ui';
  panel.setAttribute('aria-label','Optional analytics');
  panel.style.cssText='position:fixed;bottom:14px;left:14px;width:min(390px,calc(100vw - 28px));box-sizing:border-box;padding:18px;background:white;color:#143f3c;box-shadow:0 4px 24px #103f3c33;border:1px solid #b9d2c8;border-radius:16px;font:15px/1.45 system-ui;z-index:10000;max-height:70vh;overflow:auto';
  panel.innerHTML='<strong>Allow optional analytics?</strong><div style="margin:8px 0 14px">With your consent, Google Analytics uses cookies to measure public page visits, referrals, accepted enquiries, tool use, download requests and WhatsApp clicks. We exclude photos, notes, card values and messages. Change your choice at the bottom of the page. <a style="color:#175c59;text-decoration:underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses data</a></div>';
  let loaded=false;
  const send=(...args)=>{if(choice==='yes' && !privateView())gtag(...args)};
  function gtag(){window.dataLayer.push(arguments)}
  function enable(){
    if(loaded||privateView())return;
    loaded=true;
    window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    let ref='';
    try{ref=new URL(document.referrer).origin}catch{}
    gtag('config',id,{page_location:canonical,page_referrer:ref,page_title:document.title,allow_google_signals:false,allow_ad_personalization_signals:false});
    const tag=document.createElement('script');
    tag.async=true;
    tag.referrerPolicy='no-referrer';
    tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(tag);
  }
  function sync(){
    const blocked=privateView();
    window['ga-disable-'+id]=blocked||choice!=='yes';
    settings.hidden=blocked;
    settings.style.display=blocked?'none':'block';
    panel.hidden=blocked||!!choice;
    if(!blocked&&choice==='yes')enable();
    if(!blocked && choice)window.btClinicReferralChoice?.(choice==='yes');
  }
  for(const [label,value] of [['Allow analytics','yes'],['Decline','no'],['Allow this tab only','tab']]){
    const button=document.createElement('button');
    button.type='button';
    button.style.cssText='padding:10px 13px;margin:3px 8px 0 0;background:#175c59;color:white;border:0;border-radius:8px;font:600 14px system-ui;cursor:pointer';
    button.textContent=label;
    button.onclick=()=>{
      choice=value==='tab'?'yes':value;
      try{
        if(value==='tab'){
          localStorage.removeItem(key);
          sessionStorage.setItem(key,'yes');
        } else {
          localStorage.setItem(key,value);
          sessionStorage.removeItem(key);
        }
      }catch{}
      sync();
      if(value==='no'){
        for(const cookie of document.cookie.split(';')){
          const name=cookie.trim().split('=')[0];
          if(name==='_ga'||name==='_ga_'+id.slice(2)){
            for(const domain of ['', '; Domain=thecardboardclinic.com','; Domain=www.thecardboardclinic.com'])
              document.cookie=name+'=; Max-Age=0; Path=/'+domain;
          }
        }
      }
    };
    if(value!=='tab'||!choice)panel.append(button);
  }
  settings.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus()};
  document.body.append(settings,panel);
  window.addEventListener('storage',e=>{if(e.key===key){choice=e.newValue;sync()}});
  window.addEventListener('hashchange',sync);
  window.addEventListener('pageshow',sync);
// BenjaminToh.com referrals only. No personal fields, identifiers or link text in events.
;(() => {
  'use strict';
  const domain = 'thecardboardclinic.com', brand = 'clinic';
  if (location.origin !== 'https://www.' + domain || window.btPartnerEvent) return;
  const excluded = () => /^\/(admin|manage|id|my|portal|api|index-monitor|m2d-progress-tracker)([./]|$)/i.test(location.pathname) ||
    (location.pathname === '/book.html' && !!location.hash) ||
    /(?:token|code|password|email|error_description)=/i.test(location.search + location.hash) ||
    privateView();
  if (excluded()) return;
  const key = 'bt.partner.v1', duration = 1800000;
  const incoming = new URL(location.origin + location.pathname + location.search).searchParams;
  const tagged = incoming.get('utm_source') === 'benjamintoh.com' &&
    incoming.get('utm_medium') === 'referral' && incoming.get('utm_campaign') === 'benjamin_outbound';
  let from = '';
  try { from = new URL(document.referrer).hostname; } catch {}
  const arrival = tagged || from === 'www.benjamintoh.com' || from === 'benjamintoh.com';
  const save = v => { try { if (v) sessionStorage.setItem(key, JSON.stringify(v)); else sessionStorage.removeItem(key); } catch {} };
  let state;
  try { state = JSON.parse(sessionStorage.getItem(key)); } catch {}
  const valid = () => state && state.until > Date.now() && state.until <= Date.now()+duration;
  if (!valid() || (!arrival && ((from && from !== location.hostname) || incoming.has('utm_source')))) {
    state = null;
    save(null);
  }
  if (!state && !arrival) return;
  let active = false;
  const event = kind => {
    try {
      if (!active || !valid() || excluded() || !['visit','lead','whatsapp'].includes(kind)) return;
      const name = 'bt_' + brand + '_' + kind;
      send('event', name, {transport_type:'beacon'});
    } catch {} // Analytics failures cannot block the form.
  };
  window.btPartnerEvent = event;
  window.btClinicReferralChoice = yes => {
    active = yes;
    if (!yes) { state=null; save(null); return; }
    if (!valid()) { state={until:Date.now()+duration}; save(state); event('visit'); }
  };
})();

  sync();
  const used=new Set();
  function once(name){
    if(!used.has(name)){used.add(name);send('event',name)}
  }
  document.addEventListener('change',e=>{
    if(!e.isTrusted||choice!=='yes'||privateView())return;
    const t=e.target;
    if(t.closest('#meter'))once('centering_used');
    if(t.closest('#sheet')&&t.type==='checkbox'&&t.checked)once('grading_checklist_used');
    if(t.closest('#record')&&t.tagName==='SELECT'&&[...document.querySelectorAll('#record select')].every(f=>f.value!==''))once('condition_completed');
    if(t.closest('#grade-cost')&&t.form?.checkValidity())once('grading_cost_used');
    if(t.id==='library-filter')once('damage_library_used');
    const name=e.target.closest('#assessment')?'assessment_used':e.target.closest('#value-tool')||e.target.matches('#gpValue,.gp-check,#calcValue,#calcTreatments input')?'calculator_used':'';
    if(name)once(name);
  });
  document.addEventListener('click',e=>{
    if(!e.isTrusted||privateView())return;
    if(choice!=='yes')return;
    const action=new Map([['download','condition_download'],['printReport','condition_print'],['print','checklist_print'],['save','centering_download']]).get(e.target.id);
    if(action)send('event',action);
    if(e.target.matches?.('#meter canvas, #rotate, #save'))once('centering_used');
    if(e.target.matches?.('.sign .pair img'))once('damage_library_used');
    const link=e.target.closest('a[href]');
    if(!link||link.origin!=='https://wa.me'||link.pathname!=='/6598221113')return;
    const placement=link.closest('#assessment')?'assessment':link.closest('#value-tool')?'value_calculator':link.closest('#pricing')?'pricing':link.classList.contains('wa-float')?'floating':'page';
    window.btPartnerEvent?.('whatsapp');
    send('event','whatsapp_click',{placement,transport_type:'beacon'});
  },true);
})();
