'use strict';
// Values in cents, fee in basis points. Round the target up to the first viable cent.
function gradeComparison([raw,fee,travel,extras,selling,...sales]){
 const total=fee+travel+extras, keep=10000-selling;
 const rawNet=raw*keep/10000;
 return {total,rawNet,threshold:raw+Math.ceil(total*10000/keep),
   rows:sales.map(s=>[s*keep/10000-total,(s-raw)*keep/10000-total])};
}
if(typeof document!=='undefined'){
 const form=document.getElementById('grade-cost');
 const inputs=[...form.querySelectorAll('input')];
 const field=id=>document.getElementById('gc-'+id);
 const money=c=>(Math.round(c)<0?'−':'')+'S$'+(Math.abs(Math.round(c))/100).toLocaleString('en-SG',{minimumFractionDigits:2,maximumFractionDigits:2});
 function render(){
   const bad=inputs.find(i=>!i.validity.valid||!Number.isFinite(i.valueAsNumber));
   field('detail').hidden=!!bad;
   if(bad){
     field('break').textContent='Check your figures';
     field('status').textContent='Enter '+bad.parentElement.firstChild.textContent.toLowerCase()+' between 0 and '+bad.max+' with up to two decimal places.';
     return;
   }
   const {threshold,total,rawNet,rows}=gradeComparison(inputs.map(i=>Math.round(i.valueAsNumber*100)));
   field('break').textContent=money(threshold);
   field('status').textContent='Sell at this price to match or exceed the raw proceeds.';
   field('total').textContent=money(total);
   field('rawnet').textContent=money(rawNet);
   form.querySelectorAll('tbody td').forEach((cell,i)=>cell.textContent=money(rows[Math.floor(i/2)][i%2]));
 }
 form.oninput=render;form.onreset=()=>setTimeout(render);form.onsubmit=e=>e.preventDefault();render();
}
