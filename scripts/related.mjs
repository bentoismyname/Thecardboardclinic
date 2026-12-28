// Choose resources by the visitor's next decision, including links from individual cases.
const options={
 grade:['pokemon-card-grading-cost-calculator-singapore','Compare grading costs in SGD'],
 partner:['partnerships','Resources for shops and events'],
 damage:['pokemon-card-damage-guide-singapore','Explore the damage library'],
 sell:['how-to-photograph-pokemon-cards','Take six clear listing photos'],
 wear:['pokemon-card-condition-guide','Compare Near Mint and Lightly Played'],
 value:['damaged-pokemon-card-value','Estimate the effect of damage on value'],
 buy:['buying-damaged-pokemon-cards-singapore','Set a budget for a damaged card'],
 check:['inspect-pokemon-cards-before-buying','Inspect a card at a meetup'],
 foil:['pokemon-card-factory-defects-vs-damage','Compare print lines and scratches'],
 curve:['warped-pokemon-card-repair-singapore','Distinguish a curl from a fold'],
 edge:['pokemon-card-corner-edge-repair-singapore','Assess lifted edges and corners'],
 water:['blog/store-trading-cards-singapore-humidity','Store cards in Singapore humidity'],
 pre:['pokemon-card-pre-grading-singapore','Request a pre-grading review'],
 record:['pokemon-card-condition-checker','Save a condition report'],
 tools:['pokemon-card-tools','Browse the collector toolkit'],
 pricing:['pokemon-card-repair-cost-vs-value-singapore','Compare repair cost with resale value']
};
const topics=[
 [/^\/$|^\/blog\/$|^\/portfolio\/$/,'damage grade partner'],
 [/partnerships/,'tools grade sell'],
 [/about|testimonials/,'partner check record'],
 [/grading-cost-calculator/,'value pre pricing'],
 [/centering|grading/,'grade foil record'],
 [/\/pokemon-card-tools/,'grade partner damage'],
 [/damage-guide/,'record sell foil'],
 [/condition-checker/,'buy check grade'],
 [/condition-guide/,'edge foil check'],
 [/photograph/,'record wear partner'],
 [/defects/,'damage check sell'],
 [/inspect-pokemon/,'wear sell edge'],
 [/buying-damaged/,'value record edge'],
 [/damaged-pokemon-card-value/,'grade buy wear'],
 [/humidity|water-damaged/,'curve sell record'],
 [/warped-/,'water check sell'],
 [/crease|articuno/,'curve buy grade'],
 [/dent|pikachu/,'check value sell'],
 [/corner-edge/,'wear sell buy'],
 [/corner|edge|whitening|akali|charizard/,'edge wear check'],
 [/scratch|artwork|foil|cleaning|haze/,'foil wear sell'],
 [/cost|price/,'grade buy value'],
 [/assessment|restoration/,'damage grade sell'],
 [/meetups/,'water edge record'],
 [/^\/blog\//,'tools damage record']
];
export function related(path,html){
 const keys=topics.find(([re])=>re.test(path))?.[1];
 if(!keys)throw Error('Missing related resources '+path);
 const links=keys.split(' ').map(k=>options[k]).filter(([slug])=>path!=='/'+slug+'/').map(([slug,name])=>`<a href="/${slug}/">${name} ↗</a>`).join('');
 const section=`<aside class="cc-resources" aria-label="Related collector resources"><strong>Collector resources</strong><div>${links}</div></aside>`;
 return html.replace(/<img\b[^>]*loading="lazy"[^>]*>/g,tag=>tag.includes('decoding=')?tag:tag.replace('loading="lazy"','loading="lazy" decoding="async"')).replace('</main>',section+'</main>').replace('</head>','<link rel="stylesheet" href="/resources.css"></head>');
}
