// Read the same public base rates as the estimator, without loading user accounts.
(async function showRates() {
  const cfg = window.CARDBOARD_CLINIC_CONFIG;
  if (!cfg?.supabaseUrl || !cfg.supabaseAnonKey) return;
  const endpoint = new URL('/rest/v1/pricing_services', cfg.supabaseUrl);
  endpoint.searchParams.set('select','code,base');
  endpoint.searchParams.set('active','eq.true');
  const rows = document.querySelectorAll('dl [data-service]');
  endpoint.searchParams.set('code','in.(' + Array.from(rows, row => row.dataset.service).join(',') + ')');
  try {
    const response = await fetch(endpoint, {
      headers:{apikey:cfg.supabaseAnonKey}, credentials:'omit', redirect:'error'
    });
    if (!response.ok) return;
    const rates = new Map((await response.json()).map(r => [r.code,Number(r.base)]));
    for (const row of rows) {
      const price = rates.get(row.dataset.service);
      if (!Number.isFinite(price) || price <= 0) continue;
      row.querySelector('dd').textContent = 'From S$' + price.toLocaleString('en-SG',{maximumFractionDigits:2});
      row.hidden = false;
    }
  } catch {
    // The free assessment and the link to the full estimator remain available.
  }
})();
