import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('measurement.js','utf8');
const root='https://www.thecardboardclinic.com/';
function visit(hash='',stored='no',search=''){
  const nodes=[],handlers={},window={addEventListener:(k,cb)=>handlers[k]=cb};
  const document={cookie:'',title:'Example',referrer:'https://example.org/private?email=private',
    querySelector:s=>s.startsWith('link')?{href:root}:null,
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
