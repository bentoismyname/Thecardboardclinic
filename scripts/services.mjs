import {studyPages} from './case-studies.mjs';
import {priceGuide, pricePath} from './price-guide.mjs';
const home = 'https://www.thecardboardclinic.com/';
const brand = 'Cardboard Clinic';
const whatsapp = 'https://wa.me/6598221113';
const paths = {
  cleaning: '/pokemon-card-cleaning-singapore/',
  restoration: '/pokemon-card-restoration-singapore/'
};
const services = {
  cleaning: {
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
      ['Dents and pressure marks', 'A shallow indent may soften. A deep impact can break paper fibres and leave a permanent mark. <a href="/blog/can-a-dented-pokemon-card-be-fixed/">See how to photograph a dent</a>.'],
      ['Creases and folds', 'A fine ridge may become less visible under angled light. A hard fold that has cracked the ink can leave a white line. <a href="/blog/creased-trading-card-repair/">Compare crease types</a>.'],
      ['Lifted edges and corners', 'A lifted layer may sit flatter after treatment. We don’t trim edges, repaint white corners or add fillers. <a href="/blog/can-a-dented-pokemon-card-be-fixed/#corner-repair">Check for corner lift</a>.'],
      ['Warped or curled cards', 'For a bowed foil card, we’ll ask about storage and changes in humidity before recommending treatment. <a href="/blog/store-trading-cards-singapore-humidity/#warped-cards">Check a warped card</a>.']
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

function servicePage(kind, config) {
  const s = services[kind], path = paths[kind], url = home + path.slice(1);
  const title = s.title + ' | ' + brand;
  const image = home + 'assets/' + s.image;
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
        image:['before','after'].map(side => home + photo.slice(1) + '-' + side + '.webp')},
      {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
        {'@type':'ListItem',position:1,name:'Home',item:home},
        {'@type':'ListItem',position:2,name:s.service,item:url}]}
    ]
  };
  const photos = ['before','after'].map(side =>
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
  <figure><div class="pair">${photos}</div>
    <figcaption><strong>${s.caption}</strong><a href="/portfolio/#${s.caseId}">View in portfolio →</a></figcaption>
  </figure>
</section>
<section class="care"><div class="wrap split">
  <div class="issues"><h2>${s.section}</h2><p>${s.intro}</p>${topics}</div>
  <aside id="prices"><span class="kicker">Singapore dollars · per card</span>
    <h2>${kind === 'cleaning' ? 'Cleaning' : 'Restoration'} prices</h2>
    <dl><div><dt>Photo assessment</dt><dd>Free</dd></div>${rates}</dl>
    <p>${s.pricing}</p>
    <p><a class="guide-link" href="${pricePath}">Compare repair costs by card value</a></p><a class="btn light" href="/#pricing">Estimate your cost →</a>
  </aside>
</div></section>
<section class="wrap split questions"><div><span class="kicker">From the workbench</span><h2>Before you decide</h2><p>${s.observation}</p><p>Each card is different. We share these photos with the collector’s permission.</p>
  ${kind === 'cleaning'
    ? '<p><a href="/portfolio/pokemon-card-surface-haze-cleaning/">Read the surface cleaning case study</a>.</p>'
    : '<p>See how we treated a <a href="/portfolio/boss-pikachu-dent-repair/">Boss Pikachu indentation</a> and a <a href="/portfolio/charizard-ex-276-xy-p-corner-lift/">lifted Charizard EX corner</a>.</p>'}
  </div>
  <div class="faq">${faq}</div>
</section>
<section class="contact"><div class="wrap"><div><h2>Show us your card</h2>
<p>Send the front, back and a close-up on WhatsApp. ${s.photoTip}</p>
<p>For an in-person inspection, we’ll agree on a <a href="${pricePath}#handover">meeting place and time in Singapore</a> with you. You’ll receive a quote and approve the work before treatment starts.</p></div>
<a class="btn" href="${chat}">WhatsApp +65 9822 1113 <span aria-hidden="true">↗</span></a></div></section>`;
  return pageLayout({kind, s, config, title, url, image, schema, content});
}

function pageLayout({kind, s, config, title, url, image, schema, content, articleDate}) {
  const headAssets = articleDate
    ? '<link rel="stylesheet" href="/case-studies.css">\n<script src="/case-photos.js" defer></script>'
    : config + '\n<script src="/service-prices.js" defer></script>';
  const nav = Object.entries(paths).map(([id,href]) =>
    `<a href="${href}"${kind === id ? ' aria-current="page"' : ''}>${id === 'cleaning' ? 'Cleaning' : 'Restoration'}</a>`).join('');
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
<footer class="wrap"><a href="/">Cardboard Clinic Singapore</a><nav aria-label="Footer"><a href="/#pricing">Price calculator</a><a href="/#queue">Current queue</a><a href="/blog/">Care guides</a></nav></footer>
</body></html>\n`;
}

export function buildServices(homepage) {
  // Reuse the public pricing configuration already served by the homepage.
  const config = homepage.match(/<script>window\.CARDBOARD_CLINIC_CONFIG=.*?<\/script>/)?.[0];
  if (!config) throw new Error('Missing public website configuration');
  const pages = Object.entries(paths).map(([kind,path]) => ({path,html:servicePage(kind,config)}));
  pages.push({path:pricePath,html:pageLayout(priceGuide({home,brand,whatsapp,paths,config}))});
  const origin = config.match(/supabaseUrl:"(https:\/\/[a-z0-9]+\.supabase\.co)"/)?.[1];
  if (!origin) throw new Error('Missing public portfolio host');
  const bucket = origin + '/storage/v1/object/public/portfolio-public/';
  pages.push(...studyPages({home,brand,whatsapp,paths,bucket,pageLayout,escape}));
  return pages;
}
