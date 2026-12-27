// Only public pricing data. If rates are unavailable the page keeps its calculator and WhatsApp links.
(async function showRates() {
  const cfg = window.CARDBOARD_CLINIC_CONFIG;
  if (!cfg?.supabaseUrl || !cfg.supabaseAnonKey) return;
  const calculator = document.querySelector('#value-tool');
  const assessment = calculator || document.querySelector('#assessment');
  const table = document.querySelector('#rate-examples');
  const rows = Array.from(document.querySelectorAll('[data-service]'));
  const codes = calculator ? ['surface','residue','edge','warp','dent','crease'] : assessment ? ['surface','warp','edge','dent','crease'] : rows.map(row => row.dataset.service);
  async function read(name, params) {
    const endpoint = new URL('/rest/v1/' + name, cfg.supabaseUrl);
    for (const [key,value] of Object.entries(params)) endpoint.searchParams.set(key,value);
    const load = () => fetch(endpoint, {
      headers:{apikey:cfg.supabaseAnonKey}, credentials:'omit', redirect:'error',
      signal:globalThis.AbortSignal?.timeout?.(6000)
    });
    let response = await load().catch(() => null);
    // One retry for a dropped connection, timeout or temporary server failure.
    if (!response || response.status === 408 || response.status >= 500) {
      await new Promise(resolve => setTimeout(resolve, 750));
      response = await load();
    }
    if (!response.ok) throw Error('Unavailable rates');
    return response.json();
  }
  const money = amount => 'S$' + amount.toLocaleString('en-SG',{maximumFractionDigits:2});
  try {
    const [services,tiers] = await Promise.all([
      read('pricing_services',{select:'code,base,category',active:'eq.true',code:'in.(' + codes.join(',') + ')'}),
      (table || assessment) ? read('pricing_tiers',{select:'min_value,max_value,multiplier',order:'id.asc'}) : []
    ]);
    const rates = new Map(services.map(r => [r.code,r]));
    if (assessment) {
      assessment.dispatchEvent(new CustomEvent('clinic-rates',{detail:{rates,tiers}}));
      return;
    }
    const values = table ? Array.from(table.querySelectorAll('[data-value]'), th=>Number(th.dataset.value)) : [];
    const bands = values.map(value => tiers.find(b => b.min_value != null && value >= Number(b.min_value)
      && (b.max_value == null || value <= Number(b.max_value))));
    if (bands.some(b => !b || b.multiplier == null || !(Number(b.multiplier) > 0))) return;
    const examples = new Map();
    for (const row of rows) {
      const code = row.dataset.service;
      const rate = rates.get(code);
      const base = Number(rate?.base);
      if (!Number.isFinite(base) || base <= 0) continue;
      if (table) {
        if (!['care','restore'].includes(rate.category)) continue;
        const amounts = bands.map(b => Math.round(base * (rate.category === 'restore' ? Number(b.multiplier) : 1) * 100) / 100);
        if (!amounts.every(n => Number.isFinite(n) && n > 0)) continue;
        examples.set(code,amounts);
        row.querySelectorAll('td').forEach((td,i) => {td.textContent = money(amounts[i]);});
      } else {
        row.querySelector('dd').textContent = 'From ' + money(base);
      }
      row.hidden = false;
    }
    if (!table || !examples.size) return;
    table.hidden = false;
    document.querySelector('#example-help').hidden = true;
    document.querySelector('#example-note').hidden = false;
    const column = values.indexOf(350);
    if (column !== -1 && examples.has('surface') && examples.has('dent')) {
      const clean = examples.get('surface')[column], dent = examples.get('dent')[column];
      document.querySelector('#combined-example').textContent =
        'For a card worth S$350 ungraded, cleaning at ' + money(clean) + ' plus dent reduction at ' +
        money(dent) + ' comes to ' + money(clean + dent) + ' before any adjustments.';
    }
  } catch {
    if(calculator) calculator.dispatchEvent(new CustomEvent('clinic-rates',{detail:{rates:new Map(),tiers:[]}}));
    // Do not substitute demo prices for the current clinic rates.
  }
})();
