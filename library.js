'use strict';
(()=>{
 const filter=document.getElementById('library-filter');
 const signs=[...document.querySelectorAll('.sign')],extra=document.getElementById('extra-signs');
 function apply(){
   for(const sign of signs)sign.hidden=filter.value!=='all'&&!sign.dataset.tags.split(' ').includes(filter.value);
   extra.hidden=!signs.some(s=>s.id.startsWith('detail-')&&!s.hidden);
   const count=signs.filter(s=>!s.hidden).length;
   document.getElementById('lib-count').textContent=count+' of '+signs.length+' examples';
   for(const link of document.querySelectorAll('#signs .sign-links a'))link.hidden=document.getElementById(link.hash.slice(1)).hidden;
 }
 filter.parentElement.hidden=false;filter.onchange=apply;apply();
 window.addEventListener('hashchange',()=>{
   const target=document.getElementById(location.hash.slice(1));
   if(target?.matches('.sign[hidden]')){filter.value='all';apply();target.scrollIntoView()}
 });
 const modal=document.getElementById('magnify'),image=modal.querySelector('img'),zoom=modal.querySelector('input'),pane=modal.querySelector('div');
 if(!modal.showModal)return;
 function size(){image.style.width=zoom.value+'%';modal.querySelector('output').textContent=zoom.value+'%'}
 zoom.oninput=size;
 modal.querySelector('button').onclick=()=>modal.close();
 modal.onclose=()=>image.removeAttribute('src');
 for(const a of document.querySelectorAll('.sign figure a:has(img)')){
   a.setAttribute('aria-haspopup','dialog');
   a.onclick=e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
     e.preventDefault();
     image.alt=a.querySelector('img').alt;
     modal.querySelector('p').textContent=image.alt;
     image.src=a.href;zoom.value=100;size();modal.showModal();pane.scrollTo(0,0);
   };
 }
})();
