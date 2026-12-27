export const assessment='/pokemon-card-pre-grading-singapore/', checklist='/pokemon-card-grading-checklist/', calculator='/pokemon-card-centering-calculator/';
const risks='/blog/card-restoration-and-grading/';
const tasks=[
 ['Record the card','Note the set, collector number, language and any known treatment. Photograph both sides before changing anything.'],
 ['Check centering','Compare opposite borders on each side separately. Skip designs with no reliable matching frame.'],
 ['Look at all four corners','Check the back for white dots. Turn the card gently under light to spot a lifted layer without pushing it down.'],
 ['Follow the edges','Look along each edge for chips, silver flecks or separation. Record which edge and how far along it the mark appears.'],
 ['Check the surface twice','Look straight on for print lines, then tilt under a lamp for dents or creases. A line on a sleeve can mimic a scratch.'],
 ['Decide before submission','Record any uncertainty. Check the grader’s current rules, fees and packing instructions. If you suspect residue or prior work, ask before proceeding.']
];
const axes=['Left','Right','Top','Bottom'];
const tool=`<p>Measure the visible borders on one side at a time. Try the example below, or choose a straight-on photo with all four edges visible. Your photo stays on this device.</p>
<noscript>Enable JavaScript to measure a photo. You can also use the formula below.</noscript>
<div id="meter" hidden>
<div class="station">
<div><div class="board"><canvas width="720" height="900" aria-label="Card with movable outer and inner guides. Use the sliders to adjust each line."></canvas></div>
<div class="toolbar"><label class="btn" for="picture">Choose photo<input id="picture" type="file" accept="image/jpeg,image/png,image/webp"></label><button id="rotate">Rotate 90°</button><button id="demo">Example</button></div>
<p id="photoStatus" role="status">Example card · JPEG, PNG or WebP</p></div>
<div>
<div class="readout" aria-live="polite"><div>Left / Right<strong id="horizontal"></strong></div><div>Top / Bottom<strong id="vertical"></strong></div></div>
<p id="interpret"></p>
<p>Drag the lines or use the sliders. Match the solid mint lines to the cut edges, then the dashed gold lines to the inner frame. Use the arrow keys for fine adjustments.</p>
<label class="level">Level photo <input id="level" type="range" min="-12" max="12" value="0" step=".1"><output id="degrees">0°</output></label>
<div class="pairs">${['1 · Outer edges','2 · Inner frame'].map((name,i)=>`<fieldset><legend>${name}</legend>${axes.map((axis,j)=>`<label>${axis}<input type="range" min="0" max="1000" step="1" id="g${4*i+j}"></label>`).join('')}</fieldset>`).join('')}</div>
<div class="toolbar"><button id="save" class="btn">Download result ↓</button><button id="reset">Reset guides</button></div><div id="exported" hidden><p>PNG ready. If the download didn’t start, press and hold or right-click the image to save it.</p><img alt="Your centering result with guide lines and measured ratios"></div>
</div></div></div>
<h2>How to read the split</h2><p>Divide the left border width by the sum of both side borders, then multiply by 100. A 3 mm left border and a 2 mm right border give 60/40. Repeat with the top and bottom. A 50/50 split means equal measured widths.</p>
<h2>When to retake the photo</h2><p>If the top looks wider than the bottom, the camera may be tilted. Hold the lens parallel to the card, keep it near the centre of the frame and use even light. Leave a small margin around the card. Use the same design feature on both sides, away from rounded corners.</p><p>Measure the reverse separately. Full-art designs, uneven frames or glare can make a reading unreliable. This manual estimate cannot predict a PSA, BGS or CGC grade. The downloaded PNG includes the displayed photo and guides.</p>`;
export function gradingPages({home,whatsapp}){
 const contact=whatsapp+'?text='+encodeURIComponent('Hi Cardboard Clinic, could you review my card photos before grading? I would like an assessment only.');
 const data=[
 [assessment,'Pre-grading assessment','Pokémon Card Pre-Grading Assessment Singapore | Cardboard Clinic','Request a free photo review in Singapore before submitting your Pokémon card for grading. See which angles reveal dents, lifted corners and surface marks.',
 `<p>Planning to grade a Pokémon card in Singapore? Send us photos for a free first look. We can point out visible concerns and explain what needs a closer inspection. You can ask for a review without agreeing to treatment.</p>
 <div class="toolbar"><a class="btn" href="${contact}">Request a photo review on WhatsApp ↗</a><a href="${checklist}">Check my card first →</a></div>
 <div class="examples"><div><span class="kicker">01 · Straight on</span><h2>Show the whole card</h2><p>Photograph the front and back against a plain, contrasting background. Keep the phone parallel and leave all four corners visible. Tell us which grading company you’re considering and any previous work you know about.</p></div><div><span class="kicker">02 · Low angle</span><h2>Show what catches the light</h2><p>Move a lamp to the side and photograph the same area again. For a lifted edge, include a side view. Leave a sealed slab intact and avoid rubbing a mark to check if it comes off.</p></div></div>
 <h2>What would you flag?</h2><div class="examples">${[['pokemon-surface-haze','Surface haze','pokemon-card-surface-haze-cleaning','A change in reflection can hide fine lines. Compare the same spot under two angles before deciding whether to clean it.'],['akali-corner-lift','Corner lift','akali-rogue-assassin-corner-lift','This Akali example shows why an edge view matters. A layer can lift even when the printed corner looks intact from above.']].map(([file,name,path,note])=>`<div><img src="/assets/cases/${file}-before-after.jpg" loading="lazy" alt="${name} comparison from the Cardboard Clinic portfolio"><h3><a href="/portfolio/${path}/">${name} →</a></h3><p>${note}</p></div>`).join('')}</div>
 <h2>What happens after the review?</h2><p>Some marks are too subtle to judge from a photo. If a closer look is useful, we can agree on a public meeting point in Singapore. We quote before work begins. When grading is the priority, leaving the card untouched may be the best option.</p><p>Cardboard Clinic is independent. We cannot certify authenticity, assign a grade or guarantee that a grader will accept a treated card. Read about <a href="${risks}">cleaning and alteration risks</a> before deciding.</p>`],
 [checklist,'Grading checklist','Pokémon Card Grading Checklist | Printable Card Inspection','Use this six-step checklist to inspect a Pokémon card before grading. Check centering, corners, edges and surfaces, record concerns and print your notes.',
 `<p>Use one sheet per card. A tick means you inspected the area. It says nothing about the grade. Your notes stay in this tab and clear on reload.</p><form id="sheet" autocomplete="off"><label>Card, set and number<input type="text" maxlength="80" placeholder="e.g. Pikachu · set · number"></label>
 ${tasks.map(([name,text])=>`<label class="task"><input type="checkbox"><span><b>${name}</b>${text}</span></label>`).join('')}
 <label>Condition notes and questions<textarea maxlength="360" rows="4"></textarea></label><div class="toolbar"><button type="button" class="btn" id="print">Print or save PDF</button><button type="reset">Clear sheet</button><output aria-live="polite">0 of 6 checked</output></div></form>
 <p>Compare your observations with our <a href="/pokemon-card-damage-guide-singapore/">visual damage guide</a> and the <a href="https://www.psacard.com/gradingstandards">official PSA grading standards</a>. This independent checklist is for documenting condition only.</p>`],
 [calculator,'Centering calculator','Pokémon Card Centering Calculator | Free Photo Tool','Measure Pokémon card centering from a photo. Adjust the border guides, compare left/right and top/bottom ratios and download your result privately on your device.',tool]];
 return data.map(([path,label,title,description,body])=>{
 const url=new URL(path,home).href;
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'WebPage',url,name:title,description,inLanguage:'en-SG',publisher:{'@id':home+'#business'}},
 {'@type':'BreadcrumbList',itemListElement:[['Home',home],[label,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))},
 ...(path===calculator?[{'@type':'WebApplication',url,name:'Pokémon Card Centering Calculator',applicationCategory:'UtilitiesApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'SGD'}}]:[])]};
 const content=`<div class="wrap grade"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${label}</nav><span class="kicker">Cardboard Clinic · Singapore</span><h1>Pokémon card <em>${label.toLowerCase()}${path===assessment?' in Singapore':''}</em></h1>${body}<div class="toolbar onward">${data.filter(([p])=>p!==path).map(([p,l])=>`<a href="${p}">${l} →</a>`).join('')}<a href="${contact}">Free photo review ↗</a></div></div>`;
 return {path,kind:'grading',s:{description,width:1672,height:941,alt:'Card inspection at the Cardboard Clinic workbench'},url,title,schema,content,image:home+'assets/portfolio-hero.webp'};
 });
}
