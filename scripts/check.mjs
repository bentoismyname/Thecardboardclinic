import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync('app.js','utf8');
new vm.Script(source);
const nodes=new Map();const document={querySelector(sel){if(!nodes.has(sel))nodes.set(sel,{innerHTML:'',textContent:''});return nodes.get(sel);},querySelectorAll(){return []}};
const context={window:{},document,console,crypto:{randomUUID:()=> 'test-id'},localStorage:{getItem:()=>null,setItem(){}},FormData:class{constructor(form){this.fields=form.fields}get(key){return this.fields[key]??null}has(key){return !!this.fields[key]}}};
vm.createContext(context);
vm.runInContext(source.replace("init().catch(e=>", "window.test={showReviews:items=>{reviews=items;renderReviews()},loadPortfolioAtAnchor,priceFor,estimateTreatments,repairCostExample,applyRates:x=>prices=x,getRates:()=>prices,scopeSnapshot,caseConsent,consentReady,renderRestoredCount,updateCase,setCases:x=>cases=x,setConsents:x=>consents=x};return;init().catch(e=>"),context);
const t=context.window.test;
const unpublished={is_published:false,review_text:'private test content'};
t.showReviews([unpublished]);
assert.equal(nodes.get('#reviews').hidden,true);
assert.equal(nodes.get('#reviewList').innerHTML,'');
t.showReviews([unpublished,{is_published:true,display_name:'Test',review_text:'<example>'}]);
assert.equal(nodes.get('#reviews').hidden,false);
assert.match(nodes.get('#reviewList').innerHTML,/&lt;example&gt;/);
assert.doesNotMatch(nodes.get('#reviewList').innerHTML,/private test content/);
t.showReviews([]);
assert.equal(nodes.get('#reviews').hidden,true);
assert.equal(t.priceFor('dent',199.99),50);assert.equal(t.priceFor('dent',200),60);assert.equal(t.priceFor('dent',1000),75);assert.equal(t.priceFor('dent',5000),null);assert.equal(t.priceFor('surface',10000),25);assert.equal(t.estimateTreatments(['surface','dent'],1000),100);
// The worked example follows active staff prices and never quotes an inactive treatment.
const originalRates=t.getRates();
const rates=[{code:'surface',category:'care',base:25},{code:'dent',category:'restore',base:70}];
t.applyRates(rates);
assert.match(t.repairCostExample(rates), /S\$350.*S\$25.*S\$84/);
rates[1].base=90;
assert.match(t.repairCostExample(rates), /S\$108/);
rates[1].active=false;
assert.equal(t.repairCostExample(rates),'');
assert.equal(t.repairCostExample([]),'');
t.applyRates(originalRates);
t.setCases([]);t.renderRestoredCount();assert.match(nodes.get('#restoredCount').innerHTML,/^53/);
t.setCases([{id:'same',closed_at:'2026-11-11'},{id:'same',closed_at:'2026-11-11'}]);t.renderRestoredCount();assert.match(nodes.get('#restoredCount').innerHTML,/^54/);
const card={id:'c1',owner_email:'test@example.com',stage:5,quote_amount:75,treatment_codes:['dent'],priority_service:false,quote_notes:'',market_value:1000};
t.setCases([card]);t.setConsents([]);assert.equal(t.consentReady(card),false);
const agreement={case_id:'c1',scope_snapshot:t.scopeSnapshot(card),admin_verified_at:'2026-11-11',agreement_version:'CC-CONSENT-2026-11-v1',created_at:'2026-11-11'};
t.setConsents([agreement]);assert.equal(t.consentReady(card),true);assert.equal(t.consentReady({...card,id:'other'}),false);
t.setConsents([]);await assert.rejects(t.updateCase({dataset:{id:'c1'},fields:{stage:'7',quote_status:'issued',market_value:'1000',quote_amount:'75',quote_notes:''}}),/signed and staff-verified consent/);
for(const file of ['index.html','brand.css','assets/logo.png','assets/icon.png','assets/collector-workbench.webp'])assert.ok(fs.existsSync(file),file);
assert.ok(!fs.readFileSync('index.html','utf8').includes('By The Cardboard Collective'));
// A deep link should follow the inserted cases unless the visitor has moved on.
const events=new EventTarget();
context.AbortController=AbortController;
context.window.addEventListener=events.addEventListener.bind(events);
const gallery={querySelectorAll:()=>[],insertAdjacentHTML(){}};
nodes.set('#homePortfolioCases',gallery);
nodes.set('#portfolioView .pf-published',gallery);
let movements=0;
const target={scrollIntoView:()=>movements++};
await t.loadPortfolioAtAnchor(true,target);
assert.equal(movements,1);
for(const event of ['wheel','touchstart','keydown','pointerdown','hashchange']){
  const pending=t.loadPortfolioAtAnchor(true,target);
  events.dispatchEvent(new Event(event));
  await pending;
  assert.equal(movements,1,event);
}
await t.loadPortfolioAtAnchor(false,target);
assert.equal(movements,2);
console.log('Passed: script syntax, gallery and homepage anchors, pricing boundaries, flat-rate exclusion, unique card counter, consent scope and treatment gate, brand assets.');

// Use the main calculator as the reference for the price guide, including flat-rate care.
const priceScript = fs.readFileSync('service-prices.js','utf8');
async function testGuide(data, bands) {
  const values=[100,350,1500];
  const rows=['surface','dent','crease'].map(service => ({
    hidden:true, dataset:{service}, cells:values.map(()=>({})), querySelectorAll(){return this.cells}
  }));
  const table={hidden:true,querySelectorAll:()=>values.map(value=>({dataset:{value}}))};
  const nodes={'#rate-examples':table,'#example-help':{},'#example-note':{},'#combined-example':{}};
  await vm.runInNewContext(priceScript,{
    URL,window:{CARDBOARD_CLINIC_CONFIG:{supabaseUrl:'https://example.test',supabaseAnonKey:'mock'}},
    document:{querySelector:s=>nodes[s],querySelectorAll:()=>rows},
    fetch:async u=>({ok:!!data,json:async()=>u.pathname.endsWith('pricing_tiers')?bands:data})
  });
  return {table,rows,nodes,values};
}
const liveBands=[{min_value:0,max_value:199.99,multiplier:1},{min_value:200,max_value:999.99,multiplier:1.2},{min_value:1000,max_value:4999.99,multiplier:1.5}];
const examples=await testGuide(originalRates,liveBands);
assert.equal(examples.table.hidden,false);
for(const row of examples.rows){
  assert.equal(row.hidden,false);
  row.cells.forEach((cell,i)=>assert.equal(cell.textContent,'S$'+t.priceFor(row.dataset.service,examples.values[i])));
}
assert.match(examples.nodes['#combined-example'].textContent,/S\$85 /);
const changed=await testGuide([{code:'dent',category:'restore',base:'70.00'}],liveBands);
assert.equal(changed.rows[1].cells[1].textContent,'S$84');
assert.equal(changed.rows[0].hidden,true);
assert.equal(changed.nodes['#combined-example'].textContent,undefined);
for(const missing of [await testGuide(null,liveBands),await testGuide([],liveBands),await testGuide(originalRates,[])]){
  assert.equal(missing.table.hidden,true);
  assert.ok(!missing.nodes['#example-help'].hidden);
}
console.log('Passed: Singapore price comparisons, changed rates, disabled services and offline fallback.');

for (const [status, attempts, recovers] of [[0,2,true],[503,2,true],[503,2,false],[403,1,false],[429,1,false]]) {
  let calls=0;
  const price={}, row={hidden:true,dataset:{service:'dent'},querySelector:()=>price};
  await vm.runInNewContext(priceScript,{
    URL, setTimeout:fn=>fn(),
    window:{CARDBOARD_CLINIC_CONFIG:{supabaseUrl:'https://example.test',supabaseAnonKey:'mock'}},
    document:{querySelector:()=>null,querySelectorAll:()=>[row]},
    fetch:async()=>{
      calls++;
      if(calls===2 && recovers) return {ok:true,json:async()=>[{code:'dent',base:70}]};
      if(!status) throw new TypeError('Network error');
      return {ok:false,status};
    }
  });
  assert.equal(calls,attempts);
  assert.equal(row.hidden,!recovers);
  assert.equal(price.textContent,recovers?'From S$70':undefined);
}
console.log('Passed: repair rate recovery, retry limit and unavailable prices.');
