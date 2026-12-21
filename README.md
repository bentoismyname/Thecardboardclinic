# Cardboard Clinic

Trading card assessment, care and restoration website, refreshed with the approachable collector identity. Deep teal, seafoam, warm ivory and restrained apricot accents. Cardboard Clinic stands independently, without a Cardboard Collective endorsement.

## Run

No install step or build dependencies are required. Run `npm run build` and serve `dist/` to preview all routes, including the portfolio. Run `npm run check` to test pricing, the counter and consent, rebuild the site and check public pages for SEO errors.

## Search and social previews

The production host is `https://www.thecardboardclinic.com`. Keep links and canonical URLs on that host with a trailing slash for each page. The homepage metadata lives in `index.html`. The build uses the marked gallery in that file to create `/portfolio/` with its own title, preview and structured data.

Edit posts in `scripts/blog.py`, then run `python3 -I scripts/blog.py` and commit the generated `blog/` files and `sitemap.xml`. Add any new standalone public routes to the sitemap list in that script. The SEO checks compare the sitemap with the built pages and verify headings, metadata, structured data, internal links and image paths.

The build renders the Singapore cleaning and restoration pages from `scripts/services.mjs`. Their copy and case photos are static. `service-prices.js` reads active public base rates and leaves the estimator link available if rates cannot load.

The Singapore repair cost guide at `/pokemon-card-repair-cost-singapore/` uses `scripts/price-guide.mjs` and the shared service page layout. Its examples combine active public rates with the same ungraded value bands as the homepage calculator. Check both the live table and its fallback when changing pricing logic. Keep the agreed handover wording consistent with the homepage and both services.

Each entry in `scripts/case-studies.json` creates a public article under `/portfolio/`. The two image entries are ordered before, then after. Use approved public portfolio filenames or existing public case assets. Check that both images load, review their captions and keep customer details out of the text. Regenerate the sitemap with `python3 -I scripts/blog.py` and run the checks before publishing.

The articles are static. Hiding a gallery item in the staff dashboard does not unpublish the associated article. To withdraw a story, remove its entry and incoming links, regenerate the sitemap, redeploy and check the old article URL.

The staff sign-in shortcut at `/admin/` has a `noindex` tag and stays out of the sitemap. Leave that shortcut crawlable so search engines can read the tag. Access to records still depends on authentication and database permissions.

## Features retained from v6

- SGD treatment price list, market-value estimator and optional S$75 priority charge
- Customer email/password portal and private per-card progress tracking
- Staff-controlled intake, quotations, photographs, pricing, queue and portfolio
- Mandatory per-card consent acknowledgements, optional marketing permission, typed signature and staff verification before treatment
- Counter starting at 53 completed cards, plus distinct new closed records

## Live configuration

The supplied project has **blank Supabase configuration** and opens in a clearly labelled local demo mode. No customer database or live accounts were supplied. Set the public Supabase URL and anon/publishable key in `window.CARDBOARD_CLINIC_CONFIG` in `index.html` to connect an existing configured project. Never add a service-role key or any secret to browser files or Git.

For a new database, review and run `supabase_setup.sql`. It includes the prior upgrades and v6 consent tables/triggers. `V6_upgrade.sql` is retained for an existing installation that already has the earlier schema. See `SETUP.txt` for operational setup. Real authentication, row-level permissions and storage access need validation against the connected database before accepting customer data.

Customer accounts are provisioned by staff. Customers cannot create intake records themselves. Private card photographs use signed storage URLs. Portfolio photos go into the separate public bucket only after staff confirm publication permission.

## Artwork

`assets/logo.png` is the approved friendly logo adapted for the site. The workbench image is an AI-generated brand illustration, labelled as such on the page. It is not a real treatment result. Replace it with original workbench photography when available. No invented reviews or before/after results have been added.

## Deploy

`npm run build` creates only the public website and assets in `dist/`. Deploy that directory to any static host. Database SQL and setup documents remain outside the public build. `.openai/hosting.json` retains the private preview Site identity.
