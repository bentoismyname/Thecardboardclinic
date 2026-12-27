// Advice works independently of the network. Only the public rate list is fetched.
(() => {
  const root = document.querySelector('#assessment');
  const worth = root.querySelector('#worth'), extra = root.querySelector('#complex');
  const ask = root.querySelector('#ask'), chat = ask.href;
  const choices = Array.from(root.querySelectorAll('[name="mark"]'));
  let rates = new Map(), tiers = [];
  function update() {
    const choice = choices.find(r=>r.checked);
    if (!choice) return;
    const code = choice.value;
    root.querySelector('#start').hidden = true;
    for (const item of root.querySelectorAll('[data-mark]')) item.hidden = item.dataset.mark !== code;
    const rate = rates.get(code);
    const value = worth.valueAsNumber;
    const band = tiers.find(t=>t.min_value != null && value >= Number(t.min_value) && (t.max_value == null || value <= Number(t.max_value)));
    const care = rate?.category === 'care';
    const multiplier = care ? 1 : Number(band?.multiplier);
    const amount = Math.round(Number(rate?.base)*multiplier*100)/100;
    let text = 'Free photo review · Ask for an individual quote.';
    if (extra.checked || code === 'water') text = 'Individual review needed. Avoid pressing, rubbing or pulling layers apart. Send photos for free advice.';
    else if (['white','scratch'].includes(code)) text = 'Free photo review · No standard repair for missing print or scratched foil.';
    else if (!worth.validity.valid) text = 'Enter a non-negative SGD value with up to two decimal places.';
    else if (rate?.category === 'restore' && !worth.value) text = 'Enter the ungraded value above for a repair estimate or ask for a free photo review.';
    else if (['care','restore'].includes(rate?.category) && Number.isFinite(amount) && amount > 0)
      text = 'Estimated S$' + amount.toLocaleString('en-SG',{maximumFractionDigits:2}) + ' per card before adjustments. Photo assessment is free.';
    root.querySelector('#estimate').textContent = text;
    ask.href = chat + '?text=' + encodeURIComponent('Hi Cardboard Clinic, can I get a free photo assessment for my Pokémon card? I noticed ' +
      choice.parentElement.textContent.trim().toLowerCase() + '.' + (extra.checked?' There may be other damage or liquid exposure.':''));
  }
  function preset() {
    const target = choices.find(r=>'#'+r.id===location.hash);
    if (target) target.checked=true;
    update();
  }
  root.addEventListener('input',update);
  root.addEventListener('clinic-rates',event=>{
    ({rates,tiers}=event.detail);
    update();
  });
  window.addEventListener('hashchange',preset);
  preset();
})();
