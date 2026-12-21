import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';

const site = 'https://www.thecardboardclinic.com';
const guide = '/pokemon-card-repair-cost-singapore/';
const read = path => readFileSync('dist/' + path, 'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pages = new Map();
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
  assert.equal(image.origin, site);
  assert.ok(existsSync('dist' + image.pathname), image.href);

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, data]) => {
      const schema = JSON.parse(data);
      assert.equal(schema['@context'], 'https://schema.org');
      return schema['@graph'] || schema;
    });
  const types = new Set(schemas.map(schema => schema['@type']));
  const path = new URL(url).pathname;
  const expected = {
    '/': ['WebSite', 'LocalBusiness', 'Service'],
    '/portfolio/': ['ImageGallery'],
    '/pokemon-card-cleaning-singapore/': ['WebPage', 'Service', 'BreadcrumbList'],
    '/pokemon-card-restoration-singapore/': ['WebPage', 'Service', 'BreadcrumbList'],
    [guide]: ['WebPage','BreadcrumbList'],
    '/blog/': ['Blog']
  }[path] || ['BlogPosting', 'BreadcrumbList'];
  for (const type of expected) assert.ok(types.has(type), `${url} missing ${type}`);
  assert.equal(meta('og:type'), types.has('BlogPosting') ? 'article' : 'website');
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
    for (const photo of service.image) assert.ok(html.includes('src="' + new URL(photo).pathname + '"'));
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
      assert.ok(html.includes('href="/pokemon-card-restoration-singapore/#prices"'), url);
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
