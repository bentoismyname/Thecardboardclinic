import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const elements=new Map();
function get(id){
  if(!elements.has(id))elements.set(id,{value:'',validity:{valid:true},
    get valueAsNumber(){return Number(this.value)},addEventListener(k,f){this[k]=f}});
  return elements.get(id);
}
const tool=get('value-tool');
get('work').options=[{value:'dent'}];
get('as-is').value='350';
const ctx={document:{getElementById:get},location:{hash:'#dent'}};
vm.runInNewContext(fs.readFileSync('value.js','utf8'),ctx);
const rates=new Map([['dent',{base:70,category:'restore'}],['surface',{base:25,category:'care'}]]);
const tiers=[{min_value:0,max_value:199.99,multiplier:1},{min_value:200,max_value:4999.99,multiplier:1.2},{min_value:5000,max_value:null,multiplier:null}];
const show=()=>{tool.input();return get('break-even').textContent};
tool['clinic-rates']({detail:{rates,tiers}});
assert.equal(show(),'S$434');
get('expenses').value='10.05';
get('scenario').value='444.05';
assert.equal(show(),'S$444.05');
assert.match(get('difference').textContent,/break even/);
get('scenario').value='444.04';show();
assert.match(get('difference').textContent,/0.01 behind/);
get('as-is').value='5000';
assert.equal(show(),'Quote needed');
assert.ok(get('breakdown').hidden);
get('work').value='surface';assert.equal(show(),'S$5,035.05');
rates.clear();assert.equal(show(),'Rates unavailable');
get('work').value='quote';assert.equal(show(),'Enter your fee');
get('quoted').value='50';assert.equal(show(),'S$5,060.05');
get('expenses').value='-1';assert.equal(show(),'Check your values');
console.log('Passed value calculator tests for live bands, manual quotes, offline use, fees and exact break-even.');
