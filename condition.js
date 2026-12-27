'use strict';
(()=>{
 const form=document.getElementById('record');
 if(!form)return;
 const $=id=>document.getElementById(id);
 const fields=[...form.querySelectorAll('select')];
 let report='';
 function refresh(){
   const values=fields.map(f=>f.value);
   const count=values.filter(v=>v!=='').length;
   const unknown=fields.filter(f=>!['0','1','2'].includes(f.value));
   const signs=fields.filter(f=>+f.value>0);
   const wear=signs.filter(f=>f!==fields[0]);
   const structural=+values[4]>0||+values[5]>0||+values[1]===2||+values[2]===2;
   const title=structural?'Structural damage flagged':+values[3]===2?'Visible surface damage':+values[6]>0?'Warping flagged':wear.length?'Visible wear':unknown.length?'Inspection incomplete':'No visible wear reported';
   const notes=[];
   if(structural)notes.push('Photograph the affected area from both sides. Avoid pressure and disclose the damage before agreeing a price.');
   if(+values[1]>0||+values[2]>0)notes.push('Photograph worn corners and edges against a dark mat.');
   if(+values[3]>0)notes.push('Check the surface at a second angle without rubbing the mark.');
   if(+values[6]>0)notes.push('Include a side view of the full curve. Do not force it flat.');
   if(+values[0])notes.push('Check opposite border widths separately with the centering calculator.');
   if(unknown.length)notes.push('Still to confirm — '+unknown.map(f=>f.dataset.name).join(', ')+'.');
   else notes.push('Keep full front and back photos with this record.');
   $('count').textContent=(7-unknown.length)+' of 7 confirmed · '+unknown.length+' unresolved';
   form.querySelector('progress').value=count;
   $('result').textContent=count?title:'Start your inspection';
   $('advice').textContent=notes.join(' ');
   const lines=[($('card').value.trim()||'Unlabelled card'),...fields.map(f=>f.dataset.name+' — '+f.selectedOptions[0].textContent),$('notes').value.trim()].filter(Boolean);
   $('log').textContent=lines.join('\n');
   $('next').replaceChildren();
   for(const href of new Set(signs.map(f=>f.dataset.link))){
     const a=document.createElement('a');a.href=href;
     a.textContent=href.includes('centering')?'Measure centering →':href.includes('assessment')?'Explore repair options →':'Compare damage photos →';
     $('next').append(a);
   }
   $('download').disabled=$('printReport').disabled=!count;
   report=['Cardboard Clinic Singapore | Condition report',new Date().toLocaleDateString('en-SG'),$('count').textContent,title,...lines,...notes,'Self-reported observations only. No grade, authentication or valuation.','https://www.thecardboardclinic.com/pokemon-card-condition-checker/'].join('\n');
 }
 form.addEventListener('input',refresh);
 form.addEventListener('change',refresh);
 form.onreset=()=>setTimeout(refresh);
 form.onsubmit=e=>e.preventDefault();
 $('download').onclick=()=>{
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));a.download='card-condition.txt';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 };
 $('printReport').onclick=()=>window.print();
 window.addEventListener('pageshow',refresh);
 refresh();
})();
