import {readFileSync} from 'node:fs';
import {pricePath} from './price-guide.mjs';

export const studies = JSON.parse(readFileSync(new URL('case-studies.json',import.meta.url),'utf8'));
export const studyPath = study => '/portfolio/' + study.slug + '/';
const labels = ['Before','After'];

// Only use the approved public portfolio bucket. Keep the source photos at their original URLs.
export function photoURL(file, bucket) {
  if (/^\/assets\/cases\/case-\d+-(before|after)\.webp$/.test(file)) return file;
  if (!/^[0-9a-f-]{36}-(before|after)\.jpg$/.test(file)) throw Error('Unexpected case photo');
  return bucket + file;
}

export function studyList() {
  return `<nav class="study-index" id="case-studies" aria-label="Pokémon repair case studies">
    <h2>Pokémon repair case studies</h2>
    <div>${studies.map(item=>`<a href="${studyPath(item)}" data-repair="${item.photos[0][0]}">${item.short} <span aria-hidden="true">↗</span></a>`).join('')}</div>
  </nav>`;
}

export function studyPages({home, brand, whatsapp, paths, bucket, pageLayout, escape}) {
  const gallery = home + 'portfolio/';
  return studies.map(item => {
    const path = studyPath(item), url = new URL(path,home).href;
    const headline = item.name+' '+item.work;
    const name = escape(item.name).replace(/\d+\/[A-Z]+-[A-Z]+/g,'<span class="card-number">$&</span>');
    const service = paths[item.category];
    const treatment = {edge:'corner and edge repair', dent:'dent repair', crease:'crease repair', restoration:'restoration', cleaning:'cleaning'}[item.category];
    const chat = whatsapp+'?text='+encodeURIComponent('Hi Cardboard Clinic, could you assess '+item.enquiry+'? I can send photos of both sides and a close-up.');
    const images = item.photos.map(([file,width,height,alt],i) => {
      const src = photoURL(file,bucket);
      const contentUrl = new URL(src,home).href;
      return {src,width,height,alt,label:labels[i],contentUrl};
    });
    const schema = {
      '@context':'https://schema.org',
      '@graph':[
        {'@type':'Article','@id':url+'#study',url,mainEntityOfPage:url,headline,
          description:item.description,articleSection:'Pokémon card repair case studies',inLanguage:'en-SG',
          datePublished:item.date,dateModified:item.date,
          author:{'@type':'Organization','@id':home+'#business',name:brand,url:home},
          publisher:{'@type':'Organization','@id':home+'#business',name:brand,url:home,logo:home+'assets/logo.png'},
          isPartOf:{'@id':gallery+'#gallery'},about:{'@type':'Service','@id':new URL(service,home).href+'#service'},
          contentLocation:{'@type':'Place',name:'Singapore'},
          image:images.map(({contentUrl,width,height,alt})=>({'@type':'ImageObject',url:contentUrl,contentUrl,width,height,caption:alt}))},
        {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
          {'@type':'ListItem',position:1,name:'Home',item:home},
          {'@type':'ListItem',position:2,name:'Portfolio',item:gallery},
          {'@type':'ListItem',position:3,name:headline,item:url}]}
      ]
    };
    const pair = images.map(({src,width,height,alt,label})=>`<a href="${src}" class="study-photo" aria-label="Enlarge ${label.toLowerCase()} photo">
      <span>${label}<span aria-hidden="true">↗</span></span>
      <img src="${src}" width="${width}" height="${height}" alt="${escape(alt)}" fetchpriority="high">
    </a>`).join('');
    const related = studies.filter(other=>other!==item).map(other=>`<a href="${studyPath(other)}">${other.short} <span aria-hidden="true">→</span></a>`).join('');
    const date = new Date(item.date+'T12:00:00Z').toLocaleDateString('en-SG',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Singapore'});
    const content = `<article class="study">
<section class="wrap study-intro">
  <div>
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/portfolio/">Portfolio</a> / Case study</nav>
    <span class="kicker">Cardboard Clinic · Singapore</span>
    <h1>${name} <em>${item.work}</em></h1>
    <p class="study-lead">${item.intro}</p>
    <p class="study-date">By <a href="/about/">Cardboard Clinic</a> · Published <time datetime="${item.date}">${date}</time></p>
  </div>
  <figure class="comparison-photos">
    <div>${pair}</div>
    <figcaption>${item.caption}</figcaption>
  </figure>
</section>
<section class="care">
  <div class="wrap study-story">
    <div>
      <span class="kicker">Assessment and treatment</span>
      <h2>${item.heading}</h2>
      <p>${item.condition}</p>
      <p>${item.treatment}</p>
      <h2>${item.resultHeading}</h2>
      <p>${item.result}</p>
      <p>Shared with the collector’s permission. Read <a href="/about/#standards">how we evaluate before and after photos</a>.</p>
      <p><a href="${item.guide}">${item.guideText} →</a></p>
    </div>
    <aside>
      <span class="kicker">Collector’s photo guide</span>
      <h2>Seeing a similar mark?</h2>
      <p>${item.tip}</p>
      <a class="btn light" href="${chat}">Free WhatsApp assessment <span aria-hidden="true">↗</span></a>
    </aside>
  </div>
</section>
<section class="contact"><div class="wrap"><div>
  <h2>Card ${treatment} in Singapore</h2>
  <p>Check our <a href="${service}#prices">${treatment} rates in SGD</a> and send photos for a first assessment. If we need to inspect the card in person, we’ll agree on a <a href="${pricePath}#handover">public meeting place and time in Singapore</a> with you.</p>
  <p>Results depend on the card. If you plan to submit yours for grading, <a href="/blog/card-restoration-and-grading/#psa">review the grading risks</a> before treatment.</p>
</div><a href="${pricePath}" class="btn">Compare repair costs <span aria-hidden="true">→</span></a></div></section>
</article>
<nav class="wrap study-more" aria-label="Other Pokémon repair case studies">
  <a href="/portfolio/#case-studies">All case studies</a>${related}
</nav>
<dialog id="photo-viewer" aria-labelledby="photo-stage">
  <div><strong id="photo-stage" aria-live="polite"></strong><button type="button" class="swap"></button><button type="button" class="close" autofocus>Close</button></div>
  <div class="photo-original"></div>
</dialog>`;
    const preview = images[0];
    const s = {width:preview.width,height:preview.height,alt:escape(preview.alt),description:item.description};
    const html = pageLayout({s,title:item.title,url,image:preview.contentUrl,schema,content,articleDate:item.date});
    return {path,html};
  });
}
