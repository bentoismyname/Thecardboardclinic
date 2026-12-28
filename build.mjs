import {related} from './scripts/related.mjs';
import {studies, studyList, studyPath, photoURL} from './scripts/case-studies.mjs';
import {mkdir, copyFile, cp, rm, readFile, writeFile} from 'node:fs/promises';
import {buildServices} from './scripts/services.mjs';

await rm('dist', {recursive: true, force: true});
await mkdir('dist', {recursive: true});
for (const file of ['brand.css','app.js','enquiry.js','scroll-hero.css','clinic.css','scroll-hero.js','reveal.js','buttons.js','robots.txt','sitemap.xml','services.css','service-prices.js','assessment.js','testimonials.js','measurement.js','value.js','grading.js','resources.css','grading-cost.js','library.js','grading.css','collector.css','condition.js','case-studies.css','case-photos.js']) {
  await copyFile(file, 'dist/' + file);
}
await cp('assets', 'dist/assets', {recursive: true});
await cp('blog', 'dist/blog', {recursive: true});
await cp('index-monitor', 'dist/index-monitor', {recursive: true});
await mkdir('dist/admin', {recursive: true});
await writeFile('dist/admin/index.html', '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Staff sign in</title><script>location.replace("/#admin")</script><a href="/#admin">Staff sign in</a>');

// Share the header, gallery and footer with /#portfolio, without copying the other views.
const homepage = (await readFile('index.html', 'utf8')).replace('<!-- Case study directory -->', studyList());
await writeFile('dist/index.html', homepage);
for (const {path,html} of buildServices(homepage)) {
  await mkdir('dist' + path, {recursive:true});
  await writeFile('dist' + path + 'index.html', html);
}
function section(name) {
  const start = `<!-- Start ${name} -->`;
  const end = `<!-- End ${name} -->`;
  const from = homepage.indexOf(start);
  const to = homepage.indexOf(end);
  if (from < 0 || to < from) throw new Error(`Missing ${name} markers in index.html`);
  return homepage.slice(from + start.length, to);
}
const gallery = section('gallery')
  .replace(/<h2>(.*?)<\/h2>/, '<h1>$1</h1>')
  .replace('loading="lazy"', 'fetchpriority="high"');

const home = 'https://www.thecardboardclinic.com/';
const url = home + 'portfolio/';
const title = 'Pokémon Card Restoration Before and After | Cardboard Clinic';
const description = 'See Pokémon cards before and after dent reduction, crease repair and surface cleaning in Singapore. Compare close-up photos and learn which marks can remain.';
const image = home + 'assets/portfolio-hero.webp';
const alt = 'A card under a digital microscope at the Cardboard Clinic workbench';
const metadata = {
  description,
  'og:title': title, 'og:description': description, 'og:url': url,
  'og:image': image, 'og:image:alt': alt, 'og:image:width': '1672', 'og:image:height': '941',
  'twitter:title': title, 'twitter:description': description, 'twitter:image': image, 'twitter:image:alt': alt
};
const bucket=homepage.match(/supabaseUrl:"(https:\/\/[a-z0-9]+\.supabase\.co)"/)[1]+'/storage/v1/object/public/portfolio-public/';
const schema = {
  '@context': 'https://schema.org', '@type': 'ImageGallery', '@id': url + '#gallery',
  url, name: title, description, inLanguage: 'en-SG',
  isPartOf: {'@id': home + '#website'},
  publisher: {'@id': home + '#business', '@type': 'Organization', name: 'Cardboard Clinic', url: home},
  hasPart: studies.map(study => ({'@type':'Article','@id':new URL(studyPath(study),home).href+'#study',name:study.short})),
  primaryImageOfPage: {'@type': 'ImageObject', contentUrl: image},
  image: studies.flatMap(item=>[...item.photos,...(item.detail?[item.detail]:[])].map(([file,width,height,caption])=>({
    '@type':'ImageObject',contentUrl:new URL(photoURL(file,bucket),home).href,width,height,caption
  }))),
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: home},
      {'@type': 'ListItem', position: 2, name: 'Portfolio', item: url}
    ]
  }
};
const portfolioPage = homepage
  .replace(section('views'), `\n<main id="portfolioView" class="app-view pf-page">${gallery}</main>\n`)
  .replace('<head>', '<head>\n<base href="/">')
  .replace(/<meta name="google-site-verification"[^>]*>\n/g, '')
  .replace('href="#process">Skip to content', 'href="/portfolio/#cases">Skip to content')
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  .replace(/<meta (name|property)="([^"]+)" content="[^"]*">/g, (tag, attr, key) =>
    Object.hasOwn(metadata, key) ? `<meta ${attr}="${key}" content="${metadata[key]}">` : tag)
  .replace(/<link rel="canonical" href="[^"]+">/, `<link rel="canonical" href="${url}">`)
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
  .replace(/<script src="(?:scroll-hero|reveal)\.js"><\/script>\n/g, '');
await mkdir('dist/portfolio', {recursive: true});
await writeFile('dist/portfolio/index.html', portfolioPage);

// Limit measurement to public sitemap entries, excluding the admin and monitor documents.
const sitemap = await readFile('dist/sitemap.xml','utf8');
for (const [,link] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const file = 'dist'+new URL(link).pathname+'index.html';
  const html = await readFile(file,'utf8');
  await writeFile(file,related(new URL(link).pathname,html).replace('</head>','<script defer src="/measurement.js"></script>\n</head>'));
}
console.log('Static site built in dist/');
