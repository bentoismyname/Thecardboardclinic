export const testimonialsPath='/testimonials/';
export function testimonials({home,brand,whatsapp,config}) {
  const url=home+'testimonials/', title='Singapore Card Repair Reviews | '+brand;
  const s={description:'Read feedback shared with permission by Cardboard Clinic collectors in Singapore. Explore card repair examples and request a free photo assessment.',
    width:1672,height:941,alt:'Card under a microscope at the Cardboard Clinic workbench'};
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'CollectionPage',url,name:title,description:s.description,inLanguage:'en-SG',
      isPartOf:{'@id':home+'#website'},about:{'@id':home+'#business'},breadcrumb:{'@id':url+'#breadcrumbs'}},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:home},{'@type':'ListItem',position:2,name:'Collector reviews',item:url}]}]};
  const content=`<div class="wrap checkup">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Collector reviews</nav>
    <span class="kicker">Cardboard Clinic · Singapore</span>
    <h1>In our collectors’ <em>own words</em></h1>
    <p>These collectors gave us permission to share their feedback. Each card starts in a different condition. For a closer look at what changed and what remained, explore our <a href="/portfolio/">before-and-after portfolio</a>.</p>
    <section aria-label="Customer testimonials" class="voices" id="voices" aria-busy="true">
      <p role="status">Loading collector reviews…</p>
    </section>
    <noscript>Enable JavaScript to read the current published reviews.</noscript>
    </div>
    <section class="contact"><div class="wrap"><div><h2>Considering a repair?</h2>
    <p>Try the <a href="/pokemon-card-repair-assessment-singapore/">free card assessment</a> or send photos of both sides and a close-up. We’ll explain the options and limits before you decide. Read <a href="/about/#standards">how we assess cards</a>.</p></div>
    <a class="btn" href="${whatsapp}?text=Hi%20Cardboard%20Clinic%2C%20could%20you%20assess%20my%20card%3F">Ask on WhatsApp ↗</a></div></section>`;
  return {kind:'testimonials',s,config,title,url,image:home+'assets/portfolio-hero.webp',schema,content};
}
