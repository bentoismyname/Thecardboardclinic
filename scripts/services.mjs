import {fieldPages} from './fieldwork.mjs';
import {collectorPages} from './collect.mjs';
import {gradingPages} from './grading.mjs';
import {valuePage,valuePath} from './value.mjs';
import {testimonials,testimonialsPath} from './testimonials.mjs';
import {assessmentPages,assessmentPath} from './assessment.mjs';
import {damageServices, damageGuide, damagePath} from './damage.mjs';
import {aboutPage, aboutPath} from './about.mjs';
import {studyPages} from './case-studies.mjs';
import {priceGuide, pricePath} from './price-guide.mjs';
const home = 'https://www.thecardboardclinic.com/';
const brand = 'Cardboard Clinic';
const whatsapp = 'https://wa.me/6598221113';
const paths = {
  cleaning: '/pokemon-card-cleaning-singapore/',
  restoration: '/pokemon-card-restoration-singapore/',
  dent: '/pokemon-card-dent-repair-singapore/',
  edge: '/pokemon-card-corner-edge-repair-singapore/',
  warp: '/warped-pokemon-card-repair-singapore/',
  crease: '/pokemon-card-crease-repair-singapore/'
};
const labels = {edge:'Corner and edge repair', warp:'Warp repair', cleaning:'Cleaning', restoration:'Restoration', dent:'Dent repair', crease:'Crease repair'};
const services = {
  dent: {
    title: 'Pokémon Card Dent Repair in Singapore',
    service: 'Pokémon card dent repair',
    description: 'See before and after photos of a Pokémon card edge dent, check dent reduction prices in SGD and request a free photo assessment in Singapore.',
    lead: 'A small dip in the foil or a notch along the edge? Show us where the light catches. We’ll check whether the dent can be reduced and what may still show afterwards.',
    photo: '02', image: 'cases/case-02-before.webp', width: 534, height: 788,
    alt: 'Small dent just below the registered mark on a Pokémon card',
    before: 'A narrow pressure mark in the blue border below the ® symbol',
    after: 'The same border with a softer shadow after dent reduction',
    caption: 'Edge dent', caseId: 'edge-dent',
    observation: 'In the photo above, follow the blue strip below the ® symbol. The dent casts a lighter shadow after treatment. If you collect for display, consider how visible the mark is from the front at your usual viewing angle.',
    examples: 'Compare this <a href="/portfolio/pokemon-card-edge-dent/">edge dent</a> with the <a href="/portfolio/boss-pikachu-dent-repair/">indentation on a Boss Pikachu card</a>.',
    section: 'Where is the dent?',
    intro: 'An impact near a corner can affect several layers. A small dip in the middle of the artwork may only show when you tilt the card. Here’s what we check before quoting.',
    issues: [
      ['A spot on the artwork', 'Look for a small shadow that changes sides when you move the light. If the print is intact, reducing the dip may make it less noticeable. A puncture or missing foil will remain visible.'],
      ['A dent along the border', 'Show us the edge in profile as well as the front and back. A compressed edge and a lifted layer can occur together. We’ll explain if the lift needs separate <a href="' + paths.restoration + '">restoration work</a>.'],
      ['A line that continues across the card', 'A long ridge with a matching line on the other side can indicate a fold. See our <a href="' + paths.crease + '">crease repair assessment</a> before choosing a service.']
    ],
    prices: [['dent','Dent reduction']],
    pricing: 'The starting rate is per card. If you see several dents, show them together in one photo. We’ll check their depth and the card’s ungraded value before quoting for the work.',
    photoTip: 'Move a lamp from left to right and take a photo from each side. Keep the card still so we can compare the shadows.',
    faq: [
      ['Can you remove a binder ring dent?', 'A shallow impression may improve. A sharp ring impact can crush the edge or crack the print. Include a close-up of the back directly behind the mark so we can assess the depth.'],
      ['Should I press the dent out myself?', 'Avoid rubbing the spot or pressing it with a tool. A second pressure mark or a polished patch can be harder to address. See <a href="/blog/can-a-dented-pokemon-card-be-fixed/">how to photograph the dent</a>.'],
      ['Is repair worth it before grading?', 'We can assess the visible dent, but we can’t predict a grade. If grading is your goal, tell us before treatment and <a href="/blog/card-restoration-and-grading/#psa">review the grading risks</a>.']
    ]
  },
  crease: {
    title: 'Pokémon Card Crease Repair in Singapore',
    service: 'Pokémon card crease repair',
    description: 'Compare a Pokémon card crease before and after treatment in Singapore. Check minor and complex repair prices in SGD and get a free photo assessment.',
    lead: 'A fine ridge can cast a dark line across a card. A hard fold can also split the print. We’ll help you tell the difference before you decide whether to repair it.',
    photo: '03', image: 'cases/case-03-before.webp', width: 534, height: 788,
    alt: 'Fine surface crease beneath the Pokémon logo before treatment',
    before: 'A fine crease below the Pokémon lettering catches the light',
    after: 'The same area below the lettering with the ridge less visible',
    caption: 'Surface crease', caseId: 'surface-crease',
    observation: 'Look just below the logo in the two photos. The shadow along the ridge softened after treatment. On a card with a white line through the artwork, flattening the ridge would still leave that break in the colour.',
    examples: 'See the <a href="/portfolio/pokemon-card-surface-crease/">surface crease case study</a> for a closer look at this card.',
    section: 'What can crease repair change?',
    intro: 'We check how far the line travels, whether it shows on both faces and whether the ink is intact. These details help us distinguish a minor crease from a deeper fold.',
    issues: [
      ['A fine ridge on one face', 'A line that fades as you move the light may be a shallow surface crease. Minor crease reduction can soften the ridge. An isolated dip may need <a href="' + paths.dent + '">dent repair</a> instead.'],
      ['A fold across both faces', 'A matching ridge on the reverse suggests a deeper bend. We assess it individually. A hard fold can leave a permanent line even if the card sits flatter.'],
      ['White lines or split layers', 'Missing ink or foil stays visible. We don’t recolour the artwork. If the layers are opening at the edge, leave them undisturbed and send an edge-on photo for a <a href="' + paths.restoration + '">restoration assessment</a>.']
    ],
    prices: [['crease','Minor crease reduction'],['complex','Complex crease or split layers']],
    pricing: 'We confirm which rate applies after checking the fold and the card’s current ungraded value. If the main concern is missing colour, we may suggest leaving the card as it is.',
    photoTip: 'Show both ends of the crease in one frame, then photograph the same area on the reverse. Avoid flexing the card to make the line stand out.',
    faq: [
      ['Can a creased holo card look smooth again?', 'A shallow ridge can become less obvious under normal light. A break in the reflective layer can still catch the light when you tilt the card. We’ll explain what we expect to remain.'],
      ['Should I flatten a folded corner before handover?', 'Leave it as it is. Bending the corner back can widen a split. See <a href="/blog/creased-trading-card-repair/">how to recognise different creases</a> and photograph the fold without pressing it.'],
      ['Could crease repair affect PSA grading?', 'Yes. Crease pressing can affect eligibility for a numerical grade. If you intend to submit the card, <a href="/blog/card-restoration-and-grading/#psa">check the grading guidance</a> before approving work.']
    ]
  },
  cleaning: {
    examples: '<a href="/portfolio/pokemon-card-surface-haze-cleaning/">Read the surface cleaning case study</a>.',
    title: 'Pokémon Card Cleaning in Singapore',
    description: 'Compare a Pokémon card before and after surface cleaning in Singapore. See what can be removed, check cleaning prices and get a free photo assessment.',
    service: 'Pokémon card cleaning',
    lead: 'A cloudy patch on the foil? A sticky spot near the edge? Send photos before you wipe it. We’ll help you work out whether the mark is on the surface or part of the finish.',
    photo: '04', image: 'og-image.jpg', width: 1200, height: 675,
    alt: 'Illustration of a Pokémon card being cleaned at the workbench',
    before: 'Haze across the blue print on the back of a Pokémon card',
    after: 'Same Pokémon card after surface cleaning, with the print more visible',
    caption: 'Surface haze', caseId: 'surface-cleaning',
    observation: 'Look at the blue area above the yellow lettering. Cleaning cleared the haze on this card. A scuff in the coating can look similar and may stay visible.',
    section: 'Which marks can cleaning help?',
    intro: 'The first question is where the mark sits. Something resting on the card may lift away. When the finish itself has worn away, cleaning can’t bring it back.',
    issues: [
      ['Dust and surface dirt', 'We check whether loose particles can be lifted without dragging them across the print. If the mark could be on the sleeve, photograph the card as it is and tell us what you see.'],
      ['Sticky residue', 'Let us know if tape, a label or an old sleeve touched the card. Adhesive needs a separate assessment. If the sleeve is stuck, leave it in place and show us the edge.'],
      ['Scratches, whitening and dull foil', 'A scratch can catch the light as you turn the card. Cleaning can’t fill a groove or replace missing ink. For a raised edge or a pressure mark, see our <a href="' + paths.restoration + '">Pokémon card restoration service</a>.']
    ],
    prices: [['surface','Surface cleaning'],['residue','Adhesive removal']],
    pricing: 'Surface care has a flat starting rate per card. We assess adhesive separately and confirm which treatment, if any, makes sense before you decide.',
    photoTip: 'Include one close-up straight on and another with the light coming from the side. Tell us if you’ve already used a cloth or cleaning product.',
    faq: [
      ['Can a holo Pokémon card be cleaned?', 'It depends on the finish and the mark. Show us the patch under two lighting angles so we can check for surface dirt, a scratch or damage to the foil. We may recommend leaving the card alone.'],
      ['Should I clean a Pokémon card before PSA grading?', 'If a numerical grade matters to you, check the grading rules first. Some cleaning methods can affect eligibility. Read <a href="/blog/card-restoration-and-grading/#psa">what PSA says about cleaning</a> before agreeing to treatment.'],
      ['What if the card has spots after humid storage?', 'Keep it separate from other cards and avoid rubbing the spots. Send a photo first. We may decline cards with suspected mould or severe water damage. See our <a href="/blog/store-trading-cards-singapore-humidity/">Singapore card storage guide</a>.']
    ]
  },
  restoration: {
    examples: 'See how we treated a <a href="/portfolio/boss-pikachu-dent-repair/">Boss Pikachu indentation</a> and a <a href="/portfolio/charizard-ex-276-xy-p-corner-lift/">lifted Charizard EX corner</a>.',
    title: 'Pokémon Card Restoration in Singapore',
    description: 'Get a free Pokémon card restoration assessment in Singapore. Compare before-and-after photos, explore dent and crease repair and estimate costs in SGD.',
    service: 'Pokémon card restoration',
    lead: 'A dent along the edge, a crease through the artwork or a corner that catches in the sleeve? We’ll assess what could improve and which marks are likely to stay.',
    photo: '02', image: 'portfolio-hero.webp', width: 1672, height: 941,
    alt: 'A card under a digital microscope at the Cardboard Clinic workbench',
    before: 'Pressure mark next to the yellow Pokémon lettering before dent reduction',
    after: 'The same card edge with the pressure mark reduced after treatment',
    caption: 'Edge dent', caseId: 'edge-dent',
    observation: 'Follow the narrow mark below the ® symbol. The dark line is less visible after treatment. A deeper dent can leave a trace even when the card sits flatter.',
    section: 'What can restoration improve?',
    intro: 'We look at the shape of the card, the condition of the print and whether the layers are still together. Two marks that look alike from above may need very different care.',
    issues: [
      ['Dents and pressure marks', 'A shallow indent may soften with <a href="' + paths.dent + '">dent repair</a>. A deep impact can break paper fibres and leave a permanent mark. <a href="/blog/can-a-dented-pokemon-card-be-fixed/">See how to photograph a dent</a>.'],
      ['Creases and folds', '<a href="' + paths.crease + '">Crease repair</a> may soften a fine ridge under angled light. A hard fold that has cracked the ink can leave a white line. <a href="/blog/creased-trading-card-repair/">Compare crease types</a>.'],
      ['Lifted edges and corners', 'With <a href="' + paths.edge + '">corner and edge repair</a>, a lifted layer may sit flatter after treatment. We don’t trim edges, repaint white corners or add fillers. <a href="/blog/can-a-dented-pokemon-card-be-fixed/#corner-repair">Check for corner lift</a>.'],
      ['Warped or curled cards', 'For <a href="' + paths.warp + '">warped foil card repair</a>, we’ll ask about storage and changes in humidity before recommending treatment. <a href="/blog/store-trading-cards-singapore-humidity/#warped-cards">Check a warped card</a>.']
    ],
    prices: [['edge','Edge or corner lift'],['warp','Warping or curling'],['dent','Dent reduction'],['crease','Minor crease reduction'],['complex','Complex crease or split layers']],
    pricing: 'These are base rates per card. Structural repair prices depend on the card’s current ungraded value and the work involved. Enter that value in our calculator for a closer estimate.',
    photoTip: 'Use side lighting to show a dent or ridge. For a curl or a lifted corner, also photograph the card edge-on without pressing it flat. Include the current ungraded value if you know it.',
    faq: [
      ['Can you make a damaged card look new?', 'Some dents and fine creases become much less visible. Cracked ink, missing foil and deep folds can remain. We’ll explain the likely result before you approve a quote. <a href="/portfolio/#surface-crease">See a crease before and after treatment</a>.'],
      ['Will restoration improve my PSA grade?', 'No grade is guaranteed. PSA lists crease pressing among the treatments that can affect eligibility for a numerical grade. If grading is your priority, <a href="/blog/card-restoration-and-grading/#psa">review the grading risks</a> first.'],
      ['Do I need restoration for a cloudy surface?', 'If the card is flat and the issue is a patch of haze or residue, start with a <a href="' + paths.cleaning + '">Pokémon card cleaning assessment</a>. Surface care is priced separately from structural work.']
    ]
  }
};

const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

function servicePage(kind, config, s) {
  const path = paths[kind], url = home + path.slice(1);
  const title = s.title + ' | ' + brand;
  const image = s.cover || home + 'assets/' + s.image;
  const photo = '/assets/cases/case-' + s.photo;
  const chat = whatsapp + '?text=' + encodeURIComponent('Hi Cardboard Clinic, could I get a free photo assessment for ' + s.service + '?');
  const schema = {
    '@context':'https://schema.org',
    '@graph':[
      {'@type':'WebPage','@id':url+'#page',url,name:title,description:s.description,inLanguage:'en-SG',
        isPartOf:{'@id':home+'#website'},mainEntity:{'@id':url+'#service'},breadcrumb:{'@id':url+'#breadcrumbs'}},
      {'@type':'Service','@id':url+'#service',url,name:s.title,serviceType:s.service,description:s.description,
        areaServed:{'@type':'Country',name:'Singapore'},
        provider:{'@type':'LocalBusiness','@id':home+'#business',name:brand,url:home,telephone:'+6598221113',
          address:{'@type':'PostalAddress',addressLocality:'Singapore',addressCountry:'SG'}},
        image:s.images ? s.images.map(src=>new URL(src,home).href) : ['before','after'].map(side => home + photo.slice(1) + '-' + side + '.webp')},
      {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
        {'@type':'ListItem',position:1,name:'Home',item:home},
        {'@type':'ListItem',position:2,name:s.service,item:url}]}
    ]
  };
  const photos = s.figure || ['before','after'].map(side =>
    `<div><img src="${photo}-${side}.webp" width="534" height="788" alt="${escape(s[side])}" fetchpriority="high"><span>${side}</span></div>`).join('');
  const rates = s.prices.map(([code,label]) =>
    `<div data-service="${code}" hidden><dt>${label}</dt><dd></dd></div>`).join('');
  const topics = s.issues.map(([heading,text]) => `<div><h3>${heading}</h3><p>${text}</p></div>`).join('\n');
  const faq = s.faq.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
  const content = `<section class="wrap hero">
  <div>
    <nav aria-label="Breadcrumb" class="crumb"><a href="/">Home</a><span aria-hidden="true">/</span>${s.service}</nav>
    <h1>${s.service} <em>in Singapore</em></h1>
    <p>${s.lead}</p>
    <div class="actions"><a class="btn" href="${chat}">Free WhatsApp assessment <span aria-hidden="true">↗</span></a><a class="more" href="#prices">See prices ↓</a></div>
  </div>
  ${s.figure || `<figure><div class="pair">${photos}</div>
    <figcaption><strong>${s.caption}</strong><a href="/portfolio/#${s.caseId}">View in portfolio →</a></figcaption>
  </figure>`}
</section>
<section class="care"><div class="wrap split">
  <div class="issues"><h2>${s.section}</h2><p>${s.intro}</p>${topics}</div>
  <aside id="prices"><span class="kicker">Singapore dollars · per card</span>
    <h2>${labels[kind]} prices</h2>
    <dl><div><dt>Photo assessment</dt><dd>Free</dd></div>${rates}</dl>
    <p class="rate-help">If a rate is missing, ask us for a quote on WhatsApp.</p>
    <p>${s.pricing}</p>
    <p><a class="guide-link" href="${valuePath}">Is this repair worth the cost?</a></p>
    <p><a class="guide-link" href="${pricePath}">Compare repair costs by card value</a></p><a class="btn light" href="/#pricing">Estimate your cost →</a>
  </aside>
</div></section>
<section class="wrap split questions"><div><span class="kicker">From the workbench</span><h2>Before you decide</h2><p>${s.observation}</p><p>Each card is different. These photos appear with the collector’s permission. Read <a href="/about/#standards">how we assess results and explain limits</a>.</p>
  <p><a href="${assessmentPath}">Check whether your card can be fixed</a> and get a preliminary estimate.</p>
  <p>${s.examples}</p>${s.comparison || ""}
  </div>
  <div class="faq">${faq}</div>
</section>
<section class="contact"><div class="wrap"><div><h2>Show us your card</h2>
<p>Send the front, back and a close-up on WhatsApp. ${s.photoTip}</p>
<p>For an in-person inspection, we’ll agree on a <a href="${pricePath}#handover">public meeting place and time in Singapore</a> with you. We’ll confirm the price in SGD and verify your signed approval for each card before treatment starts.</p></div>
<a class="btn" href="${chat}">WhatsApp +65 9822 1113 <span aria-hidden="true">↗</span></a></div></section>`;
  return pageLayout({kind, s, config, title, url, image, schema, content});
}

function pageLayout({kind, s, config, title, url, image, schema, content, articleDate}) {
  const headAssets = kind==='damage' ? '<script src="/library.js" defer></script>'
    : kind==='costs' ? '<link rel="stylesheet" href="/grading.css"><script src="/grading-cost.js" defer></script>'
    : kind==='partners' ? '<link rel="stylesheet" href="/grading.css">'
    : kind==='collect' ? '<link rel="stylesheet" href="/grading.css"><link rel="stylesheet" href="/collector.css"><script src="/condition.js" defer></script>' : kind==='grading' ? '<link rel="stylesheet" href="/grading.css"><script src="/grading.js" defer></script>' : kind==='testimonials' ? config+'<script src="/testimonials.js" defer></script>' : ['about','damage'].includes(kind) ? '' : articleDate
    ? '<link rel="stylesheet" href="/case-studies.css">\n<script src="/case-photos.js" defer></script>'
    : config + (kind === 'assessment' ? '<script src="/assessment.js" defer></script>' : kind==='value' ? '<script src="/value.js" defer></script>' : '') + '\n<script src="/service-prices.js" defer></script>';
  const nav = Object.entries(paths).filter(([id])=>!["edge","warp"].includes(id)).map(([id,href]) =>
    `<a href="${href}"${kind === id ? ' aria-current="page"' : ''}>${labels[id]}</a>`).join('');
  return `<!doctype html>
<html lang="en-SG">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${escape(s.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#175c59">
<link rel="icon" href="/assets/favicon.png">
<meta property="og:type" content="${articleDate ? 'article' : 'website'}"><meta property="og:site_name" content="${brand}"><meta property="og:locale" content="en_SG">
<meta property="og:title" content="${title}"><meta property="og:url" content="${url}">
<meta property="og:description" content="${escape(s.description)}">
<meta property="og:image" content="${image}"><meta property="og:image:alt" content="${s.alt}">
<meta property="og:image:width" content="${s.width}"><meta property="og:image:height" content="${s.height}">
${articleDate ? '<meta property="article:published_time" content="'+articleDate+'">' : ''}
<meta name="twitter:card" content="${articleDate ? 'summary' : 'summary_large_image'}"><meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${escape(s.description)}">
<meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="${s.alt}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;family=Nunito:wght@700;800;900&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/services.css">
${headAssets}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar"><a href="/" class="logo"><img src="/assets/logo.png" width="208" height="73" alt="Cardboard Clinic home"></a>
<nav aria-label="Main">${nav}<a href="/portfolio/">Portfolio</a><a href="/blog/">Guides</a></nav>
<a class="login" href="/#portal">Log in</a></div></header>
<main id="main">
${content}
</main>
<footer class="wrap"><a href="/">Cardboard Clinic Singapore</a><nav aria-label="Footer"><a href="/about/">About Cardboard Clinic</a><a href="${testimonialsPath}">Collector reviews</a><a href="/#pricing">Price calculator</a><a href="/#queue">Current queue</a><a href="${damagePath}">Damage guide</a><a href="/pokemon-card-tools/">Collector toolkit</a><a href="/pokemon-card-pre-grading-singapore/">Pre-grading</a><a href="/pokemon-card-centering-calculator/">Centering tool</a><a href="/blog/">Care guides</a></nav></footer>
</body></html>\n`;
}

export function buildServices(homepage) {
  // Reuse the public pricing configuration already served by the homepage.
  const config = homepage.match(/<script>window\.CARDBOARD_CLINIC_CONFIG=.*?<\/script>/)?.[0];
  if (!config) throw new Error('Missing public website configuration');
  const origin = config.match(/supabaseUrl:"(https:\/\/[a-z0-9]+\.supabase\.co)"/)?.[1];
  if (!origin) throw new Error('Missing public portfolio host');
  const bucket = origin + '/storage/v1/object/public/portfolio-public/';
  const all = {...services,...damageServices(paths,bucket,escape)};
  const pages = Object.entries(paths).map(([kind,path]) => ({path,html:servicePage(kind,config,all[kind])}));
  for(const item of fieldPages({home,whatsapp})) pages.push({path:item.path,html:pageLayout(item)});
  for(const item of collectorPages({home,whatsapp})) pages.push({path:item.path,html:pageLayout(item)});
  for(const item of gradingPages({home,whatsapp})) pages.push({path:item.path,html:pageLayout(item)});
  pages.push({path:valuePath,html:pageLayout(valuePage({home,brand,config,whatsapp}))});
  pages.push({path:testimonialsPath,html:pageLayout(testimonials({home,brand,whatsapp,config}))});
  pages.push({path:aboutPath,html:pageLayout(aboutPage({home,brand,whatsapp,paths}))});
  pages.push({path:pricePath,html:pageLayout(priceGuide({home,brand,whatsapp,paths,config}))});
  pages.push({path:damagePath,html:pageLayout(damageGuide({home,brand,whatsapp,paths,bucket,escape}))});
  pages.push(...assessmentPages({home,brand,paths,whatsapp,config,pageLayout}));
  pages.push(...studyPages({home,brand,whatsapp,paths,bucket,pageLayout,escape}));
  return pages;
}
