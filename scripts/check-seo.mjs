import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';

const site = 'https://www.thecardboardclinic.com';
const edge = '/pokemon-card-corner-edge-repair-singapore/', warp = '/warped-pokemon-card-repair-singapore/', damage = '/pokemon-card-damage-guide-singapore/';
const guide = '/pokemon-card-repair-cost-singapore/';
const read = path => readFileSync('dist/' + path, 'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pages = new Map();
const studies = JSON.parse(readFileSync('scripts/case-studies.json','utf8'));
const bucket = read('index.html').match(/supabaseUrl:"(https:\/\/[a-z0-9]+\.supabase\.co)"/)[1]+'/storage/v1/object/public/portfolio-public/';
// The owner-only monitor needs public OAuth disclosures outside the search index.
const monitorDocs = ['index-monitor/', 'index-monitor/privacy/', 'index-monitor/terms/'];
for (const path of monitorDocs) {
  const doc = read(path + 'index.html');
  assert.match(doc, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(doc, /@gmail\.com|<script\b/i);
  for (const target of monitorDocs) {
    assert.ok(doc.includes(`href="${site}/${target}"`), `Missing ${target} link in ${path}`);
  }
}
assert.ok(existsSync('dist/index-monitor/monitor.css'));
for (const file of readdirSync('dist', {recursive: true})) {
  if (!file.endsWith('index.html') || file === 'admin/index.html') continue;
  if (monitorDocs.some(path => file === path + 'index.html')) continue;
  pages.set(site + '/' + file.slice(0, -'index.html'.length), read(file));
}
assert.deepEqual(urls.sort(), [...pages.keys()].sort(), 'Sitemap must list each public page exactly once');
assert.ok(read('robots.txt').includes('Sitemap: ' + site + '/sitemap.xml'));
assert.doesNotMatch(read('robots.txt'), /^Disallow:\s*\/\s*$/m);
assert.match(read('admin/index.html'), /name="robots" content="noindex/);

const titles = new Set(), descriptions = new Set();
const services = new Map();
for (const [url, html] of pages) {
  function one(pattern) {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, `${url} expected one ${pattern}`);
    return matches[0][1];
  }
  assert.equal(html.split('src="/measurement.js"').length,2,url);
  const meta = name => one(new RegExp(`<meta (?:name|property)="${name}" content="([^"]+)"`, 'g'));
  const title = one(/<title>([^<]+)<\/title>/g);
  const description = meta('description');
  assert.ok(!titles.has(title) && !descriptions.has(description), 'Duplicate search snippet on ' + url);
  titles.add(title);
  descriptions.add(description);
  one(/<h1\b[^>]*>([\s\S]+?)<\/h1>/g);
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g), url);
  assert.doesNotMatch(meta('robots'), /noindex|nofollow/);
  assert.equal(meta('og:url'), url);
  assert.equal(meta('og:title'), title);
  assert.equal(meta('twitter:title'), title);
  assert.equal(meta('og:image'), meta('twitter:image'));
  assert.equal(meta('og:image:alt'), meta('twitter:image:alt'));
  const image = new URL(meta('og:image'));
  const study = studies.find(s => url === site+'/portfolio/'+s.slug+'/');
  const coverStudy = url === site+edge ? studies.find(x=>x.category==='edge') : study;
  if (coverStudy && image.origin !== site) {
    assert.equal(image.href, bucket + coverStudy.photos[0][0]);
  } else {
    assert.equal(image.origin, site);
    assert.ok(existsSync('dist' + image.pathname), image.href);
  }

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, data]) => {
      const schema = JSON.parse(data);
      assert.equal(schema['@context'], 'https://schema.org');
      return schema['@graph'] || schema;
    });
  const types = new Set(schemas.map(schema => schema['@type']));
  const path = new URL(url).pathname;
  assert.ok(html.includes('class="cc-resources"'),url);
  const expected = {
    '/partnerships/':['WebPage','BreadcrumbList'],
    '/pokemon-card-grading-cost-calculator-singapore/':['WebPage','BreadcrumbList','WebApplication'],
    '/pokemon-card-tools/': ['CollectionPage','BreadcrumbList'],
    '/pokemon-card-condition-checker/': ['WebPage','BreadcrumbList','WebApplication'],
    '/pokemon-card-condition-guide/': ['WebPage','BreadcrumbList'],
    '/damaged-pokemon-card-value/': ['WebPage','BreadcrumbList'],
    '/buying-damaged-pokemon-cards-singapore/': ['WebPage','BreadcrumbList'],
    '/inspect-pokemon-cards-before-buying/': ['WebPage','BreadcrumbList'],
    '/how-to-photograph-pokemon-cards/': ['WebPage','BreadcrumbList'],
    '/pokemon-card-factory-defects-vs-damage/': ['WebPage','BreadcrumbList'],

    '/pokemon-card-pre-grading-singapore/': ['WebPage','BreadcrumbList'],
    '/pokemon-card-centering-calculator/': ['WebPage','BreadcrumbList','WebApplication'],
    '/pokemon-card-grading-checklist/': ['WebPage','BreadcrumbList'],

    '/': ['WebSite', 'LocalBusiness', 'Service'],
    '/portfolio/': ['ImageGallery'],
    '/pokemon-card-repair-cost-vs-value-singapore/': ['WebPage','BreadcrumbList'],
    '/testimonials/': ['CollectionPage','BreadcrumbList'],
    '/about/': ['AboutPage','BreadcrumbList'],
    '/pokemon-card-cleaning-singapore/': ['WebPage', 'Service', 'BreadcrumbList'],
    '/pokemon-card-restoration-singapore/': ['WebPage', 'Service', 'BreadcrumbList'],
    '/pokemon-card-dent-repair-singapore/': ['WebPage', 'Service', 'BreadcrumbList'],
    '/pokemon-card-crease-repair-singapore/': ['WebPage', 'Service', 'BreadcrumbList'],
    '/pokemon-card-repair-assessment-singapore/': ['WebPage','BreadcrumbList'],
    '/pokemon-card-whitening-singapore/': ['WebPage','BreadcrumbList'],
    '/pokemon-card-scratches-singapore/': ['WebPage','BreadcrumbList'],
    '/water-damaged-pokemon-cards-singapore/': ['WebPage','BreadcrumbList'],
    [edge]: ['WebPage','Service','BreadcrumbList'],
    [warp]: ['WebPage','Service','BreadcrumbList'],
    [damage]: ['WebPage','ItemList','BreadcrumbList'],
    [guide]: ['WebPage','BreadcrumbList'],
    '/blog/': ['Blog']
  }[path] || [study ? 'Article' : 'BlogPosting', 'BreadcrumbList'];
  for (const type of expected) assert.ok(types.has(type), `${url} missing ${type}`);
  assert.equal(meta('og:type'), types.has('BlogPosting') || types.has('Article') ? 'article' : 'website');
  if (study) {
    const target = site + '/pokemon-card-' + ({edge:'corner-edge-repair',dent:'dent-repair', crease:'crease-repair'}[study.category] || study.category) + '-singapore/';
    assert.ok(html.includes('href="' + new URL(target).pathname + '#prices"'),url);
    assert.equal(schemas.find(s=>s['@type']==='Article').about['@id'],target+'#service');
    const article = schemas.find(schema => schema['@type'] === 'Article');
    const photos = [...html.matchAll(/<img src="([^"]+)" width="(\d+)" height="(\d+)" alt="([^"]+)" fetchpriority="high">/g)];
    assert.equal(article.url,url);
    assert.equal(article.isPartOf['@id'],site+'/portfolio/#gallery');
    assert.equal(article.datePublished,meta('article:published_time'));
    assert.equal(article.contentLocation.name,'Singapore');
    assert.ok(read('sitemap.xml').includes(`<loc>${url}</loc><lastmod>${article.dateModified}</lastmod>`));
    assert.ok(pages.get(site+'/portfolio/').includes(`href="${path}"`));
    assert.equal(photos.length,study.photos.length);
    assert.equal(photos.length,study.combined||study.assessment?1:2);
    assert.equal(article.image.length,study.photos.length+(study.detail?1:0));
    const entry=read('sitemap.xml').split(`<loc>${url}</loc>`)[1].split('</url>')[0];
    for(const img of article.image){
      assert.ok(img.caption && img.width && img.height && html.includes(`src="${img.contentUrl.startsWith(site)?new URL(img.contentUrl).pathname:img.contentUrl}"`));
      assert.ok(entry.includes(`<image:loc>${img.contentUrl}</image:loc>`));
    }
    for (const [i,[file,width,height,alt]] of study.photos.entries()) {
      const src=file.startsWith('/')?file:bucket+file;
      assert.ok(study.combined ? file.endsWith('-before-after.jpg') : file.endsWith(i?'-after.webp':'-before.webp') || file.endsWith(i?'-after.jpg':'-before.jpg'));
      assert.deepEqual(photos[i].slice(1),[src,String(width),String(height),alt]);
      assert.equal(article.image[i].contentUrl,new URL(src,site).href);
      assert.ok(html.includes(`href="${src}" class="study-photo"`));
    }
    assert.equal(article.image[0].contentUrl,image.href);
    assert.ok(html.includes('href="https://wa.me/6598221113?text=') && html.includes(`href="${guide}"`));
    assert.doesNotMatch(html,/supabaseAnonKey|portfolio-private|@gmail\.com/);
  }
  if (path === guide) {
    const pageInfo = schemas.find(s => s['@type'] === 'WebPage');
    assert.equal(pageInfo.url, url);
    assert.equal(pageInfo.publisher['@id'],site + '/#business');
    assert.ok(html.includes('id="handover"') && html.includes('href="/#pricing"'));
    assert.ok(html.includes('href="https://wa.me/6598221113?text='));
    assert.match(html, /<table id="rate-examples" hidden>/);
    assert.deepEqual([...html.matchAll(/data-value="(\d+)"/g)].map(m=>Number(m[1])),[100,350,1500]);
    for (const from of ['/', '/portfolio/', '/blog/', '/pokemon-card-cleaning-singapore/', '/pokemon-card-restoration-singapore/']) {
      assert.ok(pages.get(site + from).includes(`href="${guide}"`), `${from} missing price guide`);
    }
  }
  if (types.has('Service')) services.set(url, schemas.find(s => s['@type'] === 'Service'));
  if (types.has('WebPage') && types.has('Service')) {
    const service = services.get(url);
    assert.equal(service.url, url);
    assert.equal(service.areaServed.name, 'Singapore');
    assert.equal(service.provider['@id'], site + '/#business');
    assert.ok(html.includes('<h1>' + service.serviceType + ' <em>in Singapore</em></h1>'));
    assert.ok(html.includes('href="https://wa.me/6598221113?text='));
    for (const from of ['/', '/portfolio/', '/blog/']) {
      assert.ok(pages.get(site + from).includes(`href="${path}"`), `${from} missing ${path}`);
    }
    for (const photo of service.image) {
      const src = new URL(photo);
      if (src.origin !== site) assert.ok(path === edge && coverStudy.photos.some(([file])=>bucket+file===photo));
      assert.ok(html.includes('src="' + (src.origin===site?src.pathname:photo) + '"'));
    }
    assert.ok(html.includes('href="/#pricing"') && html.includes('data-service='));
  }
  const post = schemas.find(schema => schema['@type'] === 'BlogPosting');
  if (post) {
    assert.equal(post.url, url);
    assert.ok(read('sitemap.xml').includes(`<loc>${url}</loc><lastmod>${post.dateModified}</lastmod>`), url);
    assert.ok(html.includes(`<time datetime="${post.dateModified}">`), url);
    assert.ok(post.dateModified >= post.datePublished, url);
    const figure = one(/<figure class="bl-fig[^"]*"[^>]*>([\s\S]*?)<\/figure>/g);
    const photos = [...figure.matchAll(/<img src="([^"]+)"/g)].map(([, src]) => site + src);
    assert.deepEqual(post.image, photos, url);
    assert.equal(photos[0], meta('og:image'));
    assert.doesNotMatch(figure, /loading="lazy"/);
    if (['/blog/can-a-dented-pokemon-card-be-fixed/', '/blog/creased-trading-card-repair/'].includes(path)) {
      assert.equal(new Set(photos).size, 2);
      assert.match(figure, />Before<[\s\S]*>After</);
      assert.ok(html.indexOf(figure) < html.indexOf('<h2'), url);
      const repair = path.includes('dented') ? 'dent' : 'crease';
      assert.ok(html.includes(`href="/pokemon-card-${repair}-repair-singapore/#prices"`), url);
      assert.ok(html.includes('href="/#pricing"'), url);
    }
  }

  const base = new URL(html.match(/<base href="([^"]+)"/)?.[1] || url, url);
  for (const [, ref] of html.matchAll(/<(?:a|link|img|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(ref, base);
    if (target.origin !== site) continue;
    const page = pages.get(site + target.pathname);
    if (page && target.hash) {
      const id = target.hash.slice(1);
      assert.ok(page.includes(`id="${id}"`) || page.includes(`id="${id}View"`), `${url} → ${ref}`);
    } else {
      assert.ok(page || (target.pathname.includes('.') && existsSync('dist' + target.pathname)), `${url} → ${ref}`);
    }
  }
}
const home = pages.get(site + '/');
const hero = home.match(/<div class="hero-copy">([\s\S]*?)<\/section>/)[1];
for (const [repair, photo, codes] of [['dent','02',['dent']], ['crease','03',['crease','complex']]]) {
  const path = '/pokemon-card-' + repair + '-repair-singapore/';
  const page = pages.get(site + path);
  assert.deepEqual([...page.matchAll(/data-service="([^"]+)"/g)].map(m=>m[1]), codes);
  assert.deepEqual(services.get(site + path).image, ['before','after'].map(side =>
    site + '/assets/cases/case-' + photo + '-' + side + '.webp'));
  assert.ok(page.includes(encodeURIComponent('Pokémon card ' + repair + ' repair')));
  assert.ok(pages.get(site + guide).includes('href="' + path + '"'));
}
const assessment = pages.get(site+'/pokemon-card-repair-assessment-singapore/');
assert.equal(new Set([...assessment.matchAll(/data-mark="([^"]+)"/g)].map(m=>m[1])).size,8);
assert.ok(assessment.includes('/assessment.js') && assessment.includes('/service-prices.js'));
const visual = pages.get(site+damage);
for (const item of studies) {
  assert.ok(visual.includes(`href="/portfolio/${item.slug}/"`));
  for (const [file] of item.photos) assert.ok(visual.includes(`src="${file.startsWith('/')?file:bucket+file}"`));
}
for (const [path,code] of [[edge,'edge'],[warp,'warp']]) {
  assert.ok(visual.includes(`href="${path}"`));
  assert.ok(pages.get(site+path).includes(`data-service="${code}"`));
  assert.ok(pages.get(site+guide).includes(`href="${path}"`));
}
// Measure reachability from the public homepage, excluding hidden app views.
const depth = new Map([[site+'/',0]]);
for (const [url, distance] of depth) {
  const html = pages.get(url).replace(/<section id="portfolioView"[\s\S]*?<footer /, '<footer ');
  if (url !== site+'/about/') assert.ok(html.includes('href="/about/"'),url);
  for (const [,href] of html.matchAll(/<a\b[^>]*? href="(\/[^"]*)"/g)) {
    const target = new URL(href,site);
    const key = target.origin + target.pathname;
    if (pages.has(key) && !depth.has(key)) depth.set(key,distance+1);
  }
}
assert.equal(depth.size,pages.size,'Every sitemap URL should be reachable from home');
assert.ok(Math.max(...depth.values()) <= 2);
const about = pages.get(site+'/about/');
assert.doesNotMatch(about,/supabaseAnonKey|service-prices.js|@gmail\.com/);
assert.ok(about.includes('id="handover"') && about.includes('id="standards"'));
console.log('Homepage link depth:', [...new Set(depth.values())].map(d=>[d,[...depth.values()].filter(n=>n===d).length]));
const related = services.get(site + '/').isRelatedTo;
for (const [url, service] of services) {
  if (url === site + '/') continue;
  assert.ok(hero.includes(`href="${new URL(url).pathname}"`), url);
  const reference = related.find(s => s.url === url);
  assert.equal(reference?.['@id'], service['@id'], url);
  assert.equal(reference?.name, service.name, url);
}
for (const view of ['admin', 'portal', 'privacy', 'terms', 'portfolio']) {
  assert.ok(home.includes(`<section id="${view}View" data-nosnippet`), view);
}
const portfolio = pages.get(site + '/portfolio/');
assert.match(portfolio, /<main id="portfolioView"/);
assert.doesNotMatch(portfolio, /id="(?:public|admin|portal)View"/);
assert.match(portfolio, /<img src="assets\/cases\//);
assert.doesNotMatch(portfolio, /Published restoration cases will appear here/);
for (const anchor of ['edge-dent','surface-crease','surface-cleaning']) {
  assert.ok(portfolio.includes(`class="pf-case" id="${anchor}"`), anchor);
  assert.ok([...pages.values()].some(html => html.includes(`href="/portfolio/#${anchor}"`)), anchor);
}
console.log(`Passed SEO checks for ${pages.size} pages, their metadata, structured data, links and sitemap.`);
