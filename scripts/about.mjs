import {pricePath} from './price-guide.mjs';

export const aboutPath = '/about/';
export function aboutPage({home, brand, whatsapp, paths}) {
  const url = new URL(aboutPath,home).href;
  const title = 'About Cardboard Clinic | Trading Card Repair in Singapore';
  const image = home + 'assets/cases/case-02-before.webp';
  const s = {
    description: 'Meet Cardboard Clinic, an independent trading card repair service in Singapore. See our work, how we agree on a quote and how you track your card.',
    alt: 'A pressure mark near the edge of a Pokémon card before dent reduction',
    width:534, height:788
  };
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'AboutPage','@id':url+'#page',url,name:title,description:s.description,inLanguage:'en-SG',
      isPartOf:{'@id':home+'#website'},breadcrumb:{'@id':url+'#breadcrumbs'},
      mainEntity:{'@type':'Organization','@id':home+'#business',name:brand,url:home,
        logo:home+'assets/logo.png',telephone:'+6598221113',areaServed:{'@type':'Country',name:'Singapore'}}},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:home},
      {'@type':'ListItem',position:2,name:'About Cardboard Clinic',item:url}]}
  ]};
  const chat = whatsapp + '?text=' + encodeURIComponent('Hi Cardboard Clinic, could I send three photos for a free card assessment?');
  const content = `<section class="wrap hero">
  <div>
    <span class="kicker">Independent card repair · Singapore</span>
    <h1>About <em>Cardboard Clinic</em></h1>
    <p>We help collectors in Singapore care for Pokémon and other trading cards. When you send us a photo, tell us which mark you notice first.</p>
    <p>Cardboard Clinic is one of <a class="guide-link" href="https://www.benjamintoh.com/?utm_source=thecardboardclinic.com&amp;utm_medium=referral&amp;utm_campaign=benjamin_network#ventures">Benjamin Toh’s ventures</a>. His work spans furniture making, interior design and trading card care.</p>
    <p>A dent that catches the light in a display case might barely show in a binder. Tell us how you keep your card and whether you plan to grade it. Sometimes we’ll recommend leaving it alone.</p>
    <div class="actions"><a class="btn" href="#handover">How handover works ↓</a><a class="more" href="/portfolio/#case-studies">See our work →</a></div>
  </div>
  <figure><div class="pair">
    <div><img src="/assets/cases/case-02-before.webp" width="534" height="788" alt="${s.alt}" fetchpriority="high"><span>Before</span></div>
    <div><img src="/assets/cases/case-02-after.webp" width="534" height="788" alt="The same blue border with a softer shadow below the registered mark after treatment" fetchpriority="high"><span>After</span></div>
  </div><figcaption><strong>Edge dent</strong><a href="/portfolio/pokemon-card-edge-dent/">Read the case study →</a></figcaption></figure>
</section>
<section class="care" id="handover"><div class="wrap split">
  <div class="issues"><h2>From first photo to handover</h2>
    <div><h3>Start with three photos</h3><p>Send the front, back and a close-up on WhatsApp. Side lighting helps us see a dent or crease. The photo assessment is free. We’ll explain what we can tell from the images and what needs a closer look.</p></div>
    <div><h3>Agree on a public meeting place</h3><p>We meet by appointment at a public location in Singapore that works for both of us. Confirm the time and place with us before travelling. We have no walk-in counter.</p></div>
    <div><h3>Approve the work for each card</h3><p>After inspection, we explain the proposed treatment, remaining risks and price in SGD. You review and sign the quote and treatment scope for each card. Work starts only after we verify your approval.</p></div>
    <div><h3>Follow your card through to return</h3><p>Once your account is set up, use your <a href="/#portal">private card tracker</a> to check progress and photos. Before we return your card, we add the final photos and explain any marks that remain.</p></div>
  </div>
  <aside><span class="kicker">Before you decide</span><h2>What would it cost?</h2>
    <p>Surface cleaning has a flat rate. For structural work, the price depends on the treatment and the card’s current ungraded value. If you’re unsure of that value, tell us when you send your photos.</p>
    <a href="${pricePath}" class="btn light">Compare SGD estimates →</a>
    <p>Have a deadline? Check the <a class="guide-link" href="/#queue">current queue</a> and ask about timing before arranging a meeting.</p>
  </aside>
</div></section>
<section class="wrap split questions" id="standards">
  <div><span class="kicker">How we judge a result</span><h2>What changed, and what remains?</h2>
  <p>Look just below the ® symbol in the photos above. The dark line in the blue border looks softer after <a href="${paths.dent}">dent reduction</a>. Changing the angle of the light can reveal a mark that’s hard to see straight on.</p>
  <p>In our <a href="/portfolio/charizard-ex-276-xy-p-corner-lift/">Charizard EX corner repair</a>, the edge sat more evenly but a fine line remained. We describe those limits so you can decide whether a similar result would be worth it for your card.</p>
  <p><a href="/#reviews">Read feedback from collectors →</a></p></div>
  <div class="faq">
    <details open><summary>What can’t you repair?</summary><p><a href="${paths.cleaning}">Cleaning</a> may lift residue. <a href="${paths.crease}">Crease reduction</a> may soften a ridge. Neither replaces missing ink or foil. We don’t trim edges, recolour artwork or add fillers. We may decline work if it could make the damage worse.</p></details>
    <details><summary>Will treatment improve my grade?</summary><p>We can’t promise a grade. We’re independent of grading companies and card publishers. Some treatments can affect grading eligibility. Read our <a href="/blog/card-restoration-and-grading/">grading guide</a> before choosing a treatment.</p></details>
    <details id="photos"><summary>Will my photos appear online?</summary><p>We ask permission before publishing a collector’s photos or feedback. Your private tracker is separate from our <a href="/portfolio/">public portfolio</a>. You can ask us about photo use before handing over your card.</p></details>
  </div>
</section>
<section class="contact"><div class="wrap"><div><h2>Show us the mark</h2><p>Send three photos to +65 9822 1113. Tell us if you’ve already tried to clean or flatten the card so we can factor that into the assessment.</p></div>
<a class="btn" href="${chat}">Free WhatsApp assessment ↗</a></div></section>`;
  return {kind:'about',s,title,url,image,schema,content};
}
