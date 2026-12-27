export const costs='/pokemon-card-grading-cost-calculator-singapore/', partners='/partnerships/';
const fields=[
 ['raw','Current raw sale value',100,'Use a completed sale for this printing in similar condition.'],
 ['fee','Grading fee per card',35,'Enter the submission provider’s quoted fee in SGD.'],
 ['travel','Shipping and insurance',10,'Include both directions. For a batch, use this card’s share.'],
 ['extras','Other costs including optional repair',0,'Include taxes or handling only once.'],
 ['selling','Selling fee (%)',5,'Applied to both raw and graded sales.'],
 ['low','Lower grade sale',90,'Your lower estimate, such as a grade 7 sale.'],
 ['middle','Middle grade sale',150,'Your middle estimate, such as a grade 8 sale.'],
 ['high','Higher grade sale',220,'Your upper estimate, such as a grade 9 sale.']
];
const input=([id,label,value,hint])=>`<label>${label}${id==='selling'?'':' (S$)'}<input id="gc-${id}" type="number" required min="0" max="${id==='selling'?99.99:9999999}" step="0.01" inputmode="decimal" value="${value}"><small>${hint}</small></label>`;
const calculator=`<p>What would a graded copy have to sell for to beat selling your card raw? Replace the sample figures with your Singapore submission quote and comparable sales. These are illustrative amounts, not current PSA fees or predicted grades.</p>
<noscript>Enable JavaScript to calculate your figures, or use the worked example below.</noscript>
<form id="grade-cost" autocomplete="off">
<div><h2>One card, in SGD</h2>${fields.slice(0,5).map(input).join('')}<h2>Possible sale prices</h2>${fields.slice(5).map(input).join('')}<div class="toolbar"><a href="#gc-results">See my results ↓</a><button type="reset">Reset example</button></div></div>
<section id="gc-results" aria-live="polite" aria-atomic="true"><span class="kicker">Break-even sale price</span><h2 id="gc-break">—</h2><p id="gc-status"></p><div id="gc-detail" hidden><dl><dt>Total submission and extra costs</dt><dd id="gc-total"></dd><dt>Net if sold raw</dt><dd id="gc-rawnet"></dd></dl>
<table><caption>After selling fees and submission costs</caption><thead><tr><th>Scenario</th><th>Net</th><th>vs raw</th></tr></thead><tbody>${['Lower','Middle','Higher'].map(label=>`<tr><th scope="row">${label}</th><td></td><td></td></tr>`).join('')}</tbody></table><p>Negative differences mean selling raw would leave you with more. The original purchase cost is the same in both choices and is excluded.</p></div>
<div class="toolbar"><a href="/pokemon-card-grading-checklist/">Check condition first →</a></div></section></form>
<h2>How the break-even price works</h2><p>At a 5% selling fee, a S$100 raw sale leaves S$95. Grading and shipping cost S$45 in this example. You need to keep S$140 after selling fees, so divide S$140 by 0.95 and round up to S$147.37. A S$150 sale would leave S$97.50 after costs, just S$2.50 ahead of selling raw.</p>
<h2>What if the card comes back ungraded?</h2><p>If the provider still charges the full fee and your card’s resale value stays the same, you lose the submission costs compared with selling raw. Check return fees and <a href="/blog/card-restoration-and-grading/">treatment risks</a> before submitting. A treated card may also sell for less. This tool makes no estimate of the chance of a particular grade.</p>`;
const resources=[
 ['At a trade table','Card condition checker','/pokemon-card-condition-checker/','Let both collectors record what they see and what remains uncertain. They can save their own copy.'],
 ['Before consignment','Six photos for a listing','/how-to-photograph-pokemon-cards/','Give sellers a consistent sequence for showing a mark, including a side view and a close-up.'],
 ['At a grading counter','Printable grading checklist','/pokemon-card-grading-checklist/','Print one blank sheet per card, or ask collectors to bring their observations before drop-off.'],
 ['At a workshop','Visual damage library','/pokemon-card-damage-guide-singapore/','Compare a pressure dent and a crease with a group using magnified examples from our portfolio.']
];
function partnerContent(whatsapp){
 return `<p>Run a Singapore card shop, grading counter, collector group or show? Give visitors a way to check a card together before agreeing to a trade. Our public tools are free to use and need no account.</p>
 <div class="examples">${resources.map(([place,title,path,text])=>`<section><span class="kicker">${place}</span><h2><a href="${path}">${title} ↗</a></h2><p>${text}</p></section>`).join('')}</div>
 <h2>Try a five-minute table demo</h2><p>Open the <a href="/pokemon-card-centering-calculator/">centering calculator</a> with its sample card. Ask which side looks wider, then move the guides to show the split. Next, compare the <a href="/portfolio/pokemon-card-edge-dent/">edge dent</a> with the <a href="/portfolio/pokemon-card-surface-crease/">surface crease</a>. Finish by asking which extra photo would help a buyer decide.</p>
 <h2>Share a resource or plan a session</h2><p>You’re welcome to link to the <a href="/pokemon-card-tools/">collector toolkit</a> or print the checklist for your counter. Please ask before reproducing portfolio photos or using our logo. No payment or return link is required.</p><p>For a workshop or customer education enquiry, tell us your organisation, preferred date, audience size and what you’d like collectors to learn. We’ll confirm availability and any costs before you commit.</p>
 <div class="toolbar"><a class="btn" href="${whatsapp}?text=${encodeURIComponent('Hi Cardboard Clinic, I would like to discuss a collector education partnership in Singapore.')}">Discuss a partnership on WhatsApp ↗</a></div>`;
}
export function fieldPages({home,whatsapp}){
 return [[costs,'Grading calculator','Pokémon Card Grading Cost Calculator Singapore | SGD','Compare raw and graded Pokémon card sales in SGD. Enter grading fees, shipping, insurance and selling costs to find your break-even price across three scenarios.','Pokémon card grading <em>cost calculator</em>',calculator],
 [partners,'Partnerships','Singapore Card Shop and Event Partnerships | Cardboard Clinic','Free condition checks, printable resources and workshop ideas for Singapore trading card shops, grading providers, card shows and local collector groups.','Work with <em>Cardboard Clinic</em>',partnerContent(whatsapp)]].map(([path,name,title,description,heading,body])=>{
 const url=new URL(path,home).href;
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'WebPage',url,name:title,description,inLanguage:'en-SG',publisher:{'@id':home+'#business'}},
 {'@type':'BreadcrumbList',itemListElement:[['Home',home],[name,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))},
 ...(path===costs?[{'@type':'WebApplication',name:'Pokémon Card Grading Cost Calculator',url,applicationCategory:'UtilitiesApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'SGD'}}]:[])]};
 return {path,url,kind:path===costs?'costs':'partners',title,schema,image:home+'assets/portfolio-hero.webp',s:{width:1672,height:941,alt:'Card inspection at Cardboard Clinic',description},content:`<div class="wrap grade fieldwork"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${name}</nav><span class="kicker">Singapore · ${name}</span><h1>${heading}</h1>${body}</div>`};
 });
}
