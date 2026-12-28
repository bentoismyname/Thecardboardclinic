;(() => {
  const form = document.getElementById('business-enquiry-form');
  if (!form) return;
  const status = form.querySelector('[role="status"]'), submit = form.querySelector('button');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const field = key => form.elements.namedItem(key).value.trim();
    if (submit.disabled || field('_honey') || !form.reportValidity()) return;
    if (!field('name') || !field('message')) { status.textContent='Please enter your name and question.'; return; }
    const tracked = window.btPartnerEvent;
    submit.disabled=true;
    status.textContent='Sending…';
    try {
      const response=await fetch('https://formsubmit.co/ajax/bentohjj@gmail.com',{
        method:'POST',referrerPolicy:'origin',credentials:'omit',
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({name:field('name'),email:field('email'),message:field('message'),
          _subject:'Cardboard Clinic website enquiry',_url:location.origin+location.pathname,_template:'table'}),
        signal:AbortSignal.timeout(25000)
      });
      const result=await response.json();
      if (/activat|confirm your email/i.test(result.message||'')) {
        status.textContent='Email enquiries are awaiting activation. Please contact us on WhatsApp.'; return;
      }
      if (!response.ok || String(result.success)!=='true') throw Error();
      status.textContent='Thank you. Your enquiry has been submitted. We’ll reply by email.';
      form.reset();
      if (tracked && tracked===window.btPartnerEvent) tracked('lead');
    } catch {
      status.textContent='We couldn’t confirm delivery. Please use WhatsApp instead.';
    } finally { submit.disabled=false; }
  });
})();
