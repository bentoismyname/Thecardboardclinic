import {readFileSync} from 'node:fs';
const cases=JSON.parse(readFileSync(new URL('case-studies.json',import.meta.url)));
const hub='/pokemon-card-tools/',check='/pokemon-card-condition-checker/';
const guides=[
['pokemon-card-condition-guide','Near Mint vs Lightly Played','Pokémon Card Condition Guide | NM vs LP in Singapore','Compare Near Mint and Lightly Played Pokémon cards using edge and surface examples. Learn what to photograph and how to describe wear in a Singapore listing.',
'Two sellers can use “NM” for different cards. Before comparing prices, ask each seller to show the back against a dark background. A tiny white fleck at one corner is a different purchase from whitening along three edges.',
'pokemon-card-yellow-edge','Look along the straight part of the yellow border. The wider view on the right is useful for orientation, but use the close-up to count visible flecks.',
[['Read the label in context','Near Mint (NM) usually suggests very little visible wear. Lightly Played (LP) suggests more noticeable handling, such as light scuffs or several worn spots. These are listing descriptions. They do not translate directly to numerical grades. Check the store’s own rules. For one example, see <a href="https://help.tcgplayer.com/hc/en-us/articles/221430307-Card-Conditioning-Overview">TCGplayer’s condition categories</a>.'],
['Compare two copies','Imagine two cards with clean fronts. Copy A has one small white point on the back. Copy B has wear down the left edge and a light scuff across the blue print. A seller might describe A as NM and B as LP. Ask for angled light on both before deciding. A hidden dent could change the comparison.'],
['Write what you see','Try “Back has two white spots at the upper right. A short scratch is visible below the logo when tilted. Front looks clear in daylight.” If you see a fold, lifted layer or dent, give it its own photo and name it even if the seller has already assigned a condition.']]],
['inspect-pokemon-cards-before-buying','Inspect a card before buying','How to Inspect a Pokémon Card Before Buying in Singapore','Check a raw Pokémon card at a Singapore meetup or card show. Follow a simple sequence for verifying the printing, corners, edges, foil and surface.',
'At a busy card show, begin with the seller’s listing open on your phone. Find a quiet spot with good light and ask permission before moving the card or removing a sleeve.',
'pokemon-card-edge-dent','Look between the print and the border. At a shallow angle, a small indentation can cast a shadow that disappears in a front-on listing photo.',
[['Match the exact copy','Check the collector number, language, set and finish against the listing. Compare visible marks in the photos with the copy in front of you. If you cannot tell which variant you are buying, pause the trade. A matching number alone cannot establish authenticity.'],
['Make one slow circuit','Start at the back top left. Follow all four edges clockwise against a contrasting background. Look for small white dots, splits and flattened tips. Ask the seller to tilt the front under a light, then repeat on the reverse. Watch for a reflection that breaks at a single point.'],
['Choose what matters to you','For a binder, you may accept a nick on the back if the artwork is clean. For grading, unresolved surface damage matters more. If the seller prefers to keep a rigid holder sealed, record the surface as unchecked and decide whether you can accept that uncertainty.']]],
['damaged-pokemon-card-value','How damage affects value','How Much Does Damage Affect Pokémon Card Value? | SGD Guide','Compare damaged Pokémon card sales in Singapore dollars, account for condition differences and calculate the price gap before paying for repair.',
'Start with two prices for the same printing. What have buyers paid for a cleaner copy, and what have they paid for one with a similar mark? A fixed discount for every dent ignores where the damage sits and who wants the card.',
'pokemon-card-artwork-surface-mark','A small mark on dark artwork may stand out more than the same size mark in a busy border. Ask for matching views before making a price comparison.',
[['Build a small comparison set','Use completed sales for the same number, language, finish and edition. Keep raw and graded sales separate. Convert to SGD on a consistent basis, include delivery, and record the sale dates. If the only close comparison is an asking price, flag it as unconfirmed.'],
['Work through an example','Suppose a cleaner copy sold for S$180 and a comparable dented one for S$120. The observed gap is S$60, or about 33% of S$180. These figures are illustrative. A different sale date, location or visible mark could explain part of the gap.'],
['Price the decision','With an as-is sale of S$120, a hypothetical S$50 quote and S$10 extra expenses, you would need S$180 after treatment just to break even. A repaired copy may sell for less than an untouched one. Try your own figures in the <a href="/pokemon-card-repair-cost-vs-value-singapore/">repair cost vs value calculator</a>.']]],
['buying-damaged-pokemon-cards-singapore','Buying damaged cards in Singapore','Buying Damaged Pokémon Cards in Singapore | Collector Guide','Decide when to buy a damaged Pokémon card at a Singapore meetup. Set an SGD spending limit, ask about past treatment and agree on the card’s condition.',
'Would you still want this card if the damage never improved? For a favourite illustration, the answer may be yes. For a grading project, an unexplained fold can be a reason to walk away.',
'pokemon-card-surface-crease','Follow the narrow line near the yellow lettering. If a seller calls this a bend, ask for a full side profile to distinguish a fold from an overall curve.',
[['Ask before travelling','For a Carousell listing or a local trade, request the exact copy’s front, back and a low-angle view. Ask “Does the line show through on both sides? Has the card ever been pressed, cleaned or recoloured?” Keep the answers with the listing.'],
['Set a ceiling in SGD','Suppose you would happily spend S$90 for the card in its current condition. If the trip costs S$8 and you need a S$2 holder, the maximum offer within that budget is S$80. Leave any hoped-for improvement out of the calculation.'],
['Agree on the handover','Meet in a public place with enough light to compare the card with the listing. Confirm the final price and any return terms before paying. If you discover a second crease, stop and reassess. If the card feels damp or layers are separating, avoid further handling and ask for an assessment.']]],
['how-to-photograph-pokemon-cards','Photograph cards for sale','How to Photograph Pokémon Cards for Sale | Singapore Guide','Take six phone photos for a Pokémon card listing. Show foil, edge whitening, dents and corners clearly for buyers, consignors or a Singapore photo assessment.',
'A useful listing lets the buyer find the same mark in two views. Start with a clean, plain mat and soft daylight beside a window. Move the light or phone instead of bending the card.',
'pokemon-card-surface-haze-cleaning','Use the yellow lettering as a landmark. Keep the same crop when comparing surface reflections so a buyer can locate the cloudy patch.',
[['Shots 1 and 2 · The full card','Hold your phone parallel to the front. Leave a narrow margin around every corner. Flip the card safely and repeat for the back. Keep the same orientation. If glare is on the holder, say that it was photographed through plastic.'],
['Shots 3 and 4 · Raking light','Put a lamp to the left and lower it until light skims the front. Take one photo with the reflection crossing the area of concern. Repeat on the reverse. If the foil turns into a white patch, move the lamp a little farther sideways.'],
['Shots 5 and 6 · The detail and profile','Focus on the most visible mark and include nearby lettering. Then photograph along the long edge at table height to reveal any bow. For a flat card, use that final shot for the remaining corners. Keep the originals, avoid smoothing filters and check the background for addresses or shipping labels before sharing.']]],
['pokemon-card-factory-defects-vs-damage','Factory defect or damage?','Pokémon Card Factory Defects vs Damage | Print Lines & Dents','Compare print lines, scratches, foil marks and edge wear on Pokémon cards. Learn how to document an uncertain mark without claiming a factory error.',
'A straight line across the foil could be part of production or a later scratch. A photo can show where the line is and how it catches light. It rarely tells you when it appeared.',
'foil-border-close-up','The dark interruptions in this magnified border are visible. Their origin cannot be established from this comparison alone.',
[['Check the design first','Compare another copy of the same language, number and finish. A line following the same artwork boundary on both may be part of the design. A repeated line in the foil deserves a closer look. Do not assume either is a rare error.'],
['Follow the reflection','Move a lamp across the card. A groove may interrupt the reflection, while a flat ink mark may leave the reflected band intact. Inspect the corresponding area on the back for a ridge. A surface scratch can be straight too, so keep the cause open.'],
['Preserve the evidence','Keep unedited photos and any existing opening footage. Avoid scraping or wiping a spot to test it. A useful description is “Fine line across the silver band, visible under side light. Origin unknown.” If you cannot verify an error, avoid adding an error premium to the price.']]]
];
const tools=[
 [check,'Condition checker','Record seven observations and save a condition report.'],
 ['/pokemon-card-damage-guide-singapore/','Visual damage guide','Compare your mark with close-ups from real cards.'],
 ['/pokemon-card-centering-calculator/','Centering calculator','Measure border ratios from a photo on your device.'],
 ['/pokemon-card-grading-cost-calculator-singapore/','Grading cost calculator','Compare grading fees with three resale scenarios in SGD.'],
 ['/pokemon-card-grading-checklist/','Grading checklist','Print a sheet to take to a submission counter.'],
 ['/pokemon-card-repair-assessment-singapore/','Repair assessment','Explore options for a particular kind of damage.'],
 ['/#pricing','Repair price calculator','Estimate the cost in Singapore dollars.'],
 ['/pokemon-card-repair-cost-vs-value-singapore/','Cost vs value','Find the sale price needed to cover a repair.'],
 ['/pokemon-card-pre-grading-singapore/','Pre-grading review','Ask Cardboard Clinic for a free first look.']
];
const guidePath=g=>'/'+g[0]+'/';
const link=(url,name)=>`<a href="${url}">${name} →</a>`;
const tiles=items=>`<div class="tiles">${items.map(([url,name,desc],i)=>`<a href="${url}"><small>0${i+1} &nbsp; / &nbsp; ↗</small><strong>${name}</strong>${desc}</a>`).join('')}</div>`;
const picture=(slug,caption)=>{
 const item=cases.find(c=>c.slug===slug),[src,width,height,alt]=item.photos[0];
 return `<figure><img src="${src}" width="${width}" height="${height}" alt="${alt}"><figcaption>${caption} ${link('/portfolio/'+slug+'/','View case')}</figcaption></figure>`;
};
const questions=[
 ['Centering','Compare the borders on both sides. Uneven printing alone does not mean wear.','Looks balanced','Uneven borders','Strongly off-centre',2],
 ['Corners','Check all four tips on the front and back.','Clean tips','Small white point','Bent or lifted corner',1],
 ['Edges','Look along each straight edge against a dark mat.','No visible wear','Light whitening','Chips or separation',1],
 ['Surface','Tilt under a lamp and look past the sleeve.','Looks clear','Light scuff','Deep or multiple scratches',1],
 ['Dents','Watch for a small break in the reflection.','None seen','Small indentation','Deep or multiple dents',4],
 ['Creases','Follow any ridge to the edge and check the reverse.','None seen','Short crease','Long or multiple folds',4],
 ['Warping','Sight along the long edge without flattening it.','Appears flat','Gentle bow','Pronounced curl',4]
];
const form=`<p>Inspect the front and back in good light. Choose what you see in each area. Leave anything you cannot check marked as uncertain. Your entries stay in this tab and clear on reload.</p>
<noscript>Turn on JavaScript to create a report, or use our <a href="/pokemon-card-grading-checklist/">printable checklist</a>.</noscript>
<form id="record" autocomplete="off"><div><label>Card and set number (optional)<input id="card" maxlength="100" placeholder="e.g. Charizard EX · 276/XY-P"></label>
${questions.map(([name,hint,...opts],i)=>`<label for="area${i}">${i+1}. ${name}<small>${hint}</small></label><select id="area${i}" data-name="${name}" data-link="${tools[opts.pop()][0]}"><option value="">Not checked</option>${opts.map((x,n)=>`<option value="${n}">${x}</option>`).join('')}<option value="?">Unsure</option></select>`).join('')}
<label>Notes (optional)<textarea id="notes" rows="3" maxlength="600" placeholder="Where is the mark? Is any past treatment known?"></textarea></label>
<div class="toolbar"><a href="#summary">See my report ↓</a><button type="reset">Reset</button></div></div>
<section id="summary"><span class="kicker">Condition report</span><div aria-live="polite"><progress value="0" max="7" aria-label="Areas reviewed"></progress><p id="count"></p><h2 id="result">Start your inspection</h2><p id="advice"></p></div><div id="log"></div><div class="toolbar"><button class="btn" type="button" id="download" disabled>Download report (.txt)</button><button type="button" id="printReport" disabled>Print / PDF</button></div><p id="next"></p></section></form>
<h2>How the checker reads your answers</h2><p>This is a self-assessment based on visible signs. A crease, dent or lifted layer takes priority over minor wear. Centering is recorded separately. A result with missing observations remains incomplete. No result certifies authenticity, predicts a grade or sets a resale price.</p>
<div class="examples">${picture('pokemon-card-edge-dent','A dent can look like a small dark spot.')}${picture('pokemon-card-surface-crease','A crease can interrupt the reflection in a line.')}</div>`;
export function collectorPages({home,whatsapp}){
 const pages=[
 [hub,'Collector toolkit','Free Pokémon Card Tools and Guides | Cardboard Clinic Singapore','Check condition, measure centering, compare repair prices and photograph Pokémon cards with free tools and buying guides for Singapore collectors.',
 'Pokémon card <em>collector toolkit</em>',`<p>Meeting a seller, listing a card or deciding whether to repair it? Start with the decision in front of you.</p><div class="toolbar"><a class="btn" href="${check}">Check my card →</a><a href="#guides">Buying and selling guides ↓</a></div><h2>Tools and assessments</h2>${tiles(tools)}<h2 id="guides">Buying and selling guides</h2>${tiles(guides.map(g=>[guidePath(g),g[1],g[3]]))}`],
 [check,'Condition checker','Pokémon Card Condition Checker | Free Report Singapore','Check corners, edges, dents, creases and other visible wear. Save a free condition report before buying, selling or trading a Pokémon card in Singapore.','Pokémon card <em>condition checker</em>',form+`<div class="toolbar">${link(guidePath(guides[0]),'Compare NM and LP')}${link(guidePath(guides[4]),'Photograph the marks')}</div>`],
 ...guides.map(([slug,name,title,description,intro,photo,caption,parts],i)=>['/'+slug+'/',name,title,description,['Pokémon card condition guide — Near Mint vs Lightly Played','How to inspect a Pokémon card before buying','How much does damage affect Pokémon card value?','Buying damaged Pokémon cards in Singapore','How to photograph Pokémon cards for sale','Pokémon card factory defects vs damage'][i],
 `<p>${intro}</p><div class="story"><article>${parts.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')}<div class="toolbar">${link(check,'Record the condition')}${link(guidePath(guides[[1,3,0,2,5,4][i]]),guides[[1,3,0,2,5,4][i]][1])}</div></article>${picture(photo,caption)}</div>`])
 ];
 return pages.map(([path,name,title,description,heading,body],i)=>{
 const url=new URL(path,home).href, image=home+'assets/portfolio-hero.webp';
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':i===0?'CollectionPage':'WebPage',name:title,description,url,inLanguage:'en-SG',publisher:{'@id':home+'#business'}},
 {'@type':'BreadcrumbList',itemListElement:[['Home',home],...(i?[['Collector toolkit',new URL(hub,home).href]]:[]),[name,url]].map(([name,item],j)=>({'@type':'ListItem',position:j+1,name,item}))},
 ...(i===1?[{'@type':'WebApplication',name:'Pokémon Card Condition Checker',url,applicationCategory:'UtilitiesApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'SGD'}}]:[])
 ]};
 const content=`<div class="wrap grade collection"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${i?'<a href="'+hub+'">Toolkit</a> / ':''}${name}</nav><span class="kicker">Cardboard Clinic · Singapore · ${i<2?'Collector tools':'Field guide 0'+(i-1)}</span><h1>${heading}</h1>${body}<div class="toolbar onward">${i?link(hub,'All tools and guides'):link('/portfolio/','See real cases')}<a class="btn" href="${whatsapp}?text=Hi%20Cardboard%20Clinic%2C%20could%20you%20review%20my%20card%20photos%3F">Free photo review on WhatsApp ↗</a></div></div>`;
 return {path,kind:'collect',s:{width:1672,height:941,alt:'Card inspection at Cardboard Clinic',description},url,title,image,schema,content};
 });
}
