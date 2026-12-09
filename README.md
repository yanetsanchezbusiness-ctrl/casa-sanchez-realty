# Casa Sanchez Realty & Brokerage — Website

A static website (HTML/CSS/JS, no build step needed to view) for a bilingual real estate brokerage based in Kissimmee, FL, serving Orlando and Central Florida. Ready to host free on **GitHub Pages**.

## Files
- `index.html` — home page: a short preview of each page (3 areas, 3 featured homes, services, contact banner)
- `about.html` (broker, agents, philosophy, careers), `areas.html` (all city cards), `properties.html` (all listings + recently sold), `services.html` (services + process), `contact.html` (contact form), `search.html` (Stellar MLS search)
- `areas/*.html` — one SEO page per city (Kissimmee, Orlando, St. Cloud, Lake Nona, Winter Park, Winter Garden, Clermont, Sanford, Oviedo)
- `areas/areas.json` — the text for every city page
- `tools/build-areas.ps1` — rebuilds the city pages and `sitemap.xml` from `areas.json`
- `styles.css` — colors and layout (brand colors at the top under `:root`)
- `script.js` — listings (edit the `LISTINGS` list: price, details, description) and the contact forms
- `listing.html` — one page per listing, `listing.html?id=<id>`, drawn from `LISTINGS`; photos go in `images/listings/<id>/1.jpg, 2.jpg, ...`
- `sitemap.xml`, `robots.txt`, `favicon.svg`

## Add or edit a city
1. Edit `areas/areas.json` (copy an existing city block for a new one).
2. Run: `powershell -ExecutionPolicy Bypass -File tools\build-areas.ps1`
3. For a new city, also add a card to `areas.html`, a link in the footer of every page, and an option in the Area list of `contact.html`.

## Business details
Office: 8803 Futures Dr, Suite 14B, Orlando, FL 32819 · (321) 900-1799 · yanet@casasanchezrealty.com
Hours: Mon–Thu 9–5, Fri 9–12. These appear in `contact.html` (Contact section), every page footer, the structured data in the `<head>` of `index.html`, and in `tools/build-areas.ps1` (city pages).

## Still to replace
- Brokerage license number (footers)
- Sample listings in `script.js`
- Remaining stock photos (from Unsplash): hero, city pages and listings. Your photos are in `images/`.

## SEO included
- Unique title, meta description and canonical URL on every page
- Schema.org structured data: RealEstateAgent (local business), WebSite, BreadcrumbList and FAQPage on city pages
- Open Graph / Twitter tags for link previews, geo tags, `sitemap.xml`, `robots.txt`
- Keyword-focused headings ("Kissimmee Real Estate", "Homes for Sale in Kissimmee, FL"), internal links between city pages, descriptive image alt text, lazy-loaded images and a preloaded hero image

After launch: create a **Google Business Profile** for the office, submit `sitemap.xml` in **Google Search Console**, and keep your name, address and phone identical everywhere they appear online.

## Publish on GitHub Pages
1. Create a repository on GitHub (e.g. `casa-sanchez-realty`) and push these files.
2. **Settings → Pages**: Source *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Custom domain: enter `casasanchezrealty.com` under **Settings → Pages → Custom domain**, then point the domain's DNS (at GoDaddy) to GitHub Pages. The canonical URLs and sitemap assume this domain; if you use a different address, run `tools\build-areas.ps1 -Site https://your-address` and update the URLs in `index.html` and `robots.txt`.

## Contact form
The form sends messages through Web3Forms (free, 250 a month) to the email on the Web3Forms account (app.web3forms.com, signed in with yanetsanchezbusiness@gmail.com). The access key is `WEB3FORMS_KEY` in `script.js`.
