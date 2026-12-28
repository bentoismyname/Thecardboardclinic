
/* CARDBOARD CLINIC — PRICING + CASE MANAGEMENT
 * LIVE MODE: add the public Supabase URL and anon key at the top of this HTML,
 * run the accompanying setup SQL, then provision staff/customer Auth accounts.
 * DEMO MODE: all sample data is browser-local and is not secure or shared.
 */
(()=>{'use strict';
const cfg=window.CARDBOARD_CLINIC_CONFIG||{};
const LIVE=!!(cfg.supabaseUrl&&cfg.supabaseAnonKey&&window.supabase);
// Read any sign-in result from an email link before the Supabase client tidies the address bar.
const AUTH_BACK=(()=>{if(typeof location==='undefined'||typeof URLSearchParams==='undefined')return {err:'',code:'',type:'',ok:false};const h=new URLSearchParams(location.hash.replace(/^#(portal)?[#&]?/,'')),s=new URLSearchParams(location.search);const err=h.get('error_description')||s.get('error_description');return {err:err?err.replace(/\+/g,' '):'',code:h.get('error_code')||s.get('error_code')||'',type:h.get('type')||s.get('type')||'',ok:h.has('access_token')||s.has('code')}})();
const db=LIVE?window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey,{auth:{detectSessionInUrl:true,persistSession:true}}):null;
const USD='SGD';
const STAGES=['Registered','Intake & Photography','Initial Inspection','Diagnosis & Treatment Plan','Awaiting Client Signature','Form Verified','Payment Received','Treatment Scheduled','Treatment In Progress','Quality Control','Final Documentation','Ready for Return'];
const PRICE_DEFAULT=[
{code:'assessment',label:'Preliminary Photo Assessment',detail:'Initial visual opinion from supplied photos',base:0,category:'care',sort_order:1},
{code:'report',label:'Physical Condition Report',detail:'Written inspection and treatment recommendations',base:15,category:'care',sort_order:2},
{code:'surface',label:'Surface Cleaning',detail:'Dust and accessible surface contamination',base:25,category:'care',sort_order:3},
{code:'residue',label:'Residue / Adhesive Removal',detail:'Case-dependent accessible adhesive residue',base:35,category:'care',sort_order:4},
{code:'edge',label:'Edge / Corner Lift Reduction',detail:'Lifted layers; not whitening or lost print',base:40,category:'restore',sort_order:5},
{code:'warp',label:'Warping / Curling Treatment',detail:'Case-by-case shape and curl assessment',base:45,category:'restore',sort_order:6},
{code:'dent',label:'Dent / Indent Reduction',detail:'Pressure marks and small dings',base:50,category:'restore',sort_order:7},
{code:'crease',label:'Minor Crease Reduction',detail:'Visible fold or crease; outcomes vary',base:70,category:'restore',sort_order:8},
{code:'complex',label:'Complex Crease / Layer Separation',detail:'Specialist treatment; custom above baseline',base:100,category:'restore',sort_order:9},
{code:'slab',label:'Graded Slab Extraction',detail:'Removal only with owner consent and accepted risk',base:20,category:'care',sort_order:10}
];
const TIER_DEFAULT=[{id:1,min_value:0,max_value:199.99,multiplier:1,label:'Below S$200'},{id:2,min_value:200,max_value:999.99,multiplier:1.2,label:'S$200–S$999'},{id:3,min_value:1000,max_value:4999.99,multiplier:1.5,label:'S$1,000–S$4,999'},{id:4,min_value:5000,max_value:null,multiplier:null,label:'S$5,000+'}];
const SETTINGS_DEFAULT={capacity:25,weekly_rate:5,historical_completed:53};
const DEMO_CASES=[];
const DEMO_UPDATES=[];
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Number(n).toLocaleString('en-SG',{style:'currency',currency:'SGD',maximumFractionDigits:2});
const date=s=>s?new Date(s).toLocaleDateString('en-SG',{year:'numeric',month:'short',day:'numeric'}):'—';
const uid=()=>crypto?.randomUUID?.()||('demo-'+Date.now().toString(16));
const loadLocal=(key,def)=>{try{const x=JSON.parse(localStorage.getItem('cc_'+key));return x??def}catch{return def}};
const saveLocal=(key,x)=>{try{localStorage.setItem('cc_'+key,JSON.stringify(x))}catch(e){console.warn('Demo local storage unavailable',e)}};
let prices=loadLocal('prices',PRICE_DEFAULT).sort((a,b)=>a.sort_order-b.sort_order);
let tiers=loadLocal('tiers',TIER_DEFAULT);let settings=loadLocal('settings',SETTINGS_DEFAULT);
try{if(localStorage.getItem('cc_demo_wiped')!=='1'){Object.keys(localStorage).filter(k=>k.startsWith('cc_')&&k!=='cc_intro_played').forEach(k=>localStorage.removeItem(k));localStorage.setItem('cc_demo_wiped','1')}}catch(e){}
let cases=loadLocal('cases',DEMO_CASES),updates=loadLocal('updates',DEMO_UPDATES),decisions=loadLocal('decisions',[]),photos=loadLocal('photos',[]),reviews=loadLocal('reviews',[]);
let consents=loadLocal('consents',[]);let portfolio=loadLocal('portfolio',[]),historicalCount=loadLocal('historicalCount',53),publicClosedCount=0;let user=null,isStaff=false,demoActor=null,activeCaseId=null,adminTab='overview';let connectionError='';

function persist(){if(LIVE)return;[['prices',prices],['tiers',tiers],['settings',settings],['cases',cases],['updates',updates],['decisions',decisions],['photos',photos],['reviews',reviews],['portfolio',portfolio],['consents',consents],['historicalCount',historicalCount]].forEach(([k,v])=>saveLocal(k,v))}
function treatment(code){return prices.find(x=>x.code===code)||{label:code,base:0,category:'care'}}
function valueTier(n){return tiers.find(x=>n>=Number(x.min_value)&& (x.max_value==null||n<=Number(x.max_value)))||tiers[tiers.length-1]}
function priceFor(code,value){const t=treatment(code),band=valueTier(Number(value)||0);if(t.category==='restore'&&band.multiplier==null)return null;return Math.round((Number(t.base)||0)*(t.category==='restore'?Number(band.multiplier):1)*100)/100}
function estimateTreatments(codes,value){const vals=codes.map(code=>priceFor(code,value));return vals.includes(null)?null:Math.round(vals.reduce((a,b)=>a+b,0)*100)/100}
function setMessage(el,msg,error=false){const n=typeof el==='string'?$(el):el;if(!n)return;n.innerHTML=msg?`<div class="form-message ${error?'error':''}" role="status">${esc(msg)}</div>`:''}
const gpPicked=new Set();let gpValue=350,gpPriority=false;
function repairCostExample(rows){
  if(!['surface','dent'].every(code=>rows.some(r=>r.code===code&&r.active!==false)))return '';
  const amounts=[priceFor('surface',350),priceFor('dent',350)];
  if(!amounts.every(n=>Number.isFinite(n)&&n>0))return '';
  const [clean,dent]=amounts.map(n=>'S$'+n.toLocaleString('en-SG',{maximumFractionDigits:2}));
  return `For a card worth S$350, surface cleaning starts at ${clean} and dent reduction starts at ${dent}. `;
}
function renderGlassPricing(rows){const grid=document.getElementById('gpGrid');if(!grid)return;
const example=document.getElementById('repairCostExample');
if(example)example.textContent=repairCostExample(rows);
const fmt=n=>money(n).replace('.00','');
grid.innerHTML=`<div class="gp-table">
<div class="gp-tool"><label class="gp-value"><span>Your card's current value</span><span class="gp-input"><em>S$</em><input id="gpValue" type="number" inputmode="decimal" min="0" step="10" value="${gpValue}" aria-describedby="gpBand"></span></label><span class="gp-band" id="gpBand"></span><span class="gp-hint">Tick everything your card needs. Your estimate updates below.</span></div>
<div class="gp-groups">${[['care','Care &amp; other','Flat prices'],['restore','Structural repair','Priced by your card’s value']].map(([cat,title,sub])=>`<section class="gp-group"><div class="gp-ghead"><span><b>${title}</b><small>${sub}</small></span><span>Price for your card</span></div>
${rows.filter(x=>(x.category==='restore')===(cat==='restore')).map(x=>`<label class="gp-row"><input class="gp-check" type="checkbox" value="${esc(x.code)}" ${gpPicked.has(x.code)?'checked':''}><i class="gp-box" aria-hidden="true"></i><span class="gp-t"><strong>${esc(x.label)}</strong><small>${esc(x.detail)}</small></span><b class="gp-p" data-code="${esc(x.code)}"></b></label>`).join('')}
${cat==='care'?`<label class="gp-row gp-priority"><input class="gp-check" type="checkbox" id="gpPriority" ${gpPriority?'checked':''}><i class="gp-box" aria-hidden="true"></i><span class="gp-t"><strong>Priority queue <em class="gp-addon">Add-on</em></strong><small>Optional faster scheduling, once per card · subject to an available slot</small></span><b class="gp-p">+ ${fmt(75)}</b></label>`:''}</section>`).join('')}</div>
<div class="gp-total"><div><span class="gp-total-label">Your estimate</span><small id="gpCount">Nothing selected yet</small></div><strong id="gpTotal">S$0</strong><a class="gp-btn gp-btn-solid" href="https://wa.me/6598221113?text=Hi%20Cardboard%20Clinic%2C%20I%27d%20like%20a%20free%20assessment.%20Here%20are%20photos%20of%20my%20card%3A" target="_blank" rel="noopener">Send us photos</a></div>
<p class="gp-small">SGD per card. Starting rates for one issue each; complex cases need diagnosis. A guide, not a final quote. We confirm the price after seeing your card.</p>
</div>`;
gpUpdate();
const t=document.getElementById('gpTiers');if(t)t.innerHTML=tiers.map(x=>`<span><em>${esc(x.label)}</em>${x.multiplier==null?'Custom quote':'×'+Number(x.multiplier).toFixed(2)}</span>`).join('');
if(!grid.dataset.bound){grid.dataset.bound='1';
  grid.addEventListener('change',e=>{const el=e.target;if(el.id==='gpPriority')gpPriority=el.checked;else if(el.classList.contains('gp-check')){el.checked?gpPicked.add(el.value):gpPicked.delete(el.value)}gpUpdate()});
  grid.addEventListener('input',e=>{if(e.target.id==='gpValue'){gpValue=Math.max(0,Number(e.target.value)||0);gpUpdate()}});}
}
function gpUpdate(){const rows=prices.filter(x=>x.active!==false);const fmt=n=>money(n).replace('.00','');const band=valueTier(gpValue);
$$('#gpGrid .gp-p[data-code]').forEach(el=>{const c=el.dataset.code,t=treatment(c),p=priceFor(c,gpValue);el.textContent=p==null?'Custom quote':(Number(t.base)===0?'Free':fmt(p)+(c==='complex'?'+':''));el.classList.toggle('is-custom',p==null)});
const bandEl=document.getElementById('gpBand');if(bandEl)bandEl.innerHTML=band.multiplier==null?'Structural work: <b>custom quote</b> at this value':`Structural work: <b>×${Number(band.multiplier).toFixed(2)}</b> (${esc(band.label)})`;
const picked=rows.filter(x=>gpPicked.has(x.code));const amounts=picked.map(x=>priceFor(x.code,gpValue));const custom=amounts.some(a=>a==null);
const sum=amounts.filter(a=>a!=null).reduce((s,a)=>s+a,0)+(gpPriority?75:0);
const total=document.getElementById('gpTotal'),count=document.getElementById('gpCount');if(!total)return;
total.textContent=custom?'Custom quote':(!picked.length&&!gpPriority?'S$0':fmt(sum)+(picked.some(x=>x.code==='complex')?'+':''));
const n=picked.length;count.textContent=n||gpPriority?`${n} treatment${n===1?'':'s'}${gpPriority?' + priority':''} selected`:'Nothing selected yet';}
function renderPublic(){const rows=prices.filter(x=>x.active!==false).sort((a,b)=>a.sort_order-b.sort_order);renderGlassPricing(rows);
$('#priceTable').innerHTML=rows.map(x=>`<tr><td>${esc(x.label)}<small>${esc(x.detail)}</small></td><td><span class="tag ${x.category==='restore'?'risk':'care'}">${x.category==='restore'?'Structural':'Care / Other'}</span></td><td>${money(x.base)}${x.code==='complex'?'+':''}</td></tr>`).join('');
$('#valueTable').innerHTML=tiers.map(x=>`<tr><td>${esc(x.label)}</td><td>${x.multiplier==null?'Custom quotation':Number(x.multiplier).toFixed(2)+'× base price'}</td></tr>`).join('');
const checked=new Set($$('#calcTreatments input:checked').map(el=>el.value));const selected=checked.size?checked:new Set(['dent']);$('#calcTreatments').innerHTML=rows.filter(x=>x.code!=='assessment').map(x=>`<label class="alacarte-item"><input type="checkbox" value="${esc(x.code)}" ${selected.has(x.code)?'checked':''}><span class="treat-label">${esc(x.label)}<small>${x.category==='restore'?'Structural · card value applies':'Flat-rate service'}</small></span><span class="treat-price">From ${money(x.base)}</span></label>`).join('');calc();renderQueue();renderReviews();renderRestoredCount()}
function calc(){const v=Math.max(0,Number($('#calcValue').value)||0),band=valueTier(v);const codes=$$('#calcTreatments input:checked').map(x=>x.value);const lines=codes.map(c=>({item:treatment(c),amount:priceFor(c,v)}));const anyCustom=lines.some(x=>x.amount==null);const priority=$('#calcPriority').checked;const subtotal=lines.filter(x=>x.amount!=null).reduce((sum,x)=>sum+x.amount,0)+(priority?75:0);$('#calcBreakdown').innerHTML=lines.length?lines.map(({item,amount})=>`<div class="calc-line"><span>${esc(item.label)}${item.category==='restore'&&band.multiplier!=null?' <small>('+Number(band.multiplier).toFixed(2)+'×)</small>':''}</span><strong>${amount==null?'Custom quote':money(amount)+(item.code==='complex'?'+':'')}</strong></div>`).join(''):'<div class="calc-empty">Select treatments above to build your estimate.</div>';if(priority)$('#calcBreakdown').innerHTML+='<div class="calc-line"><span>Priority Queue <small>(per card)</small></span><strong>S$75.00</strong></div>';$('#calcEstimate').textContent=!lines.length&&!priority?'S$0.00':anyCustom?'Custom quote':money(subtotal)+(lines.some(x=>x.item.code==='complex')?'+':'');$('#calcMultiplier').textContent=!lines.length?(priority?'Priority Queue only · staff confirmation required':'No treatments selected'):anyCustom?`${money(subtotal)} known charges + specialist quotation required`:lines.some(x=>x.item.category==='restore')?`${Number(band.multiplier).toFixed(2)}× on structural work only · ${lines.length} item${lines.length===1?'':'s'}`:`${lines.length} flat-rate item${lines.length===1?'':'s'} · no value multiplier`}
function renderQueue(){const active=cases.filter(x=>!x.closed_at).length,cap=Math.max(1,Number(settings.capacity)||25),rate=Math.max(1,Number(settings.weekly_rate)||5);const gap=Math.max(0,Math.ceil(active/rate));$('#queueMode').textContent='';$('#queueCount').innerHTML=`${active} <span>/ ${cap} slots</span>`;$('#queueFill').style.width=`${Math.min(100,active/cap*100)}%`;$('#queueStatus').textContent=active>=cap?'Intake currently at capacity':'Limited intake availability';$('#queueAvailable').textContent=`${Math.max(0,cap-active)} available`;
$('#queueWait').textContent=active===0?'Enquire now':`Approx. ${gap}–${gap+1} weeks`;$('#queueRate').textContent=`Approx. ${rate} cards / week`;$('#queueFootnote').textContent=LIVE?'Priority intake is limited and confirmed by staff. Live caseload; estimates are non-binding and subject to case complexity.':'Waiting times are estimates and depend on each card.'}
function renderRestoredCount(){
 const closed=LIVE?publicClosedCount:new Set(cases.filter(c=>c.closed_at).map(c=>c.id)).size;
 const total=Math.max(0,Number(historicalCount)||0)+closed;
 $('#restoredCount').innerHTML=`${total.toLocaleString('en-SG')}<small>Cards repaired &amp; restored</small>`;
 $('#restoredSource').textContent=LIVE?'Historical record + completed card cases':'Cards repaired and restored';
}
function portfolioImage(path){
 if(!path)return '';
 if(LIVE)return db.storage.from('portfolio-public').getPublicUrl(path).data.publicUrl;
 return /^data:image\/(?:jpeg|png|webp);base64,/.test(path)?path:'';
}
function renderPortfolio(entries=portfolio,list=$('#portfolioView .pf-published')){
 if(!list)return;
 const published=entries.filter(entry=>entry.is_published);
 list.querySelectorAll('.pf-case[data-cms]').forEach(card=>card.remove());
 const studies=new Map($$('#case-studies a[data-repair]').map(link=>[link.dataset.repair,link]));
 list.insertAdjacentHTML('afterbegin',published.map(p=>{
   const link=studies.get(p.before_path);
   const curated=link?JSON.parse(decodeURIComponent(link.dataset.photos)):[];
   const views=[['Before',p.before_path,'pf-before'],['After',p.after_path,'pf-after']];
   // The published crease after image is a zero-byte upload. A replacement will have a new filename.
   const photos=views.filter(([,path])=>path && path!=='ce70db5f-4c44-40b0-9c55-659bfd18f019-after.jpg').map(([label,path,cls])=>{
     const meta=curated.find(([file])=>file===path);
     const size=meta?`width="${meta[1]}" height="${meta[2]}"`:'';
     const alt=meta?.[3]||`${p.card_name} ${label.toLowerCase()} treatment, ${p.issue_summary}`;
     return `<figure><img src="${esc(portfolioImage(path))}" ${size} alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption class="pf-tag ${cls}">${label}</figcaption></figure>`;
   });
   return `<article class="pf-case" data-cms><header class="pf-head"><h3>${esc(p.card_name)}</h3><p>${esc(p.issue_summary)}</p></header><div class="pf-pair">${photos.join('')}</div>${photos.length===1?'<p class="case-note">Only one photograph is available for this case.</p>':''}</article>`;
 }).join(''));
 list.querySelectorAll('.pf-case[data-cms]').forEach((card,index)=>{
   card.querySelectorAll('.pf-pair img').forEach(img=>{
     const unavailable=()=>{
       const note=document.createElement('span');
       note.className='pf-unavailable';
       note.textContent='Photo unavailable';
       img.replaceWith(note);
     };
     if(img.complete && !img.naturalWidth)unavailable();
     else img.addEventListener('error',unavailable,{once:true});
   });
   const study=studies.get(published[index].before_path);
   if(!study)return;
   const note=document.createElement('p');
   note.className='case-note';
   const link=document.createElement('a');
   link.href=study.href;
   link.textContent='Read the '+study.textContent.replace('↗','').trim()+' case study';
   note.append(link);
   card.append(note);
 });
}
async function refreshPublishedPortfolio(preview=false){
  const list=$(preview?'#homePortfolioCases':'#portfolioView .pf-published');
  const status=$(preview?'#homePortfolioStatus':'#portfolioStatus');
  const limit=3;
  if(!LIVE){
    const published=portfolio.filter(entry=>entry.is_published);
    renderPortfolio(preview?published.slice(0,limit):published,list);
    return;
  }
  status.hidden=false;
  status.textContent='Loading published cases…';
  try{
    const query=db.from('restoration_portfolio')
      .select('id,card_name,issue_summary,before_path,after_path,is_published')
      .eq('is_published',true).order('created_at',{ascending:false});
    const {data,error}=await (preview?query.limit(limit):query);
    if(error)throw error;
    renderPortfolio(data||[],list);
    status.hidden=true;
  }catch(error){
    status.textContent='Published cases could not be loaded. Refresh the page to try again.';
    console.error(error);
  }
}
function portfolioAdmin(){return `<div class="panel"><h3>Cards repaired &amp; restored</h3><p>Start with the 53 cards already completed. New closed card records add once each. Do not include the same cards in both the historical total and new records.</p><form id="historicalForm"><label class="field"><span>Previously completed cards</span><input type="number" min="0" step="1" name="historical_count" value="${Number(historicalCount)||0}" required></label><button class="btn gold small" type="submit" style="margin-top:15px">Save starting count</button><div id="historicalMsg"></div></form></div><div class="panel"><h3>Share a completed card’s story</h3><p>Use photos you have permission to publish. These images become public. Keep private names, case references and contact details out of the photos and description.</p><form id="portfolioForm"><div class="form-grid"><label class="field span2"><span>Title shown on the website * (e.g. Edge dent)</span><input name="card_name" required></label><label class="field span2"><span>One-line description * (e.g. A pressed mark beside the edge, reduced.)</span><input name="issue_summary" required maxlength="120"></label><label class="field span2"><span>Care provided * (for your records)</span><textarea name="treatment_summary" required></textarea></label><label class="field span2"><span>Outcome and remaining limitations</span><textarea name="outcome_notes" placeholder="Describe the individual result without promising a grade."></textarea></label><label class="field"><span>Before photo *</span><input type="file" name="before_image" accept="image/*" required></label><label class="field"><span>After photo *</span><input type="file" name="after_image" accept="image/*" required></label></div><label class="check-label" style="margin-top:15px"><input name="permission" type="checkbox" required> I have the owner’s permission to publish these photos and have removed private information.</label><button class="btn gold" type="submit" style="margin-top:20px">Publish card story</button><div id="portfolioMsg"></div></form></div><div class="panel"><h3>Portfolio stories</h3><div class="portfolio-admin-list">${portfolio.map(p=>`<div class="portfolio-admin-entry"><div class="pa-thumbs">${[p.before_path,p.after_path].map(x=>`<img src="${esc(portfolioImage(x))}" alt="" loading="lazy" onerror="this.classList.add('pa-broken')">`).join('')}</div><div class="pa-info"><b>${esc(p.card_name)}</b><div class="statusline">${p.is_published?'Published on the Portfolio page':'Hidden from the website'}</div></div><div class="pa-acts"><button class="btn ghost small" data-toggle-portfolio="${esc(p.id)}">${p.is_published?'Unpublish':'Publish'}</button><button class="btn ghost small db-danger" data-delete-portfolio="${esc(p.id)}">Delete</button></div></div>`).join('')||'<div class="empty">No stories added yet.</div>'}</div></div>`;}
// Turn any photo the browser can open (JPEG, PNG, WebP, iPhone HEIC on Safari) into a web-sized JPEG, so a blank or unreadable file is caught before it goes public.
const isHeic=f=>/hei[cf]/i.test(f.type||'')||/\.(heic|heif)$/i.test(f.name||'');
let heicLib=null;function loadHeic(){return heicLib||(heicLib=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';s.onload=()=>res(window.heic2any);s.onerror=()=>{heicLib=null;rej(Error('Could not load the iPhone photo converter. Check your connection and try again.'))};document.head.appendChild(s)}))}
async function openPhoto(blob){try{return await createImageBitmap(blob)}catch(e){return await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(blob)})}}
async function webPhoto(file,label,say){const src=await fileBlob(file);let bmp=null;if(!isHeic(file)){try{bmp=await openPhoto(src)}catch(e){}}
if(!bmp){if(say)say(`Converting the ${label} photo from iPhone format…`);try{const conv=await (await loadHeic())({blob:src,toType:'image/jpeg',quality:.9});bmp=await openPhoto(Array.isArray(conv)?conv[0]:conv)}catch(e){throw Error(`The ${label} photo could not be opened. Please choose a JPEG or PNG (on iPhone: Settings > Camera > Formats > Most Compatible, or share the photo as JPEG).`)}}
const w=bmp.width,h=bmp.height;if(!w||!h)throw Error(`The ${label} photo looks empty. Please choose it again.`);const k=Math.min(1,2000/Math.max(w,h));const cv=document.createElement('canvas');cv.width=Math.round(w*k);cv.height=Math.round(h*k);cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);
const out=await new Promise(r=>cv.toBlob(r,'image/jpeg',.88));if(!out||out.size<1000)throw Error(`The ${label} photo could not be prepared. Please try another file.`);return out}
async function deletePortfolio(id){const p=portfolio.find(x=>String(x.id)===String(id));if(!p)return false;if(!confirm(`Delete the story "${p.card_name}" and its photos from the website? This cannot be undone.`))return false;
if(LIVE){const {error}=await db.from('restoration_portfolio').delete().eq('id',p.id);if(error)throw error;const paths=[p.before_path,p.after_path].filter(x=>x&&!/^(data:|assets\/)/.test(x));if(paths.length)await db.storage.from('portfolio-public').remove(paths)}
portfolio=portfolio.filter(x=>x!==p);persist();renderPortfolio();return true}
async function publishPortfolio(form){
 if(!(isStaff||(!LIVE&&demoActor?.staff)))throw Error('Staff access required.');
 if(!form.permission.checked)throw Error('Confirm owner permission before publishing.');
 const fd=new FormData(form),obj={card_name:String(fd.get('card_name')).trim(),issue_summary:String(fd.get('issue_summary')).trim(),treatment_summary:String(fd.get('treatment_summary')).trim(),outcome_notes:String(fd.get('outcome_notes')||'').trim(),is_published:true};
 for(const phase of ['before','after']){
  const file=fd.get(phase+'_image');if(!file?.size)throw Error(`Choose the ${phase} photo.`);if(file.size>25*1024*1024)throw Error('Photos must be smaller than 25 MB.');
  const say=m=>setMessage('#portfolioMsg',m);say(`Preparing the ${phase} photo…`);const pic=await webPhoto(file,phase,say);
  if(LIVE){say(`Uploading the ${phase} photo…`);const path=`${uid()}-${phase}.jpg`;const {error}=await db.storage.from('portfolio-public').upload(path,pic,{contentType:'image/jpeg',upsert:false});if(error)throw Error(/row-level|policy|Unauthorized|jwt/i.test(error.message)?'Upload was refused: your staff sign-in may have expired. Sign out, sign back in, then try again.':'Upload failed: '+error.message);
   const chk=await fetch(db.storage.from('portfolio-public').getPublicUrl(path).data.publicUrl,{cache:'no-store'}).then(r=>r.ok?r.blob():null).catch(()=>null);if(!chk||!chk.size)throw Error(`The ${phase} photo did not upload properly. Please try again.`);obj[phase+'_path']=path;}
  else obj[phase+'_path']=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Unable to read photo.'));reader.readAsDataURL(pic);});
 }
 setMessage('#portfolioMsg','Saving the story…');
 if(LIVE){const {data,error}=await db.from('restoration_portfolio').insert(obj).select().single();if(error)throw error;portfolio.unshift(data);}else portfolio.unshift({...obj,id:uid(),created_at:new Date().toISOString()});
 persist();renderPortfolio();
}

function renderReviews(){
  const published=reviews.filter(review=>review.is_published);
  $('#reviews').hidden = published.length === 0;
  $('#reviewList').innerHTML=published.map(review=>`<article class="review-card"><span class="eyebrow">Collector review</span><p class="quote">“${esc(review.review_text)}”</p><strong>${esc(review.display_name)}</strong><small>${esc(review.review_source||'Previously received review')}</small></article>`).join('');
}
// Loading the portfolio inserts cards above both the homepage prices and the gallery examples.
// Re-align the destination only if the visitor hasn't started navigating or scrolling elsewhere.
async function loadPortfolioAtAnchor(preview,target){
  if(!target)return refreshPublishedPortfolio(preview);
  const visit=new AbortController();
  for(const event of ['wheel','touchstart','keydown','pointerdown','hashchange']){
    window.addEventListener(event,()=>visit.abort(),{passive:true,signal:visit.signal});
  }
  try{
    await refreshPublishedPortfolio(preview);
    if(!visit.signal.aborted)target.scrollIntoView({behavior:'instant'});
  }finally{visit.abort()}
}
function route(){
  const defaultView=/^\/portfolio\/?$/.test(location.pathname)?'portfolio':'home';
  const hash=location.hash.slice(1)||defaultView;
  const view=['portal','admin','portfolio','privacy','terms'].includes(hash)?hash:'public';
  ['public','portal','admin','portfolio','privacy','terms'].forEach(k=>$(`#${k}View`).hidden=k!==view);
  $('#navlinks').classList.remove('open');
  $('#mobileNav').setAttribute('aria-expanded','false');
  if(view==='portal')renderPortal();
  if(view==='admin')renderAdmin();
  if(view==='portfolio')refreshPublishedPortfolio();
  if(view==='public'){
    const target=hash==='home'?null:document.getElementById(hash);
    loadPortfolioAtAnchor(true,target?.closest('#publicView')?target:null);
  }
  if(view!=='public'||hash==='home')window.scrollTo({top:0,behavior:'instant'});
}
const realEmail=()=>LIVE?String(user?.email||'').toLowerCase():String(demoActor?.email||'').toLowerCase();
let authMode='signin';
function authField(label,name,type,auto,min){return `<label class="au-field"><span>${label}</span><input name="${name}" type="${type}" autocomplete="${auto}" required ${min?`minlength="${min}"`:''} placeholder="${label}"></label>`}
function portalAuthForm(){const back=`<p class="au-links"><a href="#portal" data-authmode="signin">‹ Back to sign in</a></p>`;
if(authMode==='code'){const left=Math.max(0,otpUntil-Date.now());return `<form id="portalCode" class="au-form"><p class="au-codeinfo">We emailed a code to <strong>${esc(authEmail)}</strong>. Enter the code below, or just tap the link in that email, to finish creating your account.</p><label class="au-field au-code"><span>Code from the email</span><input name="token" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required placeholder="Enter code" ${left?'':'disabled'}></label><p class="au-timer ${left?'':'au-expired'}" id="otpTimer">${otpText(left)}</p><div id="portalLoginMsg"></div><button class="au-btn" type="submit" ${left?'':'disabled'}><span>Verify and continue</span></button><p class="au-links"><button type="button" class="au-resend" data-otp-resend ${left?'hidden':''}>Send a new code</button></p>${back}</form>`}
if(authMode==='sent')return `<div class="au-done"><svg class="au-check" viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="3" width="58" height="58"/><path d="M18 33l10 10 19-22"/></svg><h3>Check your email</h3><p>We sent a confirmation link to <strong>${esc(authEmail)}</strong>. Open it, then sign in here to see your cards.</p><a class="au-btn" href="#portal" data-authmode="signin">Back to sign in</a></div>`;
if(authMode==='signup')return `<form id="portalSignup" class="au-form">${authField('Email address','email','email','email')}${authField('Create password','password','password','new-password',8)}${authField('Confirm password','password2','password','new-password',8)}<div id="portalLoginMsg"></div><button class="au-btn" type="submit"><span>Create account</span></button>${back}</form>`;
if(authMode==='reset')return `<form id="portalReset" class="au-form">${authField('Email address','email','email','email')}<div id="portalLoginMsg"></div><button class="au-btn" type="submit"><span>Email me a reset link</span></button>${back}</form>`;
return `<form id="portalNewPassword" class="au-form">${authField('New password','password','password','new-password',8)}<div id="portalLoginMsg"></div><button class="au-btn" type="submit"><span>Save new password</span></button></form>`}
let authEmail='',otpUntil=0,otpTick=0;const OTP_MS=180000;
function otpText(ms){if(ms<=0)return 'Code expired. Send a new one below.';const s=Math.ceil(ms/1000);return `Code expires in ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
function otpStart(){otpUntil=Date.now()+OTP_MS;clearInterval(otpTick);otpTick=setInterval(()=>{const t=$('#otpTimer');if(!t||authMode!=='code'){clearInterval(otpTick);return}const left=otpUntil-Date.now();t.textContent=otpText(left);if(left<=0){clearInterval(otpTick);t.classList.add('au-expired');const f=$('#portalCode');if(f){f.token.disabled=true;f.querySelector('[type=submit]').disabled=true;f.querySelector('[data-otp-resend]').hidden=false}}},500)}
async function otpVerify(f){if(Date.now()>otpUntil)throw Error('This code has expired. Send a new one.');const token=f.token.value.replace(/\D/g,'');if(token.length<6)throw Error('Enter the code from the email.');const {data,error}=await db.auth.verifyOtp({email:authEmail,token,type:'signup'});if(error){if(/expired|invalid/i.test(error.message))throw Error('That code is wrong or has expired. Check the latest email, or send a new code.');throw error}clearInterval(otpTick);user=data.user;authMode='signin';await checkStaff();await refreshCases();renderPortal()}
async function otpResend(){const {error}=await db.auth.resend({type:'signup',email:authEmail});if(error){if(/rate limit|seconds/i.test(error.message))throw Error('Please wait a minute before asking for another code.');throw error}otpStart();renderPortal()}
function authFlipTo(mode){const card=document.querySelector('#portalContent .au-card');const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!card||still){authMode=mode;renderPortal();return}
card.classList.add('au-flip-out');setTimeout(()=>{authMode=mode;renderPortal();const n=document.querySelector('#portalContent .au-card');if(n)n.classList.add('au-flip-in')},260)}

const authRedirect=()=>location.origin+'/';
async function portalSignup(f){const email=f.email.value.trim();if(f.password.value!==f.password2.value)throw Error('Passwords do not match.');if(!LIVE)throw Error('Accounts are opening soon. For an update on your card, WhatsApp us on 9822 1113.');const {data,error}=await db.auth.signUp({email,password:f.password.value,options:{emailRedirectTo:authRedirect()}});if(error){if(/rate limit/i.test(error.message))throw Error('Too many sign-ups right now. Please try again in a few minutes, or WhatsApp us on 9822 1113.');throw error}if(data.session){user=data.user;authMode='signin';await checkStaff();await refreshCases();renderPortal();return}authEmail=email;otpStart();authFlipTo('code')}
async function portalReset(f){const {error}=await db.auth.resetPasswordForEmail(f.email.value.trim(),{redirectTo:authRedirect()});if(error){if(/rate limit/i.test(error.message))throw Error('Too many reset emails right now. Please try again in a few minutes.');throw error}f.reset();setMessage('#portalLoginMsg','If that email has an account, a reset link is on its way.')}
async function portalNewPassword(f){const {data,error}=await db.auth.updateUser({password:f.password.value});if(error)throw error;user=data.user;authMode='signin';await checkStaff();await refreshCases();renderPortal()}
function loginMarkup(kind){const isPortal=kind==='portal';
const titles={signin:isPortal?'Sign in to your card tracker':'Staff sign in',signup:'Create your account',reset:'Reset your password',newpass:'Choose a new password',sent:'',code:'Check your email'};
const subs={signin:isPortal?'Use the same email you gave the clinic for your cards.':'Authorised staff only.',signup:'Use the same email you gave the clinic, so your cards appear automatically.',reset:'Enter your email and we will send you a reset link.',newpass:'Enter a new password for your account.',sent:'',code:'The code works for 3 minutes.'};
const mode=isPortal?authMode:'signin';
const body=isPortal&&mode!=='signin'?portalAuthForm():`<form id="${kind}Login" class="au-form">${authField('Email address','email','email','email')}${authField('Password','password','password','current-password',6)}${isPortal?`<p class="au-forgot"><a href="#portal" data-authmode="reset">Forgot password?</a></p>`:''}<div id="${kind}LoginMsg"></div><button class="au-btn" type="submit"><span>Sign in</span></button>${isPortal?`<p class="au-links">New here? <a href="#portal" data-authmode="signup">Create an account</a></p>`:''}</form>`;
return `<div class="signin au-wrap"><div class="au-card au-mode-${mode}"><img class="au-logo" src="assets/logo.png" width="208" height="73" alt="Cardboard Clinic">${titles[mode]?`<h3>${titles[mode]}</h3><p class="au-sub">${subs[mode]}</p>`:''}${body}</div><a class="au-home" href="#home" data-view="public">‹ Back to website</a></div>`}

async function signIn(kind,form){if(!LIVE){setMessage(`#${kind}LoginMsg`,'Accounts are opening soon. For an update on your card, WhatsApp us on 9822 1113.',true);return}const email=form.email.value.trim(),pass=form.password.value;setMessage(`#${kind}LoginMsg`,'');const b=form.querySelector('[type=submit]');b.disabled=true;try{const {data,error}=await db.auth.signInWithPassword({email,password:pass});if(error)throw error;user=data.user;await checkStaff();if(kind==='admin'&&!isStaff){await db.auth.signOut();user=null;throw new Error('This account does not have staff permissions.')}await refreshCases();if(kind==='portal'&&isStaff){location.hash='#admin';return}kind==='admin'?renderAdmin():renderPortal()}catch(e){setMessage(`#${kind}LoginMsg`,e.message||'Unable to sign in.',true)}finally{b.disabled=false}}
async function checkStaff(){if(!LIVE||!user){isStaff=false;return}const {data,error}=await db.from('staff').select('user_id').eq('user_id',user.id).maybeSingle();isStaff=!error&&!!data}
async function signOut(){if(LIVE){await db.auth.signOut();user=null;isStaff=false;cases=[];updates=[];photos=[];decisions=[]}else demoActor=null;renderPortal();renderAdmin();renderQueue()}
async function refreshCases(){if(!LIVE)return;if(isStaff){const {data:allPortfolio,error:portfolioError}=await db.from('restoration_portfolio').select('*').order('created_at',{ascending:false});if(!portfolioError)portfolio=allPortfolio||[];}const query=isStaff?db.from('cards').select('*').order('created_at',{ascending:false}):db.from('cards').select('*').order('created_at',{ascending:false});const {data,error}=await query;if(error)throw error;cases=data||[];const ids=cases.map(x=>x.id);updates=[];photos=[];decisions=[];consents=[];if(ids.length){const [u,p,d,a]=await Promise.all([db.from('case_updates').select('*').in('case_id',ids).order('created_at',{ascending:false}),db.from('case_photos').select('*').in('case_id',ids).order('created_at',{ascending:false}),db.from('quote_decisions').select('*').in('case_id',ids).order('created_at',{ascending:false}),db.from('case_consents').select('*').in('case_id',ids).order('created_at',{ascending:false})]);updates=u.data||[];photos=p.data||[];decisions=d.data||[];consents=a.data||[]}}
async function refreshPublic(){if(!LIVE){renderPublic();return}try{const [p,t,s,r]=await Promise.all([db.from('pricing_services').select('*').order('sort_order'),db.from('pricing_tiers').select('*').order('id'),db.from('clinic_settings').select('*').eq('id',1).maybeSingle(),db.from('client_reviews').select('*').eq('is_published',true).order('created_at',{ascending:false})]);
if(p.error||t.error||s.error||r.error)throw p.error||t.error||s.error||r.error;
prices=p.data||[];tiers=t.data||[];settings=s.data||SETTINGS_DEFAULT;reviews=r.data||[];historicalCount=Number(settings.historical_completed??53);
// The public RLS cannot read private cards. A SECURITY DEFINER aggregate function is required.
const count=await db.rpc('public_queue_count');if(count.error)throw count.error;
window.__publicQueueCount=Number(count.data)||0;const cDone=await db.rpc('public_completed_count');if(cDone.error)throw cDone.error;publicClosedCount=Number(cDone.data)||0;connectionError='';renderPublic()
}catch(e){connectionError='Unable to read live clinic data: '+(e.message||'Unknown error');$('#queueFootnote').textContent=connectionError;$('#queueCount').textContent='Unavailable';console.error(e)}}
// override queue stats for LIVE with a safe aggregate count, never exposing customer records
const rawRenderQueue=renderQueue;renderQueue=function(){if(!LIVE){rawRenderQueue();return}const n=Number(window.__publicQueueCount||0);const held=cases;cases=Array.from({length:n},(_,i)=>({id:i,closed_at:null}));rawRenderQueue();cases=held};
function caseCard(c,kind){return `<div class="case-row"><div><span class="case-id">${esc(c.ref)}</span><h4>${esc(c.card_name)} ${c.priority_service?'<span class="tag" style="background:#e7d5b7;color:#4c3b23">PRIORITY</span>':''} <span class="muted" style="font-weight:400">· ${esc(c.set_name||'Set not recorded')}</span></h4><p>${kind==='admin'?esc(c.owner_email)+' · ':''}${esc(STAGES[Math.max(0,Number(c.stage)-1)]||'Status pending')} </p></div><div class="right"><span class="tag">${c.closed_at?'Closed':`Stage ${Number(c.stage)}/${STAGES.length}`}</span><div style="margin-top:9px"><button class="btn ghost small" data-open-case="${esc(c.id)}">View Case ›</button></div></div></div>`}
let portalTab='overview',caseFilter='open',caseEmail='',intakeEmail='',flash='';
const ICONS={overview:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',cards:'M4 5h11v15H4zM8 2h12v15',actions:'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6M12 17h.01',intake:'M12 5v14M5 12h14',clients:'M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 19v-1a3 3 0 0 0-2-2.8M4 19v-1a3 3 0 0 1 2-2.8',pricing:'M12 3v18M17 7H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H7',capacity:'M4 20V10M10 20V4M16 20v-7M22 20H2',portfolio:'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4',out:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10'};
const ico=n=>`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${ICONS[n]}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function navItem(attr,key,label,active,badge){return `<button class="db-nav ${active?'active':''}" ${attr}="${key}">${ico(key)}<span>${label}</span>${badge?`<b class="db-badge">${badge}</b>`:''}</button>`}
function shell(side,main,who){const ini=esc(String(who||'?').trim().charAt(0).toUpperCase());return `<div class="db"><aside class="db-side"><a class="db-brand" href="#home" data-view="public"><img src="assets/logo.png" alt="Cardboard Clinic"></a>${side}<div class="db-who"><span class="db-avatar">${ini}</span><div><small>Signed in</small><span>${esc(who)}</span></div></div><div class="db-foot"><a class="db-nav" href="#home" data-view="public">${ico('overview')}<span>Back to website</span></a><button class="db-nav db-out" data-signout>${ico('out')}<span>Sign out</span></button></div></aside><main class="db-main">${main}</main></div>`}
function clientNeeds(c){if(c.closed_at)return null;if(!caseConsent(c))return 'Sign the consent form';return null}
function stageChip(c){return c.closed_at?'<span class="db-chip done">Returned</span>':`<span class="db-chip">${esc(STAGES[Number(c.stage)-1]||'')}</span>`}
function renderPortal(){if(LIVE&&user&&isStaff&&authMode!=='newpass'){location.hash='#admin';return}const root=$('#portalContent');if(authMode==='newpass'||!(user||demoActor)){root.innerHTML=loginMarkup('portal');return}
const mine=cases.filter(c=>String(c.owner_email).toLowerCase()===realEmail());const todo=mine.filter(clientNeeds);const open=mine.filter(c=>!c.closed_at);
const side=`<nav class="db-navs">${navItem('data-portal-tab','overview','Overview',portalTab==='overview')}${navItem('data-portal-tab','cards','My cards',portalTab==='cards',mine.length||'')}${navItem('data-portal-tab','actions','To do',portalTab==='actions',todo.length?todo.length:'')}${navItem('data-portal-tab','help','Help',portalTab==='help')}</nav>`;
let main='';
if(portalTab==='overview'){const recent=updates.filter(u=>mine.some(c=>c.id===u.case_id)).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,5);
main=`<header class="db-head"><span class="db-eyebrow">Overview</span><h1>Welcome back</h1><p>Here's where your cards are and anything we need from you.</p></header>
<div class="db-kpis"><div><strong>${mine.length}</strong><span>Cards with us</span></div><div><strong>${open.length}</strong><span>In progress</span></div><div class="${todo.length?'warn':''}"><strong>${todo.length}</strong><span>Need your action</span></div></div>
<section class="db-panel"><h3>Needs your action</h3>${todo.length>1?`<button class="db-row db-row-cta" data-portal-tab="actions"><span><b>Sign once for all ${todo.length} cards</b><small>One signature covers every card</small></span><i>›</i></button>`:''}${todo.length?todo.map(c=>`<button class="db-row" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)}</small></span><span class="db-chip warn">${clientNeeds(c)}</span><i>›</i></button>`).join(''):'<p class="db-empty">Nothing needed from you right now.</p>'}</section>
<section class="db-panel"><h3>Your cards</h3>${mine.length?mine.map(c=>`<button class="db-row" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)}</small></span>${stageChip(c)}<i>›</i></button>`).join(''):`<p class="db-empty">No cards linked to <strong>${esc(realEmail())}</strong> yet. Once the clinic registers your card under this email, it appears here.</p>`}</section>
<section class="db-panel"><h3>Latest updates</h3>${recent.length?recent.map(u=>{const c=mine.find(x=>x.id===u.case_id);return `<div class="db-feed"><small>${date(u.created_at)}</small><b>${esc(c?.card_name||'')}</b><span>${esc(u.message||STAGES[Number(u.stage)-1]||'Updated')}</span></div>`}).join(''):'<p class="db-empty">Updates from the clinic will show here.</p>'}</section>`}
if(portalTab==='cards'){main=`<header class="db-head"><span class="db-eyebrow">My cards</span><h1>Your card records</h1><p>Pick a card to see its progress, photos and consent form.</p></header><div class="db-split"><section class="db-panel db-list">${mine.length?mine.map(c=>`<button class="db-row ${c.id===activeCaseId?'active':''}" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)}</small></span>${stageChip(c)}</button>`).join(''):'<p class="db-empty">No cards yet.</p>'}</section><section class="db-panel" id="portalDetails"><p class="db-empty">Select a card on the left.</p></section></div>`}
if(portalTab==='actions'){main=`<header class="db-head"><span class="db-eyebrow">To do</span><h1>What we need from you</h1><p>Each card needs a signed consent form before we can start work on it.</p></header>${flash?`<div class="db-flash">${esc(flash)}</div>`:''}${todo.length>1?signAllMarkup(todo):''}<section class="db-panel">${todo.length>1?'<h3>Or sign card by card</h3>':''}${todo.length?todo.map(c=>`<button class="db-row" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)}</small></span><span class="db-chip warn">${clientNeeds(c)}</span><i>›</i></button>`).join(''):'<p class="db-empty">You\'re all caught up.</p>'}</section>`}
if(portalTab==='help'){main=`<header class="db-head"><span class="db-eyebrow">Help</span><h1>Questions about your card?</h1><p>Message us any time. We usually reply the same day.</p></header><section class="db-panel db-help"><a class="db-btn" href="https://wa.me/6598221113" target="_blank" rel="noopener">WhatsApp us · 9822 1113</a><a class="db-link" href="#faq" data-view="public">Read common questions</a><a class="db-link" href="#portal" data-authmode="reset">Change my password</a></section>`}
root.innerHTML=shell(side,main,realEmail());flash='';
if(portalTab==='cards'&&activeCaseId&&mine.some(x=>x.id===activeCaseId))openCase(activeCaseId,'portal')}

function stageMarkup(c){const n=Number(c.stage)||1;return `<div class="stage-track" aria-label="Stage ${n} of ${STAGES.length}">${STAGES.map((_,i)=>`<span title="${esc(STAGES[i])}" class="${i+1<n?'done':i+1===n?'current':''}"></span>`).join('')}</div><div class="stage-labels"><span>01 / Registered</span><span>${String(n).padStart(2,'0')} / ${esc(STAGES[n-1]||'Unknown')}</span><span>${STAGES.length} / Ready</span></div>`}

const CONSENT_VERSION='CC-CONSENT-2026-11-v1';
const CONSENT_POINTS=[
 'I confirm that I am the lawful owner of this card or am authorised to request treatment on the owner’s behalf.',
 'I have reviewed the card identification, documented condition, proposed treatments and any priority-service charge for this particular card.',
 'I understand that cleaning, handling, slab extraction and physical restoration carry risks including new marks, colour or finish changes, warping, tears, delamination or permanent damage.',
 'I understand that restoration cannot guarantee invisibility, original factory condition, improved condition, resale value or any particular grading outcome; grading companies may consider a treated card altered.',
 'I authorise only the treatments listed for this card at the price agreed with the clinic. Material changes to treatment scope, price or identified risks require my fresh authorisation before additional work.',
 'I understand that market value may increase or decrease independently of treatment, and Cardboard Clinic does not guarantee or insure future market value unless separately agreed in writing.',
 'I acknowledge that the clinic may decline or stop unsafe treatment, and that any liability limitations apply only to the extent permitted by Singapore law; nothing waives rights that cannot lawfully be excluded.'
];
function scopeSnapshot(c){return JSON.stringify({quote_amount:c.quote_amount==null?null:Number(c.quote_amount),treatment_codes:[...(c.treatment_codes||[])].sort(),priority_service:!!c.priority_service,quote_notes:String(c.quote_notes||''),market_value:Number(c.market_value||0)});}
function caseConsent(c){return consents.filter(a=>a.case_id===c.id).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))[0]||null}
function consentReady(c){const a=caseConsent(c);return !!(a&&a.admin_verified_at&&a.agreement_version===CONSENT_VERSION)}
const fmtDT=d=>d?new Date(d).toLocaleString('en-SG',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}):'';
const fmtD=d=>d?new Date(d).toLocaleDateString('en-SG',{day:'numeric',month:'long',year:'numeric'}):'';
function consentSummary(c,a,ready){return `<div class="cf-done"><div class="cf-done-head"><span class="cf-tick">✓</span><div><b>Consent form signed</b><small>${ready?'Verified by the clinic':'Waiting for the clinic to verify'}</small></div></div>
${a.signature_image?`<div class="cf-sigshow"><img src="${esc(a.signature_image)}" alt="Signature of ${esc(a.signer_name)}"><small>Signature</small></div>`:''}
<dl class="cf-grid"><div><dt>Signed by</dt><dd>${esc(a.signer_name)}</dd></div><div><dt>Relationship</dt><dd>${esc(a.signer_capacity||'Owner')}</dd></div><div><dt>Signed on</dt><dd>${esc(fmtDT(a.created_at))}</dd></div><div><dt>Photo permission</dt><dd>${a.marketing_consent?'Yes, may be used':'No'}</dd></div><div><dt>Verified</dt><dd>${ready?esc(fmtDT(a.admin_verified_at)):'Not yet'}</dd></div><div><dt>Agreement</dt><dd>${esc(a.agreement_version)}</dd></div></dl>
<div class="cf-actions"><button class="btn ghost small" type="button" data-print-consent="${esc(c.id)}">Download PDF</button></div></div>`}
function consentMarkup(c,scope){const a=caseConsent(c),ready=consentReady(c);const canSign=scope==='portal'&&!a&&!c.closed_at;
const status=ready?'<span class="tag care">Verified</span>':a?'<span class="tag">Awaiting verification</span>':'<span class="tag risk">Signature required</span>';
return `<div class="consent-panel" id="consentPanel"><div class="panel-title"><div><span class="eyebrow">One form per card</span><h3 style="margin:6px 0">Consent &amp; Authorisation</h3></div>${status}</div>
${a?consentSummary(c,a,ready):''}
${a&&scope==='admin'&&!ready?`<div class="cf-actions"><button class="btn gold small" type="button" data-verify-consent="${esc(c.id)}">Verify signed form</button></div>`:''}
${!a&&scope==='admin'?'<p class="cf-wait">The client hasn\'t signed yet. Treatment and payment stay locked until they sign and you verify.</p>':''}
${canSign?`<p class="statusline">Please read and tick each point, then type your name and draw your signature. This form covers ${esc(c.card_name)} (${esc(c.ref)}) only.</p><form id="consentForm" data-id="${esc(c.id)}"><div class="consent-overview"><div><b>Card:</b> ${esc([c.card_name,c.set_name,c.card_number].filter(Boolean).join(' · '))}</div><div><b>Treatments:</b> ${(c.treatment_codes||[]).map(t=>esc(treatment(t).label)).join(', ')||'To be confirmed by the clinic'}</div>${c.priority_service?'<div><b>Queue:</b> Priority service (+S$75)</div>':''}</div>${consentFields(false)}<div id="consentMsg"></div></form>`:''}
<p class="cf-fine">Consent is specific to each card. New approval is required after material changes. The clinic’s terms do not exclude mandatory consumer rights.</p></div>`}
// signature pad: draws on any [data-sigpad] canvas inside the consent form
function consentFields(multi){return `<p style="margin:15px 0 8px"><strong>Read and confirm each point</strong></p>${CONSENT_POINTS.map((v,i)=>`<label class="consent-check"><input type="checkbox" name="ack${i}" required> <span>${i+1}. ${esc(v)}</span></label>`).join('')}<div class="divider"></div><label class="consent-check"><input type="checkbox" name="marketing"> <span><strong>Optional photo permission:</strong> I separately authorise Cardboard Clinic to publish anonymised before/after images of ${multi?'these cards':'this card'} for portfolio, website or marketing use. Declining does not affect service.</span></label><div class="form-grid" style="margin-top:18px"><label class="field"><span>Full legal name *</span><input name="signer_name" required minlength="2" placeholder="Type your full name" autocomplete="name"></label><label class="field"><span>Relationship to card</span><select name="capacity"><option value="Owner">Owner</option><option value="Authorised representative">Authorised representative</option></select></label></div>
<div class="sigpad"><div class="sigpad-top"><span>Draw your signature *</span><button type="button" class="sigpad-clear" data-sig-clear>Clear</button></div><canvas class="sigpad-canvas" data-sigpad aria-label="Signature pad. Draw your signature with your finger, pen or mouse."></canvas><small>Use your finger, a stylus or your mouse.</small></div>
<label class="consent-check" style="margin-top:14px"><input type="checkbox" name="signature_confirm" required> <span>I intend my drawn signature, typed name and submission to be my electronic signature and consent for ${multi?'each card ticked above':'this specific card'}.</span></label><div class="actions"><button class="btn gold" type="submit">${multi?'Sign for the ticked cards':'Sign &amp; submit'}</button></div>`}
function sigSetup(cv){if(cv._sig)return;cv._sig={ink:false};const r=cv.getBoundingClientRect(),dpr=Math.max(1,window.devicePixelRatio||1);cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);const x=cv.getContext('2d');x.scale(dpr,dpr);x.lineWidth=2.4;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#14213d';
 let last=null;const pt=e=>{const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}last=pt(e);x.beginPath();x.arc(last[0],last[1],1.2,0,7);x.fillStyle='#14213d';x.fill();cv._sig.ink=true;cv.closest('.sigpad')?.classList.add('has-ink')});
 cv.addEventListener('pointermove',e=>{if(!last)return;e.preventDefault();const p=pt(e);x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(p[0],p[1]);x.stroke();last=p});
 ['pointerup','pointercancel','pointerleave'].forEach(t=>cv.addEventListener(t,()=>{last=null}));}
function sigImage(cv){// trimmed PNG of the drawn signature, white background removed, max 600px wide
 const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data;let x0=w,y0=h,x1=0,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<=x0||y1<=y0)return null;const pad=8,sw=x1-x0+pad*2,sh=y1-y0+pad*2,k=Math.min(1,600/sw);const o=document.createElement('canvas');o.width=Math.round(sw*k);o.height=Math.round(sh*k);o.getContext('2d').drawImage(cv,x0-pad,y0-pad,sw,sh,0,0,o.width,o.height);return o.toDataURL('image/png')}
if(document.addEventListener){document.addEventListener('pointerdown',e=>{const cv=e.target.closest?.('[data-sigpad]');if(cv&&!cv._sig)sigSetup(cv)},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-sig-clear]');if(!b)return;const cv=b.closest('.sigpad').querySelector('canvas');if(cv._sig){cv.getContext('2d').clearRect(0,0,cv.width,cv.height);cv._sig.ink=false}b.closest('.sigpad').classList.remove('has-ink')});}
function printConsent(c){const a=caseConsent(c);if(!a)return;const ready=consentReady(c);const logo=location.origin+'/assets/logo.png';
const treat=(c.treatment_codes||[]).map(x=>treatment(x).label).join(', ')||'To be confirmed by the clinic';
const row=(k,v)=>`<tr><th>${k}</th><td>${esc(v)}</td></tr>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><title>Indemnity and Consent Agreement ${esc(c.ref)} - Cardboard Clinic</title><style>
@page{size:A4;margin:20mm 20mm 18mm}*{box-sizing:border-box}
body{font:11pt/1.6 "Times New Roman",Times,Georgia,serif;color:#111;margin:0}
.top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px}.top img{height:40px}.top small{font:8.5pt/1.4 Arial,sans-serif;color:#666;text-align:right}
h1{text-align:center;font-size:17pt;letter-spacing:.06em;margin:6px 0 4px;text-transform:uppercase}
.sub{text-align:center;font-size:10pt;color:#444;margin:0 0 20px}
.rule{border:0;border-top:2px solid #111;margin:0 0 2px}.rule2{border:0;border-top:.5px solid #111;margin:0 0 20px}
p{margin:0 0 11px;text-align:justify}.party{display:grid;grid-template-columns:110px 1fr;gap:10px;margin:0 0 12px}.party b{font-size:10.5pt}
h2{font-size:11pt;text-transform:uppercase;letter-spacing:.05em;margin:20px 0 8px;page-break-after:avoid}
table{width:100%;border-collapse:collapse;margin:0 0 6px}th,td{border:.5px solid #999;padding:6px 9px;text-align:left;vertical-align:top;font-size:10.5pt}th{width:32%;background:#f4f4f4;font-weight:bold}
ol{margin:0;padding-left:22px}ol li{margin:0 0 9px;text-align:justify;page-break-inside:avoid}
.sigs{display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:30px;page-break-inside:avoid}
.sig .img{height:70px;display:flex;align-items:flex-end;border-bottom:1px solid #111;margin-bottom:6px}.sig .img img{max-height:66px;max-width:100%}
.sig .img .typed{font:italic 20pt "Snell Roundhand","Brush Script MT",cursive}
.sig div.l{font-size:9.5pt;line-height:1.5}.sig div.l b{display:inline-block;min-width:62px;font-weight:normal;color:#555}
.stamp{display:inline-block;border:1.5px solid ${ready?'#1f7a4a':'#b25000'};color:${ready?'#1f7a4a':'#b25000'};font:bold 8.5pt Arial,sans-serif;letter-spacing:.08em;padding:3px 8px;text-transform:uppercase}
footer{margin-top:26px;border-top:.5px solid #999;padding-top:6px;font:8pt/1.4 Arial,sans-serif;color:#777;display:flex;justify-content:space-between}
</style></head><body>
<div class="top"><img src="${logo}" alt="Cardboard Clinic"><small>Cardboard Clinic · Singapore<br>WhatsApp 9822 1113<br>Ref ${esc(c.ref)} · Agreement ${esc(a.agreement_version)}</small></div>
<hr class="rule"><hr class="rule2">
<h1>Indemnity and Consent Agreement</h1><p class="sub">Trading card care and restoration · <span class="stamp">${ready?'Verified by clinic':'Awaiting clinic verification'}</span></p>
<p>This Indemnity and Consent Agreement (the “Agreement”) is made and takes effect on <b>${esc(fmtD(a.created_at))}</b>.</p>
<div class="party"><b>BETWEEN:</b><div><b>CARDBOARD CLINIC</b>, a trading card care and restoration service operating in Singapore (the “Clinic”);</div></div>
<div class="party"><b>AND:</b><div><b>${esc(String(a.signer_name).toUpperCase())}</b>, signing as ${esc((a.signer_capacity||'Owner').toLowerCase())} of the card described below (the “Client”),</div></div>
<p>individually a “Party” and together the “Parties”.</p>
<h2>Recitals</h2>
<p>WHEREAS the Client wishes the Clinic to examine and carry out care or restoration work on the trading card described in the Schedule below (the “Card”); and</p>
<p>WHEREAS the Clinic is willing to carry out that work only on the terms of this Agreement, and the Client accepts the risks set out below;</p>
<p>NOW, THEREFORE, the Client acknowledges and agrees as follows:</p>
<h2>Schedule: the Card</h2>
<table>${row('Card',c.card_name)}${row('Set / number',[c.set_name,c.card_number].filter(Boolean).join(' · ')||'-')}${row('Clinic reference',c.ref)}${row('Treatments authorised',treat)}${row('Priority service',c.priority_service?'Yes (+S$75)':'No')}${row('Photo permission',a.marketing_consent?'Granted: anonymised before/after images may be published':'Not granted')}</table>
<h2>Terms</h2>
<ol>${CONSENT_POINTS.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
<p style="margin-top:14px">IN WITNESS WHEREOF, the Client has signed this Agreement electronically on the date shown below.</p>
<div class="sigs"><div class="sig"><div class="img">${a.signature_image?`<img src="${esc(a.signature_image)}" alt="Client signature">`:`<span class="typed">${esc(a.signer_name)}</span>`}</div><div class="l"><b>Client:</b> ${esc(a.signer_name)}<br><b>Capacity:</b> ${esc(a.signer_capacity||'Owner')}<br><b>Date:</b> ${esc(fmtDT(a.created_at))}</div></div>
<div class="sig"><div class="img">${ready?'<span class="typed">Cardboard Clinic</span>':''}</div><div class="l"><b>For the Clinic:</b> Cardboard Clinic<br><b>Verified:</b> ${ready?esc(fmtDT(a.admin_verified_at)):'Pending'}</div></div></div>
<footer><span>This Agreement covers card ${esc(c.ref)} only. New approval is required after material changes. Nothing in it excludes rights that cannot lawfully be excluded.</span><span>Cardboard Clinic</span></footer>
<script>window.onload=()=>setTimeout(()=>window.print(),400)<\/script></body></html>`;
const w=window.open('','_blank');if(!w){alert('Allow pop-ups to download this form.');return}w.document.write(html);w.document.close();w.focus()}
async function signCards(list,f){if(!list.length)throw Error('Tick at least one card.');for(const c of list){if(String(c.owner_email).toLowerCase()!==realEmail())throw Error('This card is not linked to your account.');if(caseConsent(c))throw Error(c.card_name+' already has a signed form.')}
const fd=new FormData(f);if(!CONSENT_POINTS.every((_,i)=>fd.has('ack'+i))||!fd.has('signature_confirm'))throw Error('Please confirm every mandatory acknowledgement and the signature.');const name=String(fd.get('signer_name')||'').trim();if(name.length<2)throw Error('Enter your full name.');const cv=f.querySelector('[data-sigpad]');const sig=cv&&cv._sig&&cv._sig.ink?sigImage(cv):null;if(!sig)throw Error('Please draw your signature in the box.');
const rows=list.map(c=>({case_id:c.id,agreement_version:CONSENT_VERSION,scope_snapshot:scopeSnapshot(c),signer_name:name,signer_capacity:String(fd.get('capacity')||'Owner'),marketing_consent:fd.has('marketing'),acknowledgements:CONSENT_POINTS.map((_,i)=>i+1),signature_image:sig}));
if(LIVE){let {data,error}=await db.from('case_consents').insert(rows).select();if(error&&/signature_image/.test(error.message||'')){({data,error}=await db.from('case_consents').insert(rows.map(({signature_image,...r})=>r)).select())}if(error)throw error;consents.unshift(...data)}else rows.forEach(r=>consents.unshift({...r,id:uid(),created_at:new Date().toISOString(),admin_verified_at:null}));persist();return list}
async function signConsent(f){const c=cases.find(x=>x.id===f.dataset.id);if(!c)throw Error('This card is not linked to your account.');await signCards([c],f);return c}
function signAllMarkup(todo){return `<section class="db-panel"><h3>Sign once for all your cards</h3><p class="in-hint">One signature covers every card you leave ticked. Each card still gets its own signed form on record.</p><form id="consentAllForm"><div class="pick-list">${todo.map(c=>`<label class="pick-row"><input type="checkbox" name="ids" value="${esc(c.id)}" checked><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)} · ${(c.treatment_codes||[]).map(t=>esc(treatment(t).label)).join(', ')||'Treatments to be confirmed by the clinic'}${c.priority_service?' · Priority (+S$75)':''}</small></span></label>`).join('')}</div>${consentFields(true)}<div id="consentMsg"></div></form></section>`}
async function verifyForms(list){const ids=list.map(a=>a.id);if(!ids.length)return;const stamp=new Date().toISOString();if(LIVE){const {data,error}=await db.from('case_consents').update({admin_verified_at:stamp,verified_by:user.id}).in('id',ids).is('admin_verified_at',null).select();if(error)throw error;(data||[]).forEach(r=>{const a=consents.find(x=>x.id===r.id);if(a)Object.assign(a,r)})}else list.forEach(a=>a.admin_verified_at=stamp);persist()}
async function verifyConsent(id){const c=cases.find(x=>x.id===id),a=c&&caseConsent(c);if(!a||a.admin_verified_at)throw Error('No unverified form for this card.');if(!confirm(`Verify the signed agreement for ${c.ref}? This confirms the signed card, scope, pricing and required acknowledgements.`))return;await verifyForms([a]);await openCase(id,'admin')}
async function deleteClient(email){const list=clientCards(email);if(!list.length)throw Error('No cards found for this client.');
const typed=prompt(`Delete ${email} and all ${list.length} of their card record(s)?\n\nThis permanently removes their cards, timelines, photos, videos and signed consent forms. It cannot be undone.\n\nType DELETE to confirm.`);if(typed===null)return false;if(typed.trim().toUpperCase()!=='DELETE')throw Error('Not deleted. You need to type DELETE to confirm.');
const ids=list.map(c=>c.id),paths=photos.filter(p=>ids.includes(p.case_id)&&p.storage_path).map(p=>p.storage_path);
if(LIVE){if(paths.length){await db.storage.from('case-media').remove(paths)}const {error}=await db.from('cards').delete().in('id',ids);if(error)throw error;const {data:left}=await db.from('cards').select('id').in('id',ids);if(left&&left.length)throw Error('The database did not allow the delete. Check you are signed in as staff.')}
cases=cases.filter(c=>!ids.includes(c.id));updates=updates.filter(u=>!ids.includes(u.case_id));photos=photos.filter(p=>!ids.includes(p.case_id));consents=consents.filter(a=>!ids.includes(a.case_id));decisions=decisions.filter(d=>!ids.includes(d.case_id));persist();renderQueue();return true}
function clientCards(email){return cases.filter(c=>String(c.owner_email).toLowerCase()===email)}
function toVerify(list){return list.filter(c=>!c.closed_at).map(caseConsent).filter(a=>a&&!a.admin_verified_at)}
async function verifyAll(email){const list=toVerify(clientCards(email));if(!list.length)throw Error('No signed forms waiting for this client.');if(!confirm(`Verify ${list.length} signed form${list.length>1?'s':''} for ${email}? This confirms each signed card, scope, pricing and the required acknowledgements.`))return 0;await verifyForms(list);return list.length}
async function bulkUpdate(form){const fd=new FormData(form),ids=fd.getAll('ids'),stage=fd.get('stage')?Number(fd.get('stage')):null,message=String(fd.get('message')||'').trim();if(!ids.length)throw Error('Tick at least one card.');if(!stage&&!message)throw Error('Pick a stage or write a note to add.');
let done=0;const skipped=[];for(const id of ids){const c=cases.find(x=>x.id===id);if(!c)continue;const target=stage||Number(c.stage);if(stage&&stage>=7&&!consentReady(c)){skipped.push(c.card_name);continue}
if(stage&&stage!==Number(c.stage)){if(LIVE){const {data,error}=await db.from('cards').update({stage}).eq('id',c.id).select().single();if(error)throw error;Object.assign(c,data)}else Object.assign(c,{stage,updated_at:new Date().toISOString()})}else if(!message)continue;
await addUpdate(c.id,target,message||'Stage changed by clinic staff.');done++}
persist();return `${done} card${done===1?'':'s'} updated.`+(skipped.length?` Skipped ${skipped.length} (${skipped.join(', ')}): payment and later stages need a signed and verified form first.`:'')}
function latestDecision(c){return decisions.filter(d=>d.case_id===c.id).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))[0]}
function timelineMarkup(c){const u=updates.filter(x=>x.case_id===c.id).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));return u.length?`<div class="timeline">${u.map(x=>`<div class="timeline-item"><b>${esc(STAGES[Number(x.stage)-1]||'Progress update')}</b><small>${date(x.created_at)}</small><div>${esc(x.message||'Status updated')}</div></div>`).join('')}</div>`:'<div class="empty">Treatment updates will be added by our team.</div>'}
function quoteMarkup(c,scope){const d=latestDecision(c),canDecide=scope==='portal'&&c.quote_status==='issued'&&c.quote_amount!=null&&!d;return `<div class="case-detail"><span class="eyebrow">Proposed Treatment & Quotation</span><div class="case-info" style="margin-top:12px"><div><span>Current card value</span><b>${money(c.market_value||0)}</b></div><div><span>Quote</span><b>${c.quote_amount!=null?money(c.quote_amount):'Pending diagnosis'}</b></div><div><span>Queue</span><b>${c.priority_service?'Priority requested / staff-assigned':'Standard'}</b></div><div><span>Quote status</span><b>${d?('Client '+d.decision):esc(c.quote_status||'Pending')}</b></div></div><div style="margin-top:16px"><small>Assigned treatments</small><div>${(c.treatment_codes||[]).map(x=>`<span class="tag" style="margin-right:6px;margin-top:7px">${esc(treatment(x).label)}</span>`).join('')||'None assigned'}</div></div>${c.quote_notes?`<p style="font-size:12px;margin-top:13px">${esc(c.quote_notes)}</p>`:''}${canDecide?`<div class="note" style="margin-top:15px"><strong>Consent:</strong> I understand this is an optional treatment, that physical results are uncertain, and grading companies may reject restored or altered cards. I approve the quoted scope and price only. </div><div class="actions"><span class="statusline">To approve, complete the detailed per-card Consent &amp; Authorisation form below.</span><button class="btn ghost small" data-decision="decline" data-case="${esc(c.id)}">Decline Quote</button></div>`:''}${d?`<p style="font-size:12px;margin-top:12px">Client decision logged ${date(d.created_at)}. Staff confirmation may follow.</p>`:''}</div>`}
async function photoMarkup(c,scope){const casePhotos=photos.filter(x=>x.case_id===c.id);if(!casePhotos.length)return '<div class="empty">Photos and videos will appear here when uploaded by the clinic.</div>';const tiles=await Promise.all(casePhotos.map(async p=>{let url='';if(LIVE){const x=await db.storage.from('case-media').createSignedUrl(p.storage_path,600);url=x.data?.signedUrl||''}else url=p.preview_url||'';const cap=`<small style="display:block;padding:7px">${esc(p.phase||'Assessment')}${isVideoPath(p.storage_path||p.preview_url)?' video':''} · ${date(p.created_at)}</small>`;return !url?'':isVideoPath(p.storage_path||p.preview_url)?`<div class="photo-video"><video src="${esc(url)}" controls playsinline preload="metadata"></video>${cap}</div>`:`<a href="${esc(url)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(url)}" alt="${esc(p.phase||'Card photo')}">${cap}</a>`}));return `<div class="photo-grid">${tiles.join('')}</div>`}
async function openCase(id,scope){const c=cases.find(x=>x.id===id);if(!c)return;activeCaseId=id;const dest=$(scope==='portal'?'#portalDetails':'#adminCaseDetails');if(!dest)return;dest.innerHTML=`<div class="panel-title"><div><span class="case-id">${esc(c.ref)}</span><h3 style="margin:5px 0">${esc(c.card_name)}</h3></div><span class="tag">${esc(STAGES[Number(c.stage)-1])}</span></div><p style="font-size:12px">${esc(c.set_name||'')}${c.card_number?' · #'+esc(c.card_number):''}${c.card_year?' · '+esc(c.card_year):''}</p>${scope==='admin'?`<button class="db-clientlink" data-client="${esc(String(c.owner_email).toLowerCase())}"><span><b>${esc(c.client_name||c.owner_email)}</b><small>${esc(c.owner_email)} · ${clientCards(String(c.owner_email).toLowerCase()).length} card(s) on this account</small></span><i>View client ›</i></button>`:''}<h4 style="margin-bottom:5px">Recovery Tracking</h4>${stageMarkup(c)}${consentMarkup(c,scope)}<h4 style="margin:24px 0 5px">Treatment Timeline</h4>${timelineMarkup(c)}<h4 style="margin:18px 0 6px">Photos &amp; videos</h4><div id="photoSlot">Loading photos…</div>${scope==='admin'?adminCaseControls(c):''}`;dest.querySelector('#photoSlot').innerHTML=await photoMarkup(c,scope)}
function adminCaseControls(c){return `<div class="divider"></div><h4>Update Card record</h4><form id="updateCase" data-id="${esc(c.id)}"><div class="form-grid"><label class="field"><span>Stage</span><select name="stage">${STAGES.map((s,i)=>`<option value="${i+1}" ${Number(c.stage)===i+1?'selected':''}>${i+1}. ${esc(s)}</option>`).join('')}</select></label><label class="field"><span>Verified raw-card value (S$)</span><input name="market_value" type="number" min="0" step=".01" value="${Number(c.market_value)||0}"></label><label class="check-label span2" style="display:flex;gap:10px;align-items:center"><input name="priority_service" type="checkbox" ${c.priority_service?'checked':''}> Priority Queue enabled (+ S$75 / card)</label><label class="field span2"><span>Progress note (added to timeline)</span><textarea name="message" placeholder="e.g. Surface inspection complete, awaiting approval"></textarea></label></div><div class="actions"><button class="btn gold small" type="submit">Save Case Update</button><button class="btn ghost small" type="button" data-close-case="${esc(c.id)}">${c.closed_at?'Reopen Case':'Mark Returned / Close Case'}</button></div><div id="updateMsg"></div></form><div class="divider"></div><h4>Upload photos or videos</h4><form id="uploadPhotos" data-id="${esc(c.id)}"><div class="form-grid"><label class="field"><span>Photo stage</span><select name="phase"><option value="before">Before / Intake</option><option value="during">During Treatment</option><option value="after">After / Final</option></select></label><label class="field"><span>Photos or videos</span><input name="images" type="file" accept="${MEDIA_ACCEPT}" multiple required></label></div><p class="statusline">Photos up to 8 MB, videos (MP4, MOV, WebM) up to 50 MB. Files stay private; only staff and the card's owner can open them.</p><button class="btn ghost small" style="margin-top:12px" type="submit">Upload</button><div id="uploadMsg"></div></form>`}
function staffQueues(){const live=cases.filter(c=>!c.closed_at);const q=(t,f)=>({t,list:live.filter(f)});return [
 q('Waiting for client to sign',c=>!caseConsent(c)),
 q('Signed form to verify',c=>{const a=caseConsent(c);return a&&!a.admin_verified_at}),
 q('Awaiting payment',c=>consentReady(c)&&Number(c.stage)<7),
 q('In treatment',c=>Number(c.stage)>=7&&Number(c.stage)<=11),
 q('Ready to return',c=>Number(c.stage)>=12)]}
function renderAdmin(){const root=$('#adminContent');if(!(isStaff||demoActor?.staff)){root.innerHTML=loginMarkup('admin');return}
const qs=staffQueues();const urgent=qs[1].list.length+qs[2].list.length;
const side=`<span class="db-group">Daily work</span><nav class="db-navs">${navItem('data-admin-tab','overview','Overview',adminTab==='overview',urgent||'')}${navItem('data-admin-tab','cards','Cards',adminTab==='cases'||adminTab==='cards',cases.filter(c=>!c.closed_at).length||'')}${navItem('data-admin-tab','intake','Register cards',adminTab==='intake')}${navItem('data-admin-tab','clients','Clients',adminTab==='clients'||adminTab==='client')}</nav><span class="db-group">Website</span><nav class="db-navs">${navItem('data-admin-tab','pricing','Pricing',adminTab==='pricing')}${navItem('data-admin-tab','capacity','Queue & reviews',adminTab==='capacity')}${navItem('data-admin-tab','portfolio','Portfolio',adminTab==='portfolio')}</nav>`;
root.innerHTML=shell(side,'<div id="adminWorkspace"></div>',realEmail()||'Staff');renderAdminTab()}

function renderAdminTab(){const x=$('#adminWorkspace');if(!x)return;
if(adminTab==='cases')adminTab='cards';
if(adminTab==='overview'){const qs=staffQueues();x.innerHTML=`<header class="db-head"><span class="db-eyebrow">Overview</span><h1>Today at the clinic</h1><p>Everything waiting on you or a client, in workflow order.</p></header>
<div class="db-kpis"><div><strong>${cases.filter(c=>!c.closed_at).length}</strong><span>Active cards</span></div><div><strong>${qs[0].list.length}</strong><span>Waiting on clients</span></div><div class="${qs[1].list.length+qs[2].list.length?'warn':''}"><strong>${qs[1].list.length+qs[2].list.length}</strong><span>Waiting on you</span></div><div><strong>${cases.filter(c=>!!c.closed_at).length}</strong><span>Returned</span></div></div>
<div class="db-board">${qs.map(g=>`<section class="db-panel"><h3>${g.t}<b>${g.list.length}</b></h3>${g.list.length?g.list.map(c=>`<button class="db-row" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.client_name||c.owner_email)} · ${esc(c.ref)}</small></span><i>›</i></button>`).join(''):'<p class="db-empty">None</p>'}</section>`).join('')}</div>`;return}
if(adminTab==='clients'){const by={};cases.forEach(c=>{const k=String(c.owner_email).toLowerCase();(by[k]=by[k]||{name:c.client_name,email:k,list:[]}).list.push(c)});const rows=Object.values(by).sort((a,b)=>b.list.length-a.list.length);
x.innerHTML=`<header class="db-head"><span class="db-eyebrow">Clients</span><h1>Everyone you've worked with</h1><p>One client is one email. Open a client to see and update all of their cards together.</p></header><section class="db-panel">${rows.length?`<div class="db-table"><div class="db-tr db-th"><span>Client</span><span>Cards</span><span>In progress</span><span></span></div>${rows.map(r=>`<button class="db-tr" data-client="${esc(r.email)}"><span><b>${esc(r.name||'—')}</b><small>${esc(r.email)}</small></span><span>${r.list.length}</span><span>${r.list.filter(c=>!c.closed_at).length}</span><i>›</i></button>`).join('')}</div>`:'<p class="db-empty">Clients appear here once you register their first card.</p>'}</section>`;return}
if(adminTab==='client'){const list=clientCards(caseEmail);if(!list.length){adminTab='clients';renderAdminTab();return}
const open=list.filter(c=>!c.closed_at),shut=list.filter(c=>c.closed_at),unsigned=open.filter(c=>!caseConsent(c)),tv=toVerify(list),name=list.find(c=>c.client_name)?.client_name||'';
const state=c=>{const a=caseConsent(c);return !a?'<span class="db-chip warn">Not signed</span>':a.admin_verified_at?'<span class="db-chip done">Form verified</span>':'<span class="db-chip warn">Signed · verify</span>'};
x.innerHTML=`<header class="db-head"><button class="db-back" data-admin-tab="clients">‹ All clients</button><span class="db-eyebrow">Client</span><h1>${esc(name||caseEmail)}</h1><p>${esc(caseEmail)} · one login for all of their cards</p></header>
${flash?`<div class="db-flash">${esc(flash)}</div>`:''}
<div class="db-kpis"><div><strong>${list.length}</strong><span>Cards</span></div><div><strong>${open.length}</strong><span>In progress</span></div><div class="${unsigned.length?'warn':''}"><strong>${unsigned.length}</strong><span>Waiting for them to sign</span></div><div class="${tv.length?'warn':''}"><strong>${tv.length}</strong><span>Signed forms to verify</span></div></div>
<div class="db-acts"><button class="btn gold small" data-intake-for="${esc(caseEmail)}">+ Add cards for this client</button><button class="btn ghost small db-danger" data-delete-client="${esc(caseEmail)}">Delete client</button>${tv.length?`<button class="btn ghost small" data-verify-all="${esc(caseEmail)}">Verify all ${tv.length} signed form${tv.length>1?'s':''}</button>`:''}</div>
<section class="db-panel"><h3>Cards in progress<b>${open.length}</b></h3>${open.length?`<form id="bulkUpdate"><label class="pick-all"><input type="checkbox" id="pickAll" checked> Select all</label><div class="pick-list">${open.map(c=>`<div class="pick-row"><input type="checkbox" name="ids" value="${esc(c.id)}" checked aria-label="Select ${esc(c.card_name)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)}</small></span>${state(c)}${stageChip(c)}<button type="button" class="pick-open" data-goto-case="${esc(c.id)}">Open ›</button></div>`).join('')}</div>
<div class="form-grid" style="margin-top:16px"><label class="field"><span>Move ticked cards to</span><select name="stage"><option value="">Keep current stage</option>${STAGES.map((s,i)=>`<option value="${i+1}">${i+1}. ${esc(s)}</option>`).join('')}</select></label><label class="field"><span>Note for the client (added to each card's timeline)</span><input name="message" placeholder="e.g. All cards received and photographed"></label></div>
<div class="actions"><button class="btn gold small" type="submit">Update ticked cards</button></div><div id="bulkMsg"></div></form>`:'<p class="db-empty">No cards in progress.</p>'}</section>
${shut.length?`<section class="db-panel"><h3>Returned<b>${shut.length}</b></h3>${shut.map(c=>`<button class="db-row" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.ref)}</small></span>${stageChip(c)}<i>›</i></button>`).join('')}</section>`:''}`;flash='';return}
if(adminTab==='cards'){const filt=c=>(caseFilter==='open'?!c.closed_at:caseFilter==='closed'?!!c.closed_at:true)&&(!caseEmail||String(c.owner_email).toLowerCase()===caseEmail);const list=cases.filter(filt);
x.innerHTML=`<header class="db-head"><span class="db-eyebrow">Cards</span><h1>Card records</h1><p>Open a card to verify its form, move its stage, and add notes and photos.</p></header>
<div class="db-filters">${[['open','In progress'],['all','All'],['closed','Returned']].map(([k,l])=>`<button class="db-pill ${caseFilter===k?'active':''}" data-case-filter="${k}">${l}</button>`).join('')}${caseEmail?`<button class="db-pill active" data-client="">${esc(caseEmail)} ✕</button>`:''}<input id="caseSearch" class="db-search" placeholder="Search reference, card or email"></div>
<div class="db-split"><section class="db-panel db-list" id="adminCaseList">${list.length?list.map(c=>`<button class="db-row ${c.id===activeCaseId?'active':''}" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.client_name||c.owner_email)} · ${esc(c.ref)}</small></span>${stageChip(c)}</button>`).join(''):'<p class="db-empty">No cards here yet.</p>'}</section><section class="db-panel" id="adminCaseDetails"><p class="db-empty">Select a card on the left.</p></section></div>`;
if(activeCaseId&&cases.some(c=>c.id===activeCaseId))openCase(activeCaseId,'admin');return}
if(false){x.innerHTML=`<div class="kpis"><div class="kpi"><strong>${cases.filter(c=>!c.closed_at).length}</strong><span>Active Cards</span></div><div class="kpi"><strong>${cases.filter(c=>c.quote_status==='issued').length}</strong><span>Quotes Issued</span></div><div class="kpi"><strong>${cases.filter(c=>!!c.closed_at).length}</strong><span>Closed Cases</span></div></div><div class="two-col"><div class="panel"><h3>All card records</h3><label class="field"><span>Find by reference, card or email</span><input id="caseSearch" placeholder="Search cases…"></label><div class="case-list" id="adminCaseList" style="margin-top:14px">${cases.length?cases.map(c=>caseCard(c,'admin')).join(''):'<div class="empty">No cases created yet.</div>'}</div></div><div class="panel" id="adminCaseDetails"><h3>Card case</h3><div class="empty">Select a card record to view or update its stage, quote and images.</div></div></div>`;if(activeCaseId&&cases.some(c=>c.id===activeCaseId))openCase(activeCaseId,'admin');return}
if(adminTab==='intake'){const by={};cases.forEach(c=>{const k=String(c.owner_email).toLowerCase();if(!by[k])by[k]=c.client_name||''});const pre=intakeEmail;intakeEmail='';
x.innerHTML=`<header class="db-head"><span class="db-eyebrow">Register cards</span><h1>New cards from a client</h1><p>Enter the client once, then add every card they sent. All of their cards sit under one login, their email.</p></header>
<form id="intakeForm"><section class="db-panel"><h3>1 · Client</h3><div class="form-grid"><label class="field"><span>Client email * (their login)</span><input type="email" name="owner_email" id="intakeEmail" list="clientEmails" required autocomplete="off" value="${esc(pre)}"></label><label class="field"><span>Client name *</span><input name="client_name" id="intakeName" required value="${esc(by[pre]||'')}"></label></div><datalist id="clientEmails">${Object.keys(by).map(k=>`<option value="${esc(k)}">${esc(by[k])}</option>`).join('')}</datalist><p class="in-hint" id="intakeHint">${pre?`Existing client with ${clientCards(pre).length} card(s). New cards are added to the same account.`:'Type an email. Existing clients are suggested, and their name fills in.'}</p></section>
<section class="db-panel"><h3>2 · Cards<b id="intakeCount">1 card</b></h3><div id="intakeCards">${intakeCard()}</div><button type="button" class="btn ghost small" id="addIntakeCard">+ Add another card</button></section>
<section class="db-panel"><h3>3 · Starting stage</h3><div class="form-grid"><label class="field"><span>All cards start at</span><select name="stage">${STAGES.slice(0,6).map((s,i)=>`<option value="${i+1}">${i+1}. ${esc(s)}</option>`).join('')}</select></label></div><div class="actions"><button type="submit" class="btn gold" id="intakeSubmit">Register 1 card ›</button></div><div id="intakeMsg"></div></section></form>`;return}
if(adminTab==='pricing'){x.innerHTML=`<div class="panel"><span class="eyebrow">Staff-Managed Public Rates</span><h3 style="margin:8px 0">Published Treatments & Base Rates</h3><p style="font-size:13px">Changes here update the public price list and estimator. Value-based multipliers apply to structural treatments only. Editing records does not automatically alter previously issued customer quotations.</p><div id="adminPriceRows">${prices.map(p=>`<div class="price-edit-row"><label>${esc(p.label)}<small style="display:block;color:#878d84">${p.category==='restore'?'Structural / value-scaled':'Flat-rate'}</small></label><input id="price_${esc(p.code)}" type="number" min="0" step=".01" value="${Number(p.base)}" aria-label="Base price for ${esc(p.label)}"><button data-save-price="${esc(p.code)}">Save</button></div>`).join('')}</div><div class="divider"></div><h3>Market Value Bands</h3><p style="font-size:12px">High-value cards at or above S$5,000 are custom-quoted. These multipliers are suggested launch defaults and can be reviewed later.</p>${tiers.map(t=>`<div class="price-edit-row"><label>${esc(t.label)}</label><div>${t.multiplier==null?'Custom quote':Number(t.multiplier).toFixed(2)+'×'}</div><span class="tag">${t.multiplier==null?'Review':'Active'}</span></div>`).join('')}<div id="pricingMsg"></div></div>`;return}
if(adminTab==='portfolio'){x.innerHTML=portfolioAdmin();return}
 if(adminTab==='capacity'){x.innerHTML=`<div class="two-col"><div class="panel"><span class="eyebrow">Queue Settings</span><h3 style="margin:9px 0">Active Workload</h3><p style="font-size:13px">The public queue count is derived from open card cases; capacity and weekly processing pace can be changed here.</p><form id="settingsForm"><label class="field"><span>Maximum active cards</span><input name="capacity" type="number" value="${Number(settings.capacity)}" min="1" max="1000" required></label><label class="field"><span>Estimated cards handled weekly</span><input name="weekly_rate" type="number" value="${Number(settings.weekly_rate)}" min="1" max="200" required></label><button class="btn gold small" style="margin-top:18px">Update Public Capacity</button><div id="settingsMsg"></div></form></div><div class="panel"><span class="eyebrow">Curated Testimonials</span><h3 style="margin:9px 0">Publish a Past Review</h3><p style="font-size:13px">Only post an authentic review already received from a real client, with their permission to publish.</p><form id="reviewForm"><label class="field"><span>Public display name *</span><input name="display_name" required></label><label class="field"><span>Review source *</span><input name="review_source" required placeholder="Google / email / existing client"></label><label class="field"><span>Review text *</span><textarea name="review_text" required></textarea></label><label style="font-size:12px;display:flex;gap:9px;margin-top:11px"><input name="permission" type="checkbox" required> I confirm this review is genuine and permission was obtained.</label><button class="btn ghost small" style="margin-top:17px" type="submit">Publish Existing Review</button><div id="reviewMsg"></div></form></div></div><div class="panel top-gap"><h3>Published Reviews</h3>${reviews.filter(r=>r.is_published).map(r=>`<div class="case-row"><div><b>${esc(r.display_name)}</b><p>${esc(r.review_text)}</p></div><button class="btn ghost small" data-unpublish="${esc(r.id)}">Unpublish</button></div>`).join('')||'<div class="empty">No approved past reviews published yet.</div>'}</div>`;return}}
function intakeCard(){return `<fieldset class="in-card" data-card><div class="in-card-top"><strong data-card-n>Card 1</strong><button type="button" class="in-remove" data-remove-card>Remove</button></div>
<div class="form-grid"><label class="field"><span>Card name *</span><input name="card_name" required placeholder="e.g. Charizard"></label><label class="field"><span>Verified current ungraded value (S$) *</span><input name="market_value" type="number" value="0" min="0" step=".01" required></label></div>
<strong class="in-sub">Affected areas / proposed treatments</strong><div class="checkbox-grid">${prices.filter(p=>p.active!==false&&p.code!=='assessment'&&p.code!=='report').map(p=>`<label class="check-label"><input type="checkbox" name="treatments" value="${esc(p.code)}">${esc(p.label)}</label>`).join('')}</div>
<label class="check-label in-prio"><input type="checkbox" name="priority_service"> Priority queue (+ S$75 for this card)</label>
<label class="field"><span>Photos or videos (front, back, close-ups)</span><input type="file" name="images" accept="${MEDIA_ACCEPT}" multiple></label>
<details class="in-more"><summary>More details (set, number, notes, quote)</summary><div class="form-grid"><label class="field"><span>Set / series</span><input name="set_name" placeholder="e.g. Base Set"></label><label class="field"><span>Collector / set number</span><input name="card_number"></label><label class="field"><span>Card year</span><input name="card_year"></label><label class="field"><span>Client-declared value (S$)</span><input name="declared_value" type="number" min="0" step=".01"></label><label class="field"><span>Quote amount (S$)</span><input name="quote_amount" type="number" min="0" step=".01"></label><div class="field"><span>&nbsp;</span><button type="button" class="btn ghost small" data-suggest-quote>Calculate indicative quote</button></div><label class="field span2"><span>Pre-assessment findings</span><textarea name="notes" placeholder="Front/back defects, location, severity, grading risks..."></textarea></label><label class="field span2"><span>Quotation conditions</span><textarea name="quote_notes" placeholder="Scope of work, damage limitations..."></textarea></label></div><small class="in-quote-msg" data-quote-msg></small></details></fieldset>`}
function intakeRenumber(){const bs=[...document.querySelectorAll('#intakeCards [data-card]')];bs.forEach((b,i)=>{b.querySelector('[data-card-n]').textContent='Card '+(i+1);b.querySelector('[data-remove-card]').hidden=bs.length<2});const n=bs.length,t=n+' card'+(n>1?'s':'');const cnt=$('#intakeCount'),sub=$('#intakeSubmit');if(cnt)cnt.textContent=t;if(sub)sub.textContent='Register '+t+' ›'}
async function makeCases(form){const fd=new FormData(form),email=String(fd.get('owner_email')).trim().toLowerCase(),name=String(fd.get('client_name')).trim(),stage=Math.min(6,Number(fd.get('stage')||1));if(!email||!name)throw Error('Enter the client email and name.');
const blocks=[...form.querySelectorAll('[data-card]')];if(!blocks.length)throw Error('Add at least one card.');const made=[];
try{for(const b of blocks){const v=n=>b.querySelector(`[name=${n}]`).value;const obj={ref:'CC-'+new Date().toISOString().slice(2,10).replaceAll('-','')+'-'+Math.floor(Math.random()*9000+1000),client_name:name,owner_email:email,card_name:v('card_name').trim(),set_name:v('set_name'),card_number:v('card_number'),card_year:v('card_year'),declared_value:Number(v('declared_value')||0),market_value:Number(v('market_value')||0),treatment_codes:[...b.querySelectorAll('[name=treatments]:checked')].map(x=>x.value),priority_service:b.querySelector('[name=priority_service]').checked,quote_amount:v('quote_amount')?Number(v('quote_amount')):null,quote_status:'pending',stage,quote_notes:v('quote_notes'),notes:v('notes'),closed_at:null};
let created;if(LIVE){const {data,error}=await db.from('cards').insert(obj).select().single();if(error)throw error;created=data}else created={id:uid(),...obj,created_at:new Date().toISOString(),updated_at:new Date().toISOString()};cases.unshift(created);made.push(created);b.remove();
await addUpdate(created.id,created.stage,'Case registered by clinic staff.');const files=[...b.querySelector('[name=images]').files];if(files.length)await uploadPhotoFiles(created.id,'before',files)}}
catch(err){intakeRenumber();persist();renderQueue();if(made.length)throw Error(`${made.length} card${made.length>1?'s were':' was'} registered, then this stopped: ${err.message} The cards still on screen were not saved; fix and submit again.`);throw err}
persist();renderQueue();return {email,name,made}}
async function addUpdate(id,stage,message){const u={case_id:id,stage:Number(stage),message:message||'Status updated'};if(LIVE){const {data,error}=await db.from('case_updates').insert(u).select().single();if(error)throw error;updates.unshift(data)}else{updates.unshift({...u,id:uid(),created_at:new Date().toISOString()});persist()}}
const VIDEO_TYPES={'video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm'},IMAGE_TYPES={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
const MEDIA_ACCEPT='image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif,video/mp4,video/quicktime,video/webm';
const isVideoPath=p=>/\.(mp4|mov|webm)$/i.test(String(p||''))||/^data:video\//.test(String(p||''));
// read the whole file first so an empty or unreadable file (e.g. not yet downloaded from iCloud) is caught instead of saved as a blank upload
async function fileBlob(file){let buf;try{buf=await file.arrayBuffer()}catch(e){throw Error(`${file.name} could not be read. Save it to your device first, then try again.`)}if(!buf.byteLength)throw Error(`${file.name} is empty (0 bytes). Save it to your device first, then try again.`);return new Blob([buf],{type:file.type})}
async function uploadPhotoFiles(caseId,phase,files){for(let file of files){if(isHeic(file))file=new File([await webPhoto(file,file.name)],file.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'});const vid=VIDEO_TYPES[file.type],img=IMAGE_TYPES[file.type];if(!vid&&!img)throw Error(`${file.name}: only JPEG, PNG or WebP photos and MP4, MOV or WebM videos can be uploaded.`);if(img&&file.size>8*1024*1024)throw Error(`${file.name}: photos must be under 8 MB.`);if(vid&&file.size>50*1024*1024)throw Error(`${file.name}: videos must be under 50 MB. Trim it or record at a lower quality.`);const blob=await fileBlob(file);if(LIVE){const ext=vid||img,path=`${caseId}/${uid()}.${ext}`;const {error:upErr}=await db.storage.from('case-media').upload(path,blob,{contentType:file.type,upsert:false});if(upErr)throw upErr;const p={case_id:caseId,phase,storage_path:path};const {data,error}=await db.from('case_photos').insert(p).select().single();if(error)throw error;photos.unshift(data)}else{const url=await new Promise((res,rej)=>{const rd=new FileReader();rd.onload=()=>res(rd.result);rd.onerror=()=>rej(Error('Unable to preview image'));rd.readAsDataURL(file)});photos.unshift({id:uid(),case_id:caseId,phase,preview_url:url,created_at:new Date().toISOString()})}}persist()}
async function updateCase(form){const c=cases.find(x=>x.id===form.dataset.id);if(!c)throw Error('Case not found');const fd=new FormData(form);const change={stage:Number(fd.get('stage')),quote_status:fd.get('quote_status')||c.quote_status||'pending',priority_service:fd.has('priority_service'),market_value:fd.has('market_value')?Number(fd.get('market_value')||0):Number(c.market_value||0),quote_amount:fd.has('quote_amount')?(fd.get('quote_amount')?Number(fd.get('quote_amount')):null):c.quote_amount??null,quote_notes:fd.has('quote_notes')?String(fd.get('quote_notes')||''):String(c.quote_notes||'')};if(Number(change.stage)>=7&&!consentReady(c))throw Error('Payment and later stages need a signed and staff-verified consent form for this card.');const message=String(fd.get('message')||'').trim(),stageChange=Number(c.stage)!==change.stage;
if(LIVE){const {data,error}=await db.from('cards').update(change).eq('id',c.id).select().single();if(error)throw error;Object.assign(c,data)}else Object.assign(c,change,{updated_at:new Date().toISOString()});if(message||stageChange)await addUpdate(c.id,c.stage,message||'Stage changed by clinic staff.');persist();return c}
async function makeDecision(id,decision){const c=cases.find(x=>x.id===id);if(!c||String(c.owner_email).toLowerCase()!==realEmail())throw Error('This card is not linked to the signed-in customer.');if(c.quote_status!=='issued')throw Error('The quote is not currently open for approval.');if(latestDecision(c))throw Error('A decision has already been recorded.');const r={case_id:id,decision};if(LIVE){const {data,error}=await db.from('quote_decisions').insert(r).select().single();if(error)throw error;decisions.unshift(data)}else decisions.unshift({...r,id:uid(),created_at:new Date().toISOString()});persist()}
async function loadLive(){const {data:{session}}=await db.auth.getSession();user=session?.user||null;await checkStaff();await refreshPublic();if(user)await refreshCases()}
function bind(){window.addEventListener('hashchange',route);$('#calcValue').addEventListener('input',calc);$('#calcPriority').addEventListener('change',calc);$('#calcTreatments').addEventListener('change',calc);
document.addEventListener('click',async e=>{const am=e.target.closest('[data-authmode]');if(am){e.preventDefault();authFlipTo(am.dataset.authmode);return}const link=e.target.closest('[data-view]');if(link){$('#navlinks').classList.remove('open')}
const demo=e.target.closest('#portalDemo,#adminDemo');if(demo){const k=demo.id==='portalDemo'?'portal':'admin';demoActor=k==='portal'?{email:'collector@example.com'}:{email:'collector@example.com',staff:true};k==='portal'?renderPortal():renderAdmin();return}
if(e.target.closest('[data-signout]')){await signOut();return}
const tab=e.target.closest('[data-admin-tab]');if(tab){adminTab=tab.dataset.adminTab;activeCaseId=null;caseEmail='';renderAdmin();return}
const addC=e.target.closest('#addIntakeCard');if(addC){$('#intakeCards').insertAdjacentHTML('beforeend',intakeCard());intakeRenumber();const nb=$('#intakeCards').lastElementChild;nb.querySelector('[name=card_name]').focus();return}
const rmC=e.target.closest('[data-remove-card]');if(rmC){rmC.closest('[data-card]').remove();intakeRenumber();return}
const forC=e.target.closest('[data-intake-for]');if(forC){intakeEmail=forC.dataset.intakeFor;adminTab='intake';renderAdmin();window.scrollTo({top:0});return}
const delC=e.target.closest('[data-delete-client]');if(delC){delC.disabled=true;try{if(await deleteClient(delC.dataset.deleteClient)){caseEmail='';adminTab='clients';activeCaseId=null;renderAdmin();if(LIVE)await refreshPublic()}}catch(err){alert(err.message)}finally{delC.disabled=false}return}
const vAll=e.target.closest('[data-verify-all]');if(vAll){vAll.disabled=true;try{const n=await verifyAll(vAll.dataset.verifyAll);if(n){flash=`${n} signed form${n>1?'s':''} verified. Those cards can now move to payment.`;renderAdmin()}}catch(err){alert(err.message)}finally{vAll.disabled=false}return}
const sq=e.target.closest('[data-suggest-quote]');if(sq){const b=sq.closest('[data-card]'),msg=b.querySelector('[data-quote-msg]');const cs=[...b.querySelectorAll('[name=treatments]:checked')].map(x=>x.value),v=Number(b.querySelector('[name=market_value]').value)||0;const base=estimateTreatments(cs,v);if(!cs.length){msg.textContent='Select at least one treatment first.';return}if(base==null){msg.textContent='High-value specialist case. Create a manual quote after assessment.';return}const n=base+(b.querySelector('[name=priority_service]').checked?75:0);b.querySelector('[name=quote_amount]').value=n;msg.textContent='Indicative total '+money(n)+', including any priority fee.';return}
const ptab=e.target.closest('[data-portal-tab]');if(ptab){portalTab=ptab.dataset.portalTab;renderPortal();window.scrollTo({top:0});return}
const cf=e.target.closest('[data-case-filter]');if(cf){caseFilter=cf.dataset.caseFilter;renderAdminTab();return}
const cl=e.target.closest('[data-client]');if(cl){caseEmail=cl.dataset.client;caseFilter='all';adminTab=caseEmail?'client':'cards';activeCaseId=null;renderAdmin();window.scrollTo({top:0});return}
const go=e.target.closest('[data-goto-case]');if(go){activeCaseId=go.dataset.gotoCase;if(location.hash==='#portal'){portalTab='cards';renderPortal()}else{adminTab='cards';renderAdmin()}if(innerWidth<900)setTimeout(()=>document.getElementById(location.hash==='#portal'?'portalDetails':'adminCaseDetails')?.scrollIntoView({behavior:'smooth'}),80);return}
const verify=e.target.closest('[data-verify-consent]');if(verify){try{await verifyConsent(verify.dataset.verifyConsent)}catch(err){alert(err.message)}return}
const printBtn=e.target.closest('[data-print-consent]');if(printBtn){const c=cases.find(x=>x.id===printBtn.dataset.printConsent);if(c)printConsent(c);return}
const opened=e.target.closest('[data-open-case]');if(opened){openCase(opened.dataset.openCase,location.hash==='#portal'?'portal':'admin');return}
const quote=e.target.closest('[data-decision]');if(quote){const dec='declined';if(!confirm(`Record your decision: ${dec.toUpperCase()}? This confirms your response to the quoted treatment, not a guaranteed outcome.`))return;quote.disabled=true;try{await makeDecision(quote.dataset.case,dec);renderPortal()}catch(err){alert(err.message)}finally{quote.disabled=false}return}
const price=e.target.closest('[data-save-price]');if(price){const code=price.dataset.savePrice;const t=prices.find(x=>x.code===code),v=Number($(`#price_${code}`).value);if(!t||!Number.isFinite(v)||v<0){setMessage('#pricingMsg','Enter a valid non-negative rate.',true);return}price.disabled=true;try{if(LIVE){const {error}=await db.from('pricing_services').update({base:v}).eq('code',code);if(error)throw error}t.base=v;persist();renderPublic();setMessage('#pricingMsg',t.label+' updated successfully.')}catch(err){setMessage('#pricingMsg',err.message,true)}finally{price.disabled=false}return}
const close=e.target.closest('[data-close-case]');if(close){const c=cases.find(x=>x.id===close.dataset.closeCase);if(!c)return;if(!confirm(c.closed_at?'Reopen this case?':'Confirm the card is returned and the case can be closed?'))return;try{const stamp=c.closed_at?null:new Date().toISOString();if(LIVE){const {error}=await db.from('cards').update({closed_at:stamp}).eq('id',c.id);if(error)throw error}c.closed_at=stamp;persist();if(LIVE)await refreshPublic();renderAdmin();renderQueue();renderRestoredCount()}catch(err){alert(err.message)}return}
const rs=e.target.closest('[data-otp-resend]');if(rs){rs.disabled=true;try{await otpResend()}catch(err){setMessage('#portalLoginMsg',err.message,true)}finally{rs.disabled=false}return}
const delP=e.target.closest('[data-delete-portfolio]');if(delP){delP.disabled=true;try{if(await deletePortfolio(delP.dataset.deletePortfolio))renderAdmin()}catch(err){alert(err.message)}finally{delP.disabled=false}return}
const toggleP=e.target.closest('[data-toggle-portfolio]');if(toggleP){const p=portfolio.find(x=>String(x.id)===toggleP.dataset.togglePortfolio);if(!p)return;try{if(LIVE){const {error}=await db.from('restoration_portfolio').update({is_published:!p.is_published}).eq('id',p.id);if(error)throw error}p.is_published=!p.is_published;persist();renderPortfolio();renderAdmin()}catch(err){alert(err.message)}return}
 const unpub=e.target.closest('[data-unpublish]');if(unpub){const r=reviews.find(x=>String(x.id)===unpub.dataset.unpublish);if(!r)return;try{if(LIVE){const {error}=await db.from('client_reviews').update({is_published:false}).eq('id',r.id);if(error)throw error}r.is_published=false;persist();renderAdmin();renderReviews()}catch(err){alert(err.message)}return}
});
document.addEventListener('change',e=>{if(e.target?.id==='pickAll'){document.querySelectorAll('#bulkUpdate [name=ids]').forEach(x=>x.checked=e.target.checked)}});
document.addEventListener('input',e=>{if(e.target?.id==='intakeEmail'){const k=e.target.value.trim().toLowerCase(),list=clientCards(k),h=$('#intakeHint'),nm=$('#intakeName');if(list.length){const n=list.find(c=>c.client_name)?.client_name;if(n&&nm)nm.value=n;if(h)h.textContent=`Existing client with ${list.length} card(s). New cards are added to the same account.`}else if(h)h.textContent='New client. They sign up on the website with this email to see their cards.';return}
if(e.target?.id==='caseSearch'){const q=e.target.value.trim().toLowerCase();$('#adminCaseList').innerHTML=cases.filter(c=>[c.ref,c.card_name,c.owner_email,c.client_name].some(x=>String(x).toLowerCase().includes(q))).map(c=>`<button class="db-row" data-goto-case="${esc(c.id)}"><span><b>${esc(c.card_name)}</b><small>${esc(c.client_name||c.owner_email)} · ${esc(c.ref)}</small></span>${stageChip(c)}</button>`).join('')||'<div class="empty">No matching cases found.</div>'}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.id)return;const known=['portalLogin','adminLogin','intakeForm','updateCase','uploadPhotos','settingsForm','reviewForm','portfolioForm','historicalForm','consentForm','consentAllForm','bulkUpdate','portalSignup','portalReset','portalNewPassword','portalCode'];if(!known.includes(f.id))return;e.preventDefault();const submit=f.querySelector('[type=submit]');if(submit)submit.disabled=true;
try{if(f.id==='portalSignup'){await portalSignup(f);return}if(f.id==='portalReset'){if(!LIVE){setMessage('#portalLoginMsg','Accounts are opening soon. For an update on your card, WhatsApp us on 9822 1113.',true);return}await portalReset(f);return}if(f.id==='portalNewPassword'){await portalNewPassword(f);return}if(f.id==='portalCode'){await otpVerify(f);return}
if(f.id==='portalLogin'||f.id==='adminLogin'){await signIn(f.id==='portalLogin'?'portal':'admin',f);return}
if(f.id==='intakeForm'){const r=await makeCases(f);if(LIVE)await refreshPublic();renderPublic();const n=r.made.length;flash=`${n} card${n>1?'s':''} registered for ${r.name}. They log in with ${r.email} (or sign up with it, if new) and see every card in one place.`;caseEmail=r.email;adminTab='client';renderAdmin();window.scrollTo({top:0});return}
if(f.id==='consentAllForm'){const ids=new FormData(f).getAll('ids');const done=await signCards(cases.filter(c=>ids.includes(c.id)),f);flash=`Signed for ${done.length} card${done.length>1?'s':''}. The clinic will check the form${done.length>1?'s':''} and get in touch about payment.`;portalTab='actions';renderPortal();window.scrollTo({top:0});return}
if(f.id==='bulkUpdate'){flash=await bulkUpdate(f);renderAdmin();return}
if(f.id==='consentForm'){const c=await signConsent(f);await openCase(c.id,'portal');return}
if(f.id==='updateCase'){const c=await updateCase(f);renderAdmin();await openCase(c.id,'admin');setMessage('#updateMsg','Changes saved.');return}
if(f.id==='uploadPhotos'){const fd=new FormData(f);await uploadPhotoFiles(f.dataset.id,String(fd.get('phase')),[...f.images.files]);await openCase(f.dataset.id,'admin');setMessage('#uploadMsg','Uploaded.');return}
if(f.id==='settingsForm'){const obj={capacity:Math.max(1,Number(f.capacity.value)),weekly_rate:Math.max(1,Number(f.weekly_rate.value))};if(LIVE){const {error}=await db.from('clinic_settings').update(obj).eq('id',1);if(error)throw error}settings={...settings,...obj};persist();renderQueue();setMessage('#settingsMsg','Public queue settings updated.');return}
if(f.id==='historicalForm'){const n=Number(new FormData(f).get('historical_count'));if(!Number.isSafeInteger(n)||n<0)throw Error('Enter a non-negative whole number.');if(LIVE){const {error}=await db.from('clinic_settings').update({historical_completed:n}).eq('id',1);if(error)throw error}historicalCount=n;persist();renderRestoredCount();renderAdmin();setMessage('#historicalMsg','Starting counter saved.');return}
 if(f.id==='portfolioForm'){await publishPortfolio(f);renderAdmin();setMessage('#portfolioMsg','Published. It is now at the top of the Portfolio page.');return}
 if(f.id==='reviewForm'){if(!f.permission.checked)throw Error('Permission confirmation is required.');const obj={display_name:String(f.display_name.value).trim(),review_source:String(f.review_source.value).trim(),review_text:String(f.review_text.value).trim(),is_published:true};if(LIVE){const {data,error}=await db.from('client_reviews').insert(obj).select().single();if(error)throw error;reviews.unshift(data)}else reviews.unshift({...obj,id:uid(),created_at:new Date().toISOString()});persist();renderReviews();renderAdmin();setMessage('#reviewMsg','Review published.');return}
}catch(err){const place=f.id==='consentForm'||f.id==='consentAllForm'?'#consentMsg':f.id==='bulkUpdate'?'#bulkMsg':f.id==='intakeForm'?'#intakeMsg':f.id==='settingsForm'?'#settingsMsg':f.id==='historicalForm'?'#historicalMsg':f.id==='portfolioForm'?'#portfolioMsg':f.id==='reviewForm'?'#reviewMsg':f.id==='uploadPhotos'?'#uploadMsg':f.id==='updateCase'?'#updateMsg':['portalLogin','portalSignup','portalReset','portalNewPassword','portalCode'].includes(f.id)?'#portalLoginMsg':'#adminLoginMsg';setMessage(place,err.message||'Unable to save',true);const pm=document.querySelector(place);if(pm&&pm.scrollIntoView)pm.scrollIntoView({block:'center',behavior:'smooth'})}finally{if(submit)submit.disabled=false}})
}
async function init(){
  document.getElementById('year').textContent=new Date().getFullYear();
  $('#demoBanner').hidden=LIVE;
  $('#mobileNav').addEventListener('click',()=>{const x=$('#navlinks');x.classList.toggle('open');$('#mobileNav').setAttribute('aria-expanded',String(x.classList.contains('open')))});
  // The standalone portfolio shares navigation and published cases only.
  if ($('main#portfolioView')) {
    const target=document.getElementById(location.hash.slice(1));
    return loadPortfolioAtAnchor(false,target?.matches('.pf-case')?target:null);
  }
  bind();
if(LIVE){await loadLive();db.auth.onAuthStateChange((ev,s)=>{setTimeout(async()=>{if(ev==='PASSWORD_RECOVERY'){authMode='newpass';location.hash='#portal';route();renderPortal()}else if(ev==='SIGNED_OUT'){user=null;isStaff=false;cases=[];renderPortal();renderAdmin()}else if(ev==='SIGNED_IN'&&s?.user&&s.user.id!==user?.id){user=s.user;await checkStaff();await refreshCases();route()}},0)})}else renderPublic();
if(AUTH_BACK.ok||AUTH_BACK.err){if(AUTH_BACK.type==='recovery'&&user)authMode='newpass';history.replaceState(null,'',location.pathname+'#portal');}
route();
if(AUTH_BACK.err){authMode='signin';renderPortal();setMessage('#portalLoginMsg',/expired|invalid/i.test(AUTH_BACK.err+AUTH_BACK.code)?'That email link has expired or was already used. If you already confirmed, just sign in. Otherwise create your account again to get a new link.':'That email link did not work: '+AUTH_BACK.err,true)}
else if(AUTH_BACK.ok&&user&&authMode!=='newpass'){const f=$('#portalContent .db-head');if(f)f.insertAdjacentHTML('afterend','<div class="db-flash">Your email is confirmed and you are signed in.</div>')}}
init().catch(e=>{console.error(e);if($('#queueFootnote'))$('#queueFootnote').textContent='Unable to initialise clinic data. Check project configuration.'});
})();

;(() => {
  const form = document.getElementById('business-enquiry-form');
  if (!form) return;
  const status = form.querySelector('[role="status"]'), submit = form.querySelector('button');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const field = key => form.elements.namedItem(key).value.trim();
    if (submit.disabled || field('_honey') || !form.reportValidity()) return;
    if (!field('name') || !field('message')) { status.textContent='Please enter your name and question.'; return; }
    const tracked = window.btPartnerEvent;
    submit.disabled=true;
    status.textContent='Sending…';
    try {
      const response=await fetch('https://formsubmit.co/ajax/bentohjj@gmail.com',{
        method:'POST',referrerPolicy:'origin',credentials:'omit',
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({name:field('name'),email:field('email'),message:field('message'),
          _subject:'Cardboard Clinic website enquiry',_url:location.origin+location.pathname,_template:'table'}),
        signal:AbortSignal.timeout(25000)
      });
      const result=await response.json();
      if (/activat|confirm your email/i.test(result.message||'')) {
        status.textContent='Email enquiries are awaiting activation. Please contact us on WhatsApp.'; return;
      }
      if (!response.ok || String(result.success)!=='true') throw Error();
      status.textContent='Thank you. Your enquiry has been submitted. We’ll reply by email.';
      form.reset();
      if (tracked && tracked===window.btPartnerEvent) tracked('lead');
    } catch {
      status.textContent='We couldn’t confirm delivery. Please use WhatsApp instead.';
    } finally { submit.disabled=false; }
  });
})();
