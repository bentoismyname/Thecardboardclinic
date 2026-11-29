import {mkdir,copyFile,cp,rm,readFile,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
for(const file of ['index.html','brand.css','app.js','scroll-hero.css','clinic.css','scroll-hero.js','before-after.js','reveal.js','buttons.js','robots.txt','sitemap.xml']) await copyFile(file,'dist/'+file);
await cp('assets','dist/assets',{recursive:true});
await cp('blog','dist/blog',{recursive:true});
await mkdir('dist/admin',{recursive:true});
await writeFile('dist/admin/index.html','<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Staff sign in</title><script>location.replace("/#admin")</script><a href="/#admin">Staff sign in</a>');
// Reuse the same gallery and app on the legacy hash URL and the crawlable page.
const homepage = await readFile('index.html', 'utf8');
const homeUrl = 'https://www.thecardboardclinic.com/';
const portfolioUrl = homeUrl + 'portfolio/';
const title = 'Trading Card Restoration Portfolio | Cardboard Clinic';
const description = 'Compare before-and-after photos of trading card dents, creases and surface haze treated by Cardboard Clinic in Singapore.';
const portfolioPage = homepage
  .replace('<head>', '<head>\n<base href="/">')
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  .replace(/((?:property="og:title"|name="twitter:title") content=")[^"]*/g, `$1${title}`)
  .replace(/((?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${description}`)
  .replace(`rel="canonical" href="${homeUrl}"`, `rel="canonical" href="${portfolioUrl}"`)
  .replace(`property="og:url" content="${homeUrl}"`, `property="og:url" content="${portfolioUrl}"`)
  .replace('<main id="publicView">', '<main id="publicView" hidden>')
  .replace('id="portfolioView" class="app-view pf-page" hidden', 'id="portfolioView" class="app-view pf-page"')
  .replace('<h2>Before &amp; after.</h2>', '<h1>Before &amp; after.</h1>');
await mkdir('dist/portfolio', {recursive: true});
await writeFile('dist/portfolio/index.html', portfolioPage);

console.log('Static site built in dist/');
