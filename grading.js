'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const sheet=$('sheet');
 if(sheet){
   const count=()=>sheet.querySelector('output').textContent=sheet.querySelectorAll(':checked').length+' of 6 checked';
   sheet.onchange=count;
   sheet.onreset=()=>setTimeout(count);
   sheet.onsubmit=e=>e.preventDefault();
   $('print').onclick=()=>window.print();
   window.addEventListener('beforeprint',()=>{
     for(const field of sheet.querySelectorAll('textarea,input[type=text]')){
       const copy=document.createElement('div');
       copy.className='printed';
       copy.textContent=field.value||'____________________________';
       field.after(copy);
     }
   });
   window.addEventListener('afterprint',()=>sheet.querySelectorAll('.printed').forEach(el=>el.remove()));
   count();
 }
 if(!$('meter'))return;
 $('meter').hidden=false;
 const canvas=document.querySelector('#meter canvas'), ctx=canvas.getContext('2d');
 const W=canvas.width,H=canvas.height, controls=Array.from({length:8},(_,i)=>$('g'+i));
 let photo=null,rotation=0,coords=[],drag=null,revision=0;
 const axis=i=>i%4<2?0:1;
 const order=[[0,4,5,1],[2,6,7,3]];
 function set(i,x){
   const ids=order[axis(i)], j=ids.indexOf(i);
   coords[i]=Math.round(Math.max(j?coords[ids[j-1]]+1:0,Math.min(j===3?1000:coords[ids[j+1]]-1,x)));
   controls[i].value=coords[i]; draw();
 }
 function reset(){
   const swapped=rotation%180!==0;
   const ratio=photo?(swapped?photo.height/photo.width:photo.width/photo.height):.8;
   const x=photo?Math.round(500-440*Math.min(1,ratio/.8)):150;
   const y=photo?Math.round(500-440*Math.min(1,.8/ratio)):100;
   coords=[x,1000-x,y,1000-y,x+Math.min(42,Math.floor((500-x)/2)),1000-x-Math.min(42,Math.floor((500-x)/2)),y+32,1000-y-32];
   if(!photo)coords=[150,850,100,900,210,810,140,860];
   controls.forEach((c,i)=>c.value=coords[i]);draw();
 }
 function split(a,b){
   const p=+(100*a/(a+b)).toFixed(1);
   return p+' / '+ +(100-p).toFixed(1);
 }
 function draw(){
   $('exported').hidden=true;
   $('exported').querySelector('img').removeAttribute('src');
   const [l,r,t,b,L,R,T,B]=coords;
   $('horizontal').textContent=split(L-l,r-R);$('vertical').textContent=split(T-t,b-B);
   $('interpret').textContent=(photo?'Measured borders. ':'Example. ')+
     (L-l===r-R?'Equal side widths. ':L-l>r-R?'Left is wider. ':'Right is wider. ')+
     (T-t===b-B?'Equal top and bottom.':T-t>b-B?'Top is wider.':'Bottom is wider.');
   $('degrees').textContent=$('level').value+'°';
   ctx.fillStyle='#102f31';ctx.fillRect(0,0,W,H);
   ctx.save();ctx.translate(W/2,H/2);ctx.rotate((rotation+Number($('level').value))*Math.PI/180);
   if(photo){
     const scale=.94*Math.min(...(rotation%180?[H/photo.width,W/photo.height]:[W/photo.width,H/photo.height]));
     const w=photo.width*scale,h=photo.height*scale;
     ctx.drawImage(photo,-w/2,-h/2,w,h);
   }else{
     const box=(x,y,w,h,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
     box(-252,-360,504,720,30,'#ebca83');
     const grad=ctx.createLinearGradient(-200,-300,200,300);
     grad.addColorStop(0,'#254e59');grad.addColorStop(.55,'#337d74');grad.addColorStop(1,'#183b48');
     box(-208.8,-324,432,648,14,grad);
     ctx.translate(7,0);ctx.strokeStyle='#faf1d3';ctx.lineWidth=2;
     for(let i=0;i<18;i++){ctx.rotate(Math.PI/18);ctx.beginPath();ctx.ellipse(0,0,72,164,0,0,2*Math.PI);ctx.stroke()}
     ctx.rotate(-Math.PI);ctx.textAlign='center';ctx.fillStyle='#fff6da';ctx.font='bold 22px sans-serif';ctx.fillText('C A R D B O A R D   /   C L I N I C',0,-239);ctx.fillText('S A M P L E    0 1',0,248);
   }
   ctx.restore();
   coords.forEach((v,i)=>{
     const y=axis(i),p=v*(y?H:W)/1000;
     ctx.beginPath();ctx.moveTo(y?0:p,y?p:0);ctx.lineTo(y?W:p,y?p:H);
     ctx.strokeStyle='#09272e';ctx.lineWidth=6;ctx.stroke();
     ctx.setLineDash(i<4?[]:[12,7]);ctx.lineWidth=3;ctx.strokeStyle=i<4?'#85ffdb':'#ffce51';ctx.stroke();ctx.setLineDash([]);
     ctx.beginPath();ctx.arc(y?(i<4?W*.4:W*.6):p,y?p:(i<4?H*.4:H*.6),10,0,Math.PI*2);ctx.fillStyle=ctx.strokeStyle;ctx.fill();
   });
 }
 controls.forEach((c,i)=>c.oninput=()=>set(i,+c.value));
 function point(e){
   const r=canvas.getBoundingClientRect();
   return [(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*1000];
 }
 canvas.onpointerdown=e=>{
   const pt=point(e),r=canvas.getBoundingClientRect();
   const ds=coords.map((v,i)=>Math.abs(pt[axis(i)]-v)*(axis(i)?r.height:r.width)/1000);
   if(Math.min(...ds)>22)return;
   drag=ds.indexOf(Math.min(...ds));canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{if(drag!==null&&canvas.hasPointerCapture(e.pointerId))set(drag,point(e)[axis(drag)])};
 canvas.onlostpointercapture=()=>drag=null;
 $('level').oninput=draw;
 $('reset').onclick=reset;
 $('rotate').onclick=()=>{rotation=(rotation+90)%360;reset()};
 function load(img){
   photo=img; $('rotate').disabled=!img; rotation=0;$('level').value=0;reset();
   $('photoStatus').textContent=img?'Your photo · adjust all eight lines before reading the result.':'Example card · JPEG, PNG or WebP';
 }
 $('demo').onclick=()=>{revision++;load(null)};
 $('picture').onchange=async e=>{
   const file=e.target.files[0];if(!file)return;
   e.target.value='';
   const id=++revision;
   if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>25*1024*1024){$('photoStatus').textContent='Photo unchanged. Choose a JPEG, PNG or WebP up to 25 MB.';return}
   const src=URL.createObjectURL(file),img=new Image();
   try{
     img.src=src;await img.decode();
     if(img.width/img.height<.15||img.width/img.height>6)throw Error();
     if(id===revision)load(img);
   }catch{if(id===revision)$('photoStatus').textContent='Photo unchanged. Try a clear, uncropped JPEG.'}
   finally{URL.revokeObjectURL(src)}
 };
 $('save').onclick=()=>{
   const out=document.createElement('canvas');out.width=W;out.height=H+120;
   const c=out.getContext('2d');c.drawImage(canvas,0,0);c.fillStyle='#fffaf0';c.fillRect(0,H,W,120);
   c.fillStyle='#143f3c';c.font='bold 26px sans-serif';c.fillText('Left / Right   '+$('horizontal').textContent+'      Top / Bottom   '+$('vertical').textContent,26,H+45);
   c.font='20px sans-serif';c.fillText((photo?'Manual estimate':'Example')+'  ·  thecardboardclinic.com  ·  No grade prediction',26,H+88);
   const a=document.createElement('a');a.href=out.toDataURL();a.download='card-centering.png';$('exported').querySelector('img').src=a.href; $('exported').hidden=false;
   document.body.append(a);a.click();a.remove();
 };
 load(null);
})();
