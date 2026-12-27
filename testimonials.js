(async () => {
  const panel=document.getElementById('voices');
  const {supabaseUrl,supabaseAnonKey}=window.CARDBOARD_CLINIC_CONFIG;
  const url=new URL('/rest/v1/client_reviews',supabaseUrl);
  url.search=new URLSearchParams({select:'review_text,display_name,review_source',is_published:'eq.true',order:'created_at.desc'});
  const element=(name,text)=>{
    const node=document.createElement(name);
    node.textContent=text;
    return node;
  };
  async function load(){
    panel.setAttribute('aria-busy','true');
    panel.replaceChildren(element('p','Loading collector reviews…'));
    try {
      const res=await fetch(url,{headers:{apikey:supabaseAnonKey},credentials:'omit',cache:'no-store',redirect:'error',signal:globalThis.AbortSignal?.timeout?.(10000)});
      if(!res.ok) throw Error();
      const reviews=(await res.json()).filter(r=>r.review_text?.trim());
      if(!reviews.length) return panel.replaceChildren(element('p','There are no public reviews at present.'));
      panel.replaceChildren(...reviews.map(review=>{
        const card=element('figure',''),by=element('figcaption','');
        by.append(element('strong',review.display_name||'Collector'),element('span',review.review_source||''));
        card.append(element('blockquote',review.review_text),by);
        return card;
      }));
    } catch {
      const retry=element('button','Try again');
      retry.className='btn';
      retry.onclick=load;
      panel.replaceChildren(element('p','Reviews are temporarily unavailable.'),retry);
    } finally {panel.setAttribute('aria-busy','false');}
  }
  await load();
})();
