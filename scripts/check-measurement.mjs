import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('measurement.js','utf8');
const root='https://www.thecardboardclinic.com/';
function visit(hash='',stored='no',search=''){
  const nodes=[],handlers={},window={addEventListener:(k,cb)=>handlers[k]=cb};
  const document={cookie:'',title:'Example',referrer:'https://example.org/private?email=private',
    querySelector:s=>s.startsWith('link')?{href:root}:null,
    querySelectorAll:()=>Array(7).fill({value:"1"}),
    createElement:()=>({style:{},setAttribute(){},children:[],append(...args){this.children.push(...args)}}),
    body:{append(...args){nodes.push(...args)}},head:{append(el){nodes.push(el)}},addEventListener:window.addEventListener};
  const location={...new URL(root),hostname:'www.thecardboardclinic.com',origin:root.slice(0,-1),pathname:'/',hash,search};
  vm.runInNewContext(source,{window,document,location,localStorage:{getItem:()=>stored,setItem(){}},URL,Set});
  const click=()=>handlers.click({isTrusted:true,target:{closest:()=>Object.assign(new URL('https://wa.me/6598221113?text=private'),{closest:()=>null,classList:{contains:()=>false}})}});
  return {nodes,handlers,window,location,click};
}
for(const hash of ['#admin','#portal','#access_token=private'])assert.equal(visit(hash,'yes').nodes.length,0);
assert.equal(visit('','yes','?code=private').nodes.length,0);
const t=visit('',null);
assert.equal(t.nodes.length,2);
t.click();
assert.equal(t.window.dataLayer,undefined);
t.nodes[1].children[1].onclick();
assert.equal(t.nodes.length,2);
t.nodes[1].children[0].onclick();
assert.match(t.nodes[2].src,/gtag\/js\?id=G-2N5182X1SG/);
t.click();
assert.equal(t.window.dataLayer.at(-1)[1],'whatsapp_click');
assert.ok(!JSON.stringify(t.window.dataLayer).includes('private'));
const count=t.window.dataLayer.length;
t.location.hash='#portal';t.handlers.hashchange();t.click();
assert.equal(t.window.dataLayer.length,count);
t.location.hash='';t.handlers.hashchange();t.nodes[1].children[1].onclick();t.click();
assert.equal(t.window.dataLayer.length,count);
console.log('Passed consent, private views, redaction, WhatsApp event and withdrawal checks.');
const m=visit('','yes');
for(const [selector,expected] of [['#meter','centering_used'],['#sheet','grading_checklist_used'],['#grade-cost','grading_cost_used']]){
 const e={isTrusted:true,target:{closest:x=>x===selector,type:'checkbox',checked:true,form:{checkValidity:()=>true},matches:()=>false,value:'SECRET'}};
 m.handlers.change(e);m.handlers.change(e);
 assert.equal(m.window.dataLayer.filter(a=>a[1]===expected).length,1);
}
for(const [id,name] of [['download','condition_download'],['save','centering_download'],['printReport','condition_print'],['print','checklist_print']]){
 m.handlers.click({isTrusted:true,target:{id,closest:()=>null}});
 assert.equal(m.window.dataLayer.at(-1)[1],name);
}
assert.ok(!JSON.stringify(m.window.dataLayer).includes('SECRET'));

const done={target:{tagName:'SELECT',closest:x=>x==='#record',matches:()=>false},isTrusted:true};
m.handlers.change(done);
assert.equal(m.window.dataLayer.at(-1)[1],'condition_completed');
const refused=visit('','no');
refused.handlers.change(done);
refused.handlers.click({isTrusted:true,target:{id:'download'}});
assert.equal(refused.window.dataLayer,undefined);
console.log('New tool events, condition completion, consent refusal and note privacy passed');
