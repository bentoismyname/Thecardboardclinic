(() => {
  const get=id=>document.getElementById(id);
  const tool=get('value-tool'),work=get('work');
  let prices=null;
  const format=cents=>'S$'+(cents/100).toLocaleString('en-SG',{maximumFractionDigits:2});
  function cents(id,optional=false) {
    const field=get(id);
    if(!field.validity.valid)return NaN;
    if(!field.value)return optional?null:NaN;
    const amount=Math.round(field.valueAsNumber*100);
    return Number.isSafeInteger(amount) && amount>=0 && amount<=Number.MAX_SAFE_INTEGER/10 ? amount : NaN;
  }
  function update(){
    const current=cents('as-is'),extras=cents('expenses',true)??0,scenario=cents('scenario',true);
    const manual=work.value==='quote';
    get('quote-box').hidden=!manual;
    get('breakdown').hidden=true;
    function unavailable(title,text){
      get('break-even').textContent=title;
      get('basis').textContent=text;
    }
    if(!current||Number.isNaN(extras)||Number.isNaN(scenario))
      return unavailable('Check your values','Enter a positive current value. Use non-negative amounts with up to two decimal places.');
    let fee;
    if(manual){
      fee=cents('quoted');
      if(!Number.isFinite(fee))return unavailable('Enter your fee','Use the total quote for this card, excluding any costs entered separately.');
    } else {
      if(!prices)return unavailable('Checking rates…','You can also select “My own quote” to use a confirmed fee.');
      if(!prices.rates.size)return unavailable('Rates unavailable','Select “My own quote” to compare a known fee, or refresh to try again.');
      const rate=prices.rates.get(work.value);
      const band=prices.tiers.find(b=>b.min_value!=null && current/100>=Number(b.min_value) && (b.max_value==null||current/100<=Number(b.max_value)));
      const multiplier=rate?.category==='care'?1:rate?.category==='restore'?Number(band?.multiplier):0;
      fee=Math.round(Number(rate?.base)*multiplier*100);
      if(!Number.isSafeInteger(fee)||fee<=0)
        return unavailable('Quote needed','No standard price is available for this selection. Select “My own quote” once you have a fee.');
    }
    const cost=fee+extras, threshold=current+cost;
    get('break-even').textContent=format(threshold);
    get('basis').textContent=format(current)+' current value + '+format(cost)+(manual?' quoted costs.':' estimated costs at current clinic rates.');
    get('fee').textContent=format(fee);
    get('total').textContent=format(cost);
    get('ratio').textContent=(cost/current*100).toLocaleString('en-SG',{maximumFractionDigits:2})+'%';
    const delta=scenario===null?null:scenario-threshold;
    get('difference').textContent=delta===null?'Enter a possible after-repair value to compare it with this threshold.':
      delta===0?'At your suggested value, you would break even.':
      'At '+format(scenario)+', you would be '+format(Math.abs(delta))+(delta>0?' ahead of':' behind')+' selling as-is.';
    get('breakdown').hidden=false;
  }
  tool.addEventListener('input',update);
  work.addEventListener('change',update);
  tool.addEventListener('clinic-rates',event=>{prices=event.detail;update()});
  get('start-over').onclick=()=>{
    for(const field of tool.querySelectorAll('input'))field.value=field.defaultValue;
    work.selectedIndex=0;update();
  };
  const preset=Array.from(work.options).find(o=>'#'+o.value===location.hash);
  if(preset)work.value=preset.value;
  update();
})();
