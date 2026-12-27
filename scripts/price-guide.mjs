export const pricePath = '/pokemon-card-repair-cost-singapore/';

export function priceGuide({home, brand, whatsapp, paths, config}) {
  const url = home + pricePath.slice(1);
  const title = 'Pokémon Card Repair Cost in Singapore | Cardboard Clinic';
  const s = {
    description: 'Compare Singapore prices for cleaning, dent and crease repair on cards worth S$100, S$350 and S$1,500. Learn how to arrange a free photo assessment and handover.',
    alt: 'A Pokémon card under a digital microscope at Cardboard Clinic',
    width: 1672, height: 941
  };
  const image = home + 'assets/portfolio-hero.webp';
  const chat = whatsapp + '?text=' + encodeURIComponent('Hi Cardboard Clinic, may I send photos for a repair estimate and arrange a handover in Singapore?');
  const schema = {
    '@context':'https://schema.org',
    '@graph':[
      {'@type':'WebPage', '@id':url+'#page', url, name:title, description:s.description, inLanguage:'en-SG',
        isPartOf:{'@id':home+'#website'}, publisher:{'@id':home+'#business'},
        about:Object.values(paths).map(path=>({'@type':'Service','@id':home+path.slice(1)+'#service'})),
        breadcrumb:{'@id':url+'#breadcrumbs'}},
      {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
        {'@type':'ListItem',position:1,name:'Home',item:home},
        {'@type':'ListItem',position:2,name:'Repair costs in Singapore',item:url}]}
    ]
  };
  const values = [100, 350, 1500];
  const rows = [
    ['surface','Surface cleaning'], ['edge','Corner lift'], ['dent','Dent reduction'],
    ['crease','Minor crease'], ['warp','Warping or curl']
  ];
  const table = `<table id="rate-examples" hidden>
    <caption>Estimated cost per treatment by ungraded card value</caption>
    <thead><tr><th scope="col">Card value</th>${values.map(value=>`<th scope="col" data-value="${value}">S$${value.toLocaleString('en-SG')}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([code,label])=>`<tr data-service="${code}" hidden><th scope="row">${label}</th>${'<td></td>'.repeat(values.length)}</tr>`).join('')}</tbody>
  </table>`;
  const content = `<section class="wrap hero price-intro">
  <div>
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>Repair costs</nav>
    <h1>Pokémon card repair costs <em>in Singapore</em></h1>
    <p>We assess photos for free. Surface cleaning has a flat rate per card. For a dent, crease or lifted corner, the price depends on what your card is worth ungraded.</p>
    <p><a href="/pokemon-card-repair-cost-vs-value-singapore/">Calculate the break-even value after repair →</a></p>
    <div class="actions"><a href="/#pricing" class="btn">Estimate my card’s cost <span aria-hidden="true">→</span></a><a class="more" href="#handover">How to hand over a card</a></div>
  </div>
  <aside class="comparison" aria-label="Example repair prices">
    <span class="kicker">Singapore dollars · per card</span>
    <h2>Same repair, different cards</h2>
    <p id="example-help">Compare treatments in the <a href="/#pricing">repair calculator</a> using an ungraded card value of S$100, S$350 or S$1,500. You can also <a href="${chat}">ask for an estimate on WhatsApp</a>.</p>
    ${table}
    <p id="example-note" hidden>Each row shows one treatment at current rates. Priority scheduling is extra. We confirm your quote after inspecting the card.</p>
  </aside>
</section>
<section class="care"><div class="wrap cost-cases">
  <span class="kicker">Examples from the clinic</span>
  <h2>Which treatment should I price?</h2>
  <div class="case-options">
    <article>
      <img src="/assets/cases/case-04-before.webp" width="534" height="788" alt="Haze over the blue print on the back of a Pokémon card" loading="lazy">
      <h3>Cloudy foil or residue</h3>
      <p>Start with <a href="${paths.cleaning}">surface cleaning</a> for dirt or haze. Sticky adhesive needs a separate assessment. A scratch in the finish can still show after cleaning.</p>
      <a href="/portfolio/#surface-cleaning">See the haze before and after →</a>
    </article>
    <article>
      <img src="/assets/cases/case-02-before.webp" width="534" height="788" alt="Small dent between the yellow lettering and the card edge" loading="lazy">
      <h3>Dent near a corner</h3>
      <p>If you see a dip near a raised edge, photograph both together. One impact can leave two marks. Ask whether the <a href="/blog/can-a-dented-pokemon-card-be-fixed/#corner-repair">lifted corner</a> needs separate work before adding both charges.</p>
      <a href="${paths.dent}">See dent repair options →</a>
    </article>
    <article>
      <img src="/assets/cases/case-03-before.webp" width="534" height="788" alt="Fine crease running beneath the Pokémon logo" loading="lazy">
      <h3>Crease through the print</h3>
      <p>A faint ridge may qualify for minor crease reduction. A fold with split layers needs an individual <a href="${paths.restoration}">restoration quote</a>. Missing colour will still be visible.</p>
      <a href="${paths.crease}">See crease repair options →</a>
    </article>
  </div>
</div></section>
<section class="wrap split questions">
  <div><span class="kicker">Before you spend</span><h2>Is the repair worth it?</h2>
    <p>Look up recent sales of the same card number, language and finish in similar condition. Use that ungraded price in the <a href="/#pricing">calculator</a>. A listing for a graded copy can put your card in a different price band.</p>
    <p>If a replacement costs less, consider what matters about this particular card. A childhood favourite may be worth keeping even if a faint line remains.</p>
    <p>For a raised tip, see <a href="${paths.edge}">corner and edge repair</a>. For a bow across the whole card, see <a href="${paths.warp}">warp treatment</a>.</p>
    <p>Planning to grade it? Check <a href="/blog/card-restoration-and-grading/#psa">how treatment may affect PSA grading</a> before you decide.</p>
  </div>
  <div class="faq">
    <details open><summary>What if my card needs cleaning and dent repair?</summary><p id="combined-example"></p><p>The card value affects the dent repair charge. Cleaning stays at its flat rate. We check whether both treatments would help and confirm the total before work starts.</p></details>
    <details><summary>Can I pay for a faster turnaround?</summary><p>Priority scheduling costs an extra S$75 per card when a slot is available. We add it once even if you choose several treatments. Check the <a href="/#queue">current queue</a> before arranging a handover. The card still needs time to settle between treatments.</p></details>
    <details><summary>What if my card is worth S$5,000 or more?</summary><p>We quote structural repairs individually at this value. Send the card number, recent sold prices if available and close-ups of the damage so we can assess it first.</p></details>
    <details><summary>Can I get a quote without travelling?</summary><p>You can get an initial estimate from photos on WhatsApp. We confirm the final price after an in-person inspection, and you decide whether to proceed.</p></details>
  </div>
</section>
<section class="contact" id="handover"><div class="wrap"><div>
  <span class="kicker">Meeting by arrangement</span>
  <h2>How to hand over a card in Singapore</h2>
  <p>Send a full photo of the front, one of the back and a close-up of the mark. For a dent or crease, shine a light across the card from the side.</p>
  <p>We’ll discuss what could improve, then agree on a public meeting place and time with you in Singapore. Wait for confirmation before travelling. We verify your signed approval for each quote before work starts. See <a href="/about/#handover">how to follow your card through to return</a>.</p>
</div><a href="${chat}" class="btn">Free WhatsApp assessment <span aria-hidden="true">↗</span></a></div></section>`;
  return {s, config, title, url, image, schema, content};
}
