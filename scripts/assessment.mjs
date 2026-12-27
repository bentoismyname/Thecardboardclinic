import {damagePath} from './damage.mjs';
import {pricePath} from './price-guide.mjs';

export const assessmentPath = '/pokemon-card-repair-assessment-singapore/';
const white = '/pokemon-card-whitening-singapore/';
const scratch = '/pokemon-card-scratches-singapore/';
const water = '/water-damaged-pokemon-cards-singapore/';
const guides = [
  {
    path:white, label:'White edges', title:'Pokémon Card Whitening in Singapore | Can It Be Fixed?',
    heading:'White edges on a Pokémon card', emphasis:'Can the colour come back?',
    description:'Check a white dot or worn Pokémon card border against corner lift, glare and edge dents. Learn what Singapore collectors can photograph before a trade.',
    lead:'A white speck on the blue back can be exposed paper, a reflection or a raised fibre. If the printed layer is gone, the white area will remain. We don’t repaint, trim or fill corners.',
    example:'/portfolio/charizard-ex-276-xy-p-corner-lift/', link:'Compare a lifted Charizard EX corner',
    note:'In this case the corner sat flatter after treatment. A fine line remained. The photographs show a change in shape, with no colour added.',
    sub:'Check the same spot from two angles',
    steps:[
      ['Start with the sleeve','Put a dark background behind the sleeved card. Move the light, keeping the card still. A bright spot that moves with the reflection may be glare. Leave the card in place if a tip could snag.'],
      ['Trace the blue border','A flat pale patch that stays in the same place under different lighting may be print loss. A small projecting lip with a shadow suggests a lift. Both can occur on one corner.'],
      ['Compare both faces','Photograph the whole back and the matching front corner. If the outline dips inward, include an edge-on view so a buyer can see the depth. Avoid pressing a loose layer down.']
    ],
    question:'Is a white dot worth treating?',answer:'For a flat white dot with intact edges, paying for corner work is unlikely to help. At a Singapore card meetup, show the spot against a contrasting surface and disclose it before agreeing on a price. If there’s also a raised lip, ask about reducing the lift separately.',
    related:'/pokemon-card-corner-edge-repair-singapore/',more:'See corner lift options',choice:'white'
  },
  {
    path:scratch,label:'Foil scratches',title:'Pokémon Card Scratches and Holo Lines in Singapore',
    heading:'Scratches on Pokémon cards',emphasis:'Check the foil in side light',
    description:'Compare a holo scratch, print line and surface haze on a Pokémon card. See what cleaning can improve and how to document a mark for a Singapore buyer.',
    lead:'A fine line may disappear when you tilt a holo card. That alone can’t tell you whether it’s a scratch or a print line. Cleaning can remove some surface dirt. It can’t replace scratched foil.',
    example:'/portfolio/pokemon-card-surface-haze-cleaning/',link:'Compare a real surface haze case',
    note:'The blue area near the yellow lettering looks clearer in the second image. This example shows surface cleaning. A groove in the finish would remain.',
    sub:'Make a line easier to identify',
    steps:[
      ['Change the reflection','Take one photo head-on and a second with a lamp to the side. Keep the entire line in frame, including where it starts and ends. Reflections from a scratched sleeve can look like foil damage.'],
      ['Look for a pattern','A straight, uniform line across a foil pattern may be a manufacturing mark. A wandering or tapering trail may be abrasion. Neither observation proves the cause. Check the back for a matching ridge or fold.'],
      ['Keep the finish intact','Avoid polish, erasers and rubbing with a cloth. Removing a layer of gloss can leave a larger dull patch. If you see a cloudy area around a sharp line, photograph both before trying to clean anything.']
    ],
    question:'Should I clean it before selling or grading?',answer:'If the only issue is a fine groove, leave it alone. For a Singapore sale, share both lighting angles so the buyer sees the line before the meetup. If there’s also residue, ask whether it can be lifted safely. No treatment guarantees a grade.',
    related:'/pokemon-card-cleaning-singapore/',more:'What surface cleaning covers',choice:'scratch'
  },
  {
    path:water,label:'Water damage',title:'Water-Damaged Pokémon Cards in Singapore | First Steps',
    heading:'Water-damaged Pokémon cards',emphasis:'What to do after a spill',
    description:'See what to do if Pokémon cards get wet in Singapore. Identify tide marks, ripples and separating layers, and learn when to leave a stuck sleeve in place.',
    lead:'After a spill, avoid rubbing the print or peeling apart stuck cards. A smooth curl, a wavy edge and a dried stain each call for a different assessment.',
    example:'/warped-pokemon-card-repair-singapore/',link:'Compare a smooth bow and a sharp fold',
    note:'A broad curve can appear after a change in humidity. Staining, softened edges or several local ripples are reasons to flag possible liquid exposure before considering warp treatment.',
    sub:'What to check first',
    steps:[
      ['While the card is wet','Move it away from the spill if you can do so without bending it. Support loose cards individually on a clean, dry surface with gentle room airflow. Keep them away from direct heat and sunlight. Don’t stack wet cards or seal them in a fresh sleeve.'],
      ['If the sleeve sticks','Stop if the plastic pulls at the print. Leave stuck layers together and ask for professional advice promptly. Avoid hairdryers, irons and heavy books. Photograph the card as it sits.'],
      ['When the card is dry','Look along each edge for gaps, swelling and ripples. Photograph the front and back in even light, then the side profile. Mention what spilled, when it happened and whether the card was sleeved.']
    ],
    question:'Can water damage be reversed?',answer:'A dry card with a gentle bow may be worth assessing. Stains, ink loss and layers that have bonded together can be permanent. A regular warp estimate won’t cover liquid damage. Contact us before arranging a Singapore handover, especially if the card is still damp.',
    related:'/blog/store-trading-cards-singapore-humidity/',more:'Storage in Singapore humidity',choice:'water'
  }
];

function tool(paths,whatsapp) {
  const options = [
    ['dent','Dent or indent','A shallow dip may improve','Check for broken print around the dip. Send a close-up with light from each side.',paths.dent,'/portfolio/boss-pikachu-dent-repair/'],
    ['crease','Crease or fold','Check the fold depth','A shallow ridge may soften. A sharp fold, torn print or split layers needs an individual review. The estimate covers a minor crease only.',paths.crease,'/portfolio/pokemon-card-surface-crease/'],
    ['edge','Lifted corner','A raised lip may sit flatter','Photograph the tip from above and along the edge. Missing fibres and colour will stay visible.',paths.edge,'/portfolio/charizard-ex-276-xy-p-corner-lift/'],
    ['white','White edges','Lost print will stay visible','If the spot is flat and white, leave it alone. Check whether a layer is also lifting before considering corner work.',white],
    ['scratch','Scratch or line','Check the sleeve and foil','Cleaning can’t rebuild scratched foil. Show the line straight on and in angled light. Avoid polishing.',scratch],
    ['warp','Warp or curl','A smooth bow may improve','Show the full side profile at table height. Tell us about humidity changes. A curl can return after treatment.',paths.warp],
    ['surface','Dirt or haze','Surface cleaning may help','Loose dirt or accessible residue may lift. Worn gloss won’t return. This estimate covers standard cleaning only.',paths.cleaning,'/portfolio/pokemon-card-surface-haze-cleaning/'],
    ['water','Water damage','Leave stuck layers together','Avoid rubbing, pressing or applying heat. Tell us when the spill happened and whether the card is still wet. Liquid exposure needs individual advice.',water]
  ];
  return `<div class="wrap checkup">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Free assessment</nav>
    <h1>Can my Pokémon card <em>be fixed?</em></h1>
    <p>Get a first opinion and an estimated cost per card in Singapore dollars. No photo upload or sign-in needed.</p>
    <div class="split" id="assessment">
    <div><fieldset><legend>What do you see?</legend><div class="symptoms">${options.map(([id,label])=>`<label><input type="radio" id="${id}" name="mark" value="${id}">${label}</label>`).join('')}</div></fieldset>
    <label class="extra"><input type="checkbox" id="complex">Multiple issues, split layers or liquid exposure</label>
    <label for="worth">Ungraded card value in S$ (optional)</label>
    <input id="worth" type="number" min="0" step="0.01" inputmode="decimal" placeholder="e.g. 350">
    <p>Use the current value of the raw card. Your card value stays on this page. <a href="${damagePath}">Compare damage photos</a>.</p>
    <noscript><p>Enable JavaScript for a personalised estimate or use the guides below.</p></noscript></div>
    <aside><span class="kicker">Your assessment · Singapore</span><div aria-live="polite" aria-atomic="true">
    <h2 id="start">Choose the main sign</h2>
    ${options.map(([id,label,title,tip,path,example])=>`<div hidden data-mark="${id}"><h2>${title}</h2><p>${tip}</p><p><a href="${path}">Read the guide →</a>${example?` · <a href="${example}">See a real case</a>`:''}</p></div>`).join('')}
    <p id="estimate">Photo assessment is free.</p></div>
    <a class="btn light" id="ask" href="${whatsapp}">Ask on WhatsApp ↗</a>
    <p>WhatsApp opens a draft with your selected symptoms. Review before sending. Attach the front, back and a close-up if safe. We confirm the quote after inspection and need signed approval before treatment.</p></aside></div>
    <h2>Before you decide</h2><p>This is an initial guide. Results vary and a grade is never guaranteed. Use the <a href="/pokemon-card-repair-cost-vs-value-singapore/">cost vs value calculator</a> to find your break-even price. Compare <a href="${pricePath}">repair costs by value</a> and <a href="/blog/card-restoration-and-grading/">grading risks</a>.</p></div>`;
}

export function assessmentPages({home,brand,paths,whatsapp,config,pageLayout}) {
  const toolPage={path:assessmentPath,title:'Free Pokémon Card Repair Assessment Singapore',label:'Free assessment',
    description:'Check eight Pokémon card damage types, estimate Singapore repair costs in SGD and prepare a free WhatsApp photo assessment with Cardboard Clinic.'};
  const pages=[toolPage,...guides];
  return pages.map(item=>{
    const {path,label,description}=item, url=home+path.slice(1), title=item.title+' | '+brand;
    const isTool=item===toolPage;
    const content=(isTool?tool(paths,whatsapp):`<article class="wrap checkup">
      <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="${damagePath}">Damage guide</a> / ${label}</nav>
      <h1>${item.heading} <em>${item.emphasis}</em></h1><p>${item.lead}</p>
      <div class="split"><div class="issues"><h2>${item.sub}</h2>${item.steps.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
      <aside><span class="kicker">From the workbench</span><h2>${item.question}</h2><p>${item.answer}</p>
      <a class="btn light" href="${assessmentPath}#${item.choice}">Check my card →</a></aside></div>
      <h2><a href="${item.example}">${item.link} →</a></h2><p>${item.note}</p><p><a href="${item.related}">${item.more}</a></p></article>`)+
      `<nav class="wrap sign-links check-links" aria-label="More card checks">${pages.filter(p=>p!==item).map(p=>`<a href="${p.path}">${p.label} →</a>`).join('')}</nav>`;
    const schema={'@context':'https://schema.org','@graph':[
      {'@type':'WebPage',url,name:title,description,inLanguage:'en-SG',isPartOf:{'@id':home+'#website'},breadcrumb:{'@id':url+'#breadcrumbs'}},
      {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:home},{'@type':'ListItem',position:2,name:label,item:url}]}]};
    const s={description,alt:'A card under a digital microscope at Cardboard Clinic',width:1672,height:941};
    return {path,html:pageLayout({kind:isTool?'assessment':'damage',s,title,url,config,image:home+'assets/portfolio-hero.webp',schema,content})};
  });
}
