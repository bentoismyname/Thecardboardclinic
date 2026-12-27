import {studies, studyPath, photoURL} from './case-studies.mjs';

export const damagePath = '/pokemon-card-damage-guide-singapore/';
const corner = studies.find(s=>s.slug==='charizard-ex-276-xy-p-corner-lift');
const crease = studies.find(s=>s.slug==='pokemon-card-surface-crease');
const diagram = '<img src="/assets/card-profile.svg" width="560" height="380" alt="Side view illustration of a smooth bow across a card and a sharp change in angle at a fold">';

function pair(study, bucket, escape, lazy=true) {
  const photos = study.photos.map(([file,w,h,alt],i)=>{
    const src = photoURL(file,bucket);
    return `<div><a href="${src}"><img src="${src}" width="${w}" height="${h}" alt="${escape(alt)}" ${lazy?'loading="lazy"':'fetchpriority="high"'}></a><span>${study.combined?'Before and after':i?'After':'Before'}</span></div>`;
  });
  return `<figure><div class="pair">${photos.join('')}</div><figcaption><strong>${study.short}</strong><a href="${studyPath(study)}">View case →</a></figcaption></figure>`;
}

export function damageServices(paths,bucket,escape) {
  const [file,width,height,alt] = corner.photos[0];
  return {
    edge:{
      title:'Pokémon Card Corner and Edge Repair in Singapore',
      service:'Pokémon card corner and edge repair',
      description:'Is your Pokémon card corner lifting or turning white? Compare Charizard EX photos, check Singapore repair prices and get a free assessment on WhatsApp.',
      lead:'Look along the edge where the corner catches the light. If a thin layer curls up, we can assess whether it could sit flatter. A white patch where the print has worn away will stay visible.',
      width,height,alt,cover:photoURL(file,bucket),
      images:corner.photos.map(([f])=>photoURL(f,bucket)),figure:pair(corner,bucket,escape,false),
      section:'What happened to the border?',
      intro:'Look at the same corner from above and at table height. Does the white area stay the same when you move the light, or does a thin shadow travel with it? A flat patch of missing colour and a lifted layer need different decisions.',
      issues:[
        ['A raised lip','A sliver of the top layer may cast a shadow over the edge. Leave it in place. Pushing it down or adding glue can damage the finish.'],
        ['A small dip','If the layers sit together but a short section is pressed inward, compare our <a href="'+paths.dent+'">edge dent example</a>. Include the dip and the surrounding edge in one photo.'],
        ['A white or frayed tip','Where fibres are missing, flattening won’t rebuild the corner. We don’t trim edges, add fillers or recolour cards. If colour loss is the only issue, we recommend leaving it alone.']
      ],
      prices:[['edge','Edge or corner lift']],
      pricing:'The quote depends on your card’s ungraded value and the condition of the layers. Tell us if more than one corner is affected.',
      observation:'On Charizard EX 276/XY-P, follow the silver edge above the name. The after photo is closer. A fine line remained even after the edge sat flatter.',
      examples:'Use our <a href="'+damagePath+'">visual damage guide</a> to compare a lifted edge with a crease or dent. For a different example, compare the <a href="/portfolio/pokemon-card-yellow-edge/">pale flecks on this yellow border</a>.',
      photoTip:'Take one close-up from above and another looking along the affected edge. Leave the card in its sleeve if the corner could catch.',
      faq:[
        ['Can you fix whitening on a Pokémon card?','Missing ink stays missing. If a lifted flap also casts a shadow, reducing the lift may change the outline while the white spot remains.'],
        ['What if both long edges curl upwards?','A continuous curve across the card may be a <a href="'+paths.warp+'">warp</a>. A local lift usually affects just a small section of one layer.'],
        ['Will corner repair improve my grade?','We can’t predict a grade. Grading companies may treat repair as an alteration. Check their rules before deciding and disclose any work when selling.']
      ]
    },
    warp:{
      title:'Warped Pokémon Card Repair in Singapore',
      service:'Warped Pokémon card repair',
      description:'Check a curled Pokémon foil card against a side-view diagram. See Singapore warp treatment prices and send photos for a free assessment before flattening.',
      lead:'Does your foil card rock on a flat surface or curl up at both ends? Send a side view of the whole card. We’ll check whether the curve looks suitable for treatment and what could make it return.',
      image:'collector-workbench.webp',width:736,height:482,alt:'Illustration of a collector holding a card in a rigid holder',
      images:['/assets/card-profile.svg'],
      figure:'<figure>'+diagram+'<figcaption><strong>Side view · illustration</strong><a href="'+damagePath+'#crease">Compare crease photos →</a></figcaption></figure>',
      section:'Read the shape from the side',
      intro:'In Singapore, a move between a humid room and air conditioning can change how a foil card sits. The foil and paper layers can respond differently to moisture.',
      issues:[
        ['A smooth curve','Check both long edges without pushing the card down. Tell us if the bow changes with storage or if nearby foil cards curl in the same direction.'],
        ['A ridge across the print','A sharp change of angle or a thin line across the artwork calls for a <a href="'+paths.crease+'">crease assessment</a>. Reducing a bow won’t remove a broken print line.'],
        ['A single raised tip','If just one layer peels away, see <a href="'+paths.edge+'">corner and edge repair</a>. Mention any water exposure, rippling or separation before moving the card.']
      ],
      prices:[['warp','Warping or curling']],
      pricing:'We consider the ungraded value, severity of the bow and any other damage. A mild curl may only need a more stable storage environment.',
      observation:'The portfolio photos below show a surface crease for comparison. Look for a narrow vertical line below the yellow N. A smooth warp is easier to see along the full edge.',
      examples:'For a useful side view, keep the lens level with the table and show both ends of the long edge in the same frame. Don’t hold the ends down. Compare the shape with our <a href="'+damagePath+'">visual damage guide</a>.',
      comparison:pair(crease,bucket,escape),
      photoTip:'Lower the camera to table height and include both ends against a straight background. Let the card rest naturally. Tell us how it was stored.',
      faq:[
        ['Can a warped holo card curl again?','Yes. Even after a successful treatment, changing humidity can bring the bow back. Keep storage conditions steady and away from windows and direct air-conditioning vents. See our <a href="/blog/store-trading-cards-singapore-humidity/#warped-cards">Singapore storage guide</a>.'],
        ['Should I use a hairdryer or heavy books?','Avoid heat, steam, weights and bending the card backwards. Pressure can turn a smooth curve into a permanent fold.'],
        ['Is it worth treating a slight bow?','If the card sits comfortably in its holder and the print is intact, monitoring may be enough. We can’t guarantee permanent flatness or a grading outcome.']
      ]
    }
  };
}

export function damageGuide({home,brand,whatsapp,paths,bucket,escape}) {
  const url = home + damagePath.slice(1);
  const title = 'Pokémon Card Damage Library Singapore | '+brand;
  const s = {description:'Filter real card close-ups by surface, edge or shape. Zoom in on dents, corner lift and creases, and use a side view to recognise warping in Singapore.',
    width:534,height:788,alt:crease.photos[0][3]};
  const signs = [
    ['corner','Raised corner','Corner lift',corner,'Look along the border. A small lip can cast a shadow even when the print is intact. A flat white fleck may be lost colour.'],
    ['warp','Whole card curls','Warp or curl',null,'Lower your eyes to table height. A gradual curve can span the whole card. If the angle changes suddenly at one line, compare the crease below. Never bend it back to check.'],
    ['crease','Thin ridge','Surface crease',crease,'Move the light across the card. A crease can throw a thin shadow along a line. A scratch can also catch the light, so check the other side for a corresponding fold.'],
    ['dent','Small dip','Pressure dent',studies.find(x=>x.slug==='boss-pikachu-dent-repair'),'A small hollow interrupts the reflection in one spot. Check whether a raised rim surrounds it. Take a second photo with the light coming from the opposite side.'],
    ['border','Indented edge','Edge dent',studies.find(x=>x.slug==='pokemon-card-edge-dent'),'Trace the outline near the mark. A dent compresses a small area. If one layer sits above the others, compare the raised corner at the top of this guide.'],
    ['haze','Cloudy patch','Surface haze',studies.find(x=>x.slug==='pokemon-card-surface-haze-cleaning'),'Check whether the cloudy patch follows the sleeve or the print. Residue and worn gloss can look alike in a photo. Avoid rubbing the area to test it.']
  ];
  const sections = signs.map(([id,,name,item,tip],i)=>{
    const kind = item?.category || 'warp';
    const visual = item ? pair(item,bucket,escape,i>0) : '<figure>'+diagram+'<figcaption>Side view · illustration</figcaption></figure>';
    return `<section data-tags="${({corner:'edge',border:'edge pressure',haze:'surface',warp:'shape',crease:'shape pressure',dent:'pressure'})[id]}" id="${id}" class="split sign">
      <div><span class="kicker">0${i+1} / 06</span><h2>${name}</h2><p>${tip}</p>
      <p><strong>${item?'In these photos':'In Singapore'}</strong> · ${item?item.caption:'Tell us if the curl changed after you moved the card between an air-conditioned room and a more humid space.'}</p>
      <div class="actions"><a href="${paths[kind]}">${({edge:'Corner and edge repair',dent:'Dent repair',warp:'Warp repair',crease:'Crease repair',cleaning:'Surface cleaning',restoration:'Card restoration'})[kind]} →</a><a href="#signs">Back to signs ↑</a></div></div>
      ${visual}</section>`;
  }).join('\n');
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage',url,name:title,description:s.description,inLanguage:'en-SG',isPartOf:{'@id':home+'#website'},
      breadcrumb:{'@id':url+'#breadcrumbs'},mainEntity:{'@id':url+'#signs'}},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:home},{'@type':'ListItem',position:2,name:'Damage guide',item:url}]},
    {'@type':'ItemList','@id':url+'#signs',itemListElement:signs.map(([id,,name],i)=>({'@type':'ListItem',position:i+1,name,url:url+'#'+id}))}
  ]};
  const content = `<div class="wrap">
    <section class="damage-intro" id="signs"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Damage guide</nav>
    <h1>Pokémon card damage <em>library</em></h1>
    <p>Compare ten portfolio examples and a side-view illustration. Choose the closest sign, then open a photo to zoom in. Differences in lighting can change how a mark looks.</p>
    <div hidden><label for="library-filter">Filter examples</label><br><select id="library-filter"><option value="all">All signs</option><option value="edge">Edges and corners</option><option value="surface">Surface and foil</option><option value="pressure">Dents and creases</option><option value="shape">Bends and folds</option></select><output id="lib-count" aria-live="polite"></output></div>
    <dialog id="magnify" aria-label="Inspect portfolio photo"><button type="button">Close ×</button><label>Zoom <input type="range" min="100" max="400" step="25" value="100"><output>100%</output></label><div tabindex="0" aria-label="Scroll to inspect the enlarged photo"><img alt=""></div><p></p></dialog>
    <nav class="sign-links" aria-label="Choose a visible sign">${signs.map(([id,label])=>`<a href="#${id}">${label} ↓</a>`).join('')}</nav></section>
    <nav class="sign-links more-signs" aria-label="More damage guides"><a href="/pokemon-card-repair-assessment-singapore/">Free card repair assessment</a> <a href="/pokemon-card-whitening-singapore/">White edges</a> <a href="/pokemon-card-scratches-singapore/">Foil scratches</a> <a href="/water-damaged-pokemon-cards-singapore/">Water damage</a></nav>
    ${sections}
    <h2 id="extra-signs">More close-ups from the workbench</h2>
    ${studies.filter(item=>item.combined||item.assessment||item.slug==='akali-rogue-assassin-corner-lift').map(item=>`<section id="detail-${item.slug}" data-tags="${item.category==='edge'?'edge':item.category==='crease'?'shape pressure':'surface'}" class="split sign"><div><h3>${item.short}</h3><p>${item.intro}</p><p>${item.caption}</p><a href="#signs">Back to filters ↑</a></div>${pair(item,bucket,escape)}</section>`).join('')}</div>
    <section class="contact"><div class="wrap"><div><h2>Seeing more than one mark?</h2>
    <p>Send the front, back and a close-up in side light for a free assessment. We’ll explain what may improve and what could remain. Check <a href="/pokemon-card-repair-cost-singapore/">repair costs in Singapore dollars</a> before arranging a public meetup.</p></div>
    <a class="btn" href="${whatsapp}?text=Hi%2C%20can%20you%20help%20identify%20this%20card%20damage%3F">Ask on WhatsApp ↗</a></div></section>`;
  return {kind:'damage',s,title,url,image:new URL(crease.photos[0][0],home).href,schema,content};
}
