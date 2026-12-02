/* Portfolio: each before/after case has its own drag bar. */
(()=>{'use strict';
const sliders=[...document.querySelectorAll('.ba-slider')];
sliders.forEach(el=>{
  const range=el.querySelector('.ba-range');if(!range)return;
  const tags=el.querySelectorAll('.ba-tag');
  const set=v=>{v=Math.max(0,Math.min(100,+v));el.style.setProperty('--pos',v+'%');if(tags[0])tags[0].style.opacity=v<12?0:1;if(tags[1])tags[1].style.opacity=v>88?0:1;};
  el._set=set;range.addEventListener('input',()=>set(range.value));set(range.value);
});
// one gentle sweep on the first case the first time it comes into view
const first=sliders[0];
if(first&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  const range=first.querySelector('.ba-range');let touched=false;range.addEventListener('pointerdown',()=>touched=true,{once:true});
  const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
    const keys=[[0,50],[600,22],[1300,78],[2000,50]],t0=performance.now();
    const step=now=>{if(touched)return;const t=now-t0;let i=keys.findIndex(k=>k[0]>t);if(i<0){first._set(50);range.value=50;return}
      const [ta,va]=keys[i-1],[tb,vb]=keys[i],u=(t-ta)/(tb-ta),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,v=va+(vb-va)*e;
      first._set(v);range.value=v;requestAnimationFrame(step)};
    setTimeout(()=>requestAnimationFrame(step),900)},{threshold:.5});
  io.observe(first);
}
})();
