import {pricePath} from './price-guide.mjs';
export const valuePath='/pokemon-card-repair-cost-vs-value-singapore/';
export function valuePage({home,brand,config,whatsapp}){
  const url=new URL(valuePath,home).href;
  const title='Pokémon Card Repair Cost vs Value Calculator | Singapore';
  const s={width:1672,height:941,alt:'Examining a card at the Cardboard Clinic workbench',description:'Is your Pokémon card worth repairing? Compare a live Singapore repair estimate or your own quote with the card’s value and calculate the break-even sale price in SGD.'};
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage',url,name:title,description:s.description,inLanguage:'en-SG',isPartOf:{'@id':home+'#website'},breadcrumb:{'@id':url+'#breadcrumbs'},publisher:{'@id':home+'#business',name:brand}},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:home},{'@type':'ListItem',position:2,name:'Cost vs value',item:url}]}]};
  const options=[['dent','Dent reduction'],['crease','Minor crease reduction'],['edge','Corner or edge lift'],['warp','Warp or curl'],['surface','Surface cleaning'],['residue','Adhesive removal'],['quote','My own quote or multiple repairs']];
  const content=`<div class="wrap checkup">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Cost vs value</nav>
    <span class="kicker">Singapore · SGD per card</span>
    <h1>Is my Pokémon card <em>worth repairing?</em></h1>
    <p>Compare what you could sell the card for today with what you’d need to receive after repair to cover your costs. Change the example figures to match your card.</p>
    <div id="value-tool" class="split">
      <div class="cost-inputs">
        <label for="as-is">Current ungraded value (S$)</label>
        <input id="as-is" type="number" min="0.01" step="0.01" value="350" inputmode="decimal" aria-describedby="as-help">
        <small id="as-help">Use a recent sale in similar condition, including the damage.</small>
        <label for="work">Repair type</label>
        <select id="work">${options.map(([code,label])=>`<option id="${code}" value="${code}">${label}</option>`).join('')}</select>
        <div id="quote-box" hidden><label for="quoted">Total quoted repair fee (S$)</label><input id="quoted" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Enter your quote"></div>
        <label for="expenses">Extra costs due to repair (S$)</label>
        <input id="expenses" type="number" min="0" step="0.01" value="0" inputmode="decimal" aria-describedby="extras-help">
        <small id="extras-help">Include extra transport, grading or selling fees only once.</small>
        <label for="scenario">Possible value after repair (S$, optional)</label>
        <input id="scenario" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Your own estimate">
        <small>Use a realistic comparison with the work disclosed. Your figures stay in your browser.</small>
        <a href="#comparison" class="jump-value">See my result ↓</a> <button type="button" id="start-over">Reset example</button>
      </div>
      <aside id="comparison"><div aria-live="polite" aria-atomic="true">
        <span class="kicker">Break-even value after repair</span>
        <h2 id="break-even">Checking rates…</h2>
        <p id="basis"></p>
        <div id="breakdown" hidden>
          <dl><div><dt>Repair fee</dt><dd id="fee"></dd></div><div><dt>Fee plus extras</dt><dd id="total"></dd></div><div><dt>Cost vs current value</dt><dd id="ratio"></dd></div></dl>
          <p id="difference"></p>
        </div></div>
        <noscript><p>Enable JavaScript for live prices. You can also add the current value, quoted fee and extra costs by hand.</p></noscript>
        <a class="btn light" href="${whatsapp}?text=Hi%20Cardboard%20Clinic%2C%20could%20you%20confirm%20a%20repair%20quote%20from%20photos%3F">Check my quote on WhatsApp ↗</a>
        <p>Free photo assessment. We confirm the final quote after inspection. A repair can affect grading eligibility and resale value.</p>
      </aside>
    </div>
    <div class="split questions">
      <div><h2>How to read the result</h2><p>If your card is worth S$200 as it sits and you spend S$60 on treatment and S$10 on transport, you need S$270 to break even. At S$250 after repair, you would be S$20 behind selling it as it is.</p><p>The calculator assumes identical selling costs on both sides unless you enter a difference. It makes no prediction about a future grade or buyer.</p></div>
      <div class="faq"><details open><summary>What if I plan to keep the card?</summary><p>Decide how much the improvement matters to you. On this <a href="/portfolio/charizard-ex-276-xy-p-corner-lift/">Charizard EX corner repair</a>, a fine line remained. Compare that kind of result with the cost of another copy.</p></details>
      <details><summary>What if the card has several issues?</summary><p>Ask for a combined quote before adding separate charges. Choose “My own quote” above and enter the full repair fee. Use the <a href="/pokemon-card-repair-assessment-singapore/">damage assessment</a> if you’re unsure where to start.</p></details>
      <details><summary>How are fees estimated?</summary><p>Standard structural rates use the ungraded value band. Cleaning is a flat fee. See <a href="${pricePath}">pricing examples</a> and <a href="/blog/card-restoration-and-grading/">grading considerations</a> before deciding.</p></details></div>
    </div></div>`;
  return {kind:'value',s,title,url,image:home+'assets/portfolio-hero.webp',schema,content,config};
}
