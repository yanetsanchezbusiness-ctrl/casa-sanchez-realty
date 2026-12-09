// ---- Properties: edit this list to show your real listings ----
// Each listing gets its own page on the site: listing.html?id=<id>.
// id: also the photo folder, images/listings/<id>/ with photos named 1.jpg, 2.jpg, ...; photos = how many.
// area must match a city name (e.g. "Kissimmee", "St. Cloud") so the listing also shows on that city's page.
// For land, leave out beds/baths/sqft and set acres (and lot, e.g. "60 x 100").
// facts: extra rows for the details table. desc: the description, one string per paragraph.
// url: the listing on Stellar MLS Home Search (keep ?referrer=272567371 so inquiries come to you).
const LISTINGS = [
  { id: "195-e-cedarwood-kissimmee", type: "sale", name: "195 E Cedarwood Cir", price: 350000, area: "Kissimmee", zip: "34743",
    beds: 3, baths: 2, sqft: 1390, note: "Single family", photos: 12, mls: "S5161398", agent: "Manny Lopez", listed: "Nov 13, 2026",
    facts: [["Property type", "Single family residence"], ["Year built", "1984"], ["Stories", "1"], ["Lot", "0.18 acre, fully fenced"], ["Extra living space", "In-law suite"], ["Cooling", "Central air"], ["HOA fee", "None"], ["Property taxes", "$2,446 (2025)"]],
    desc: [
      "Welcome to 195 E Cedarwood Circle, a unique property offering incredible flexibility with a 3-bedroom, 2-bathroom main residence PLUS TWO additional 1-bedroom, 1-bathroom living spaces, each featuring its own private entrance! Whether you're looking for a home that accommodates multiple generations, space for extended family, comfortable guest accommodations, or simply the flexibility of having additional private living areas, this property offers options that are hard to find in one place.",
      "The main residence provides comfortable everyday living, while the two additional living spaces offer privacy and versatility for a variety of needs. The A/C is from 2016, Roof 2019 and a newer Water Heater. Step outside to enjoy the metal-covered patio, a great spot for relaxing, entertaining, or enjoying the Florida weather. The entire property is fully fenced, providing added privacy and outdoor space.",
      "Conveniently located in Kissimmee, you'll appreciate being close to shopping, restaurants, grocery stores, and everyday essentials, with convenient access to major roadways. More space. More flexibility. More possibilities! If you've been searching for a property that offers something beyond the ordinary, this is your opportunity to make it yours. Schedule your private showing today!"],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5161398",
    url: "https://www.stellarmls.com/home-details/195-e-cedarwood-cir-kissimmee-fl-34743/hDJiJPEEOyk?propertySaleType=Sale&referrer=272567371" },
  { id: "108-kilkenny-longwood", type: "sale", name: "108 Kilkenny Ct", price: 505000, area: "Longwood", zip: "32779",
    beds: 3, baths: 2, sqft: 1979, note: "Updated pool home", photos: 12, mls: "S5154698", agent: "Manny Lopez", listed: "Jul 29, 2026",
    facts: [["Property type", "Single family residence"], ["Year built", "1974"], ["Lot", "0.26 acre"], ["Pool", "Private, screen enclosed"], ["Fireplace", "Yes"], ["Garage", "Yes"], ["Cooling", "Central air"], ["HOA fee", "$22.92 / month"], ["Property taxes", "$5,071 (2025)"]],
    desc: [
      "Welcome to 108 Kilkenny Court, a beautifully updated pool home in the sought-after Wekiva Hunt Club community. Offering 1,979 square feet of single-story living on an oversized 0.26-acre lot, this home combines modern updates, inviting indoor spaces, and the Florida lifestyle buyers are searching for.",
      "The bright, open layout features a cozy living-room fireplace, updated light fixtures, and ceiling fans throughout. At the center of the home, the renovated kitchen impresses with new cabinetry, a spacious island, new 2026 countertops, brand-new Samsung stainless-steel appliances, and a new sliding glass door that opens to the outdoor living area. Both bathrooms have also been renovated with fresh, contemporary finishes, while a second new sliding door in the primary bedroom provides direct access to the backyard.",
      "Step outside to your private retreat, complete with a sparkling screen-enclosed pool, covered patio, and fully fenced yard, perfect for relaxing, entertaining, or enjoying year-round Florida sunshine. Additional highlights include a roof replaced in 2018, A/C replaced approximately two years ago, pool pump replaced last year, and vinyl fencing installed in 2023.",
      "Located just minutes from Publix at Springs Plaza, Wekiva Golf Club, parks, walking trails, and community tennis, pickleball, racquetball, basketball, baseball, and soccer facilities. Outdoor enthusiasts will also appreciate being approximately 10 minutes from Wekiwa Springs State Park, offering spring swimming, kayaking, hiking, and scenic natural beauty.",
      "Updated, spacious, and perfectly positioned for convenience and recreation, this Longwood pool home is ready to impress. Schedule your private showing today!"],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5154698",
    url: "https://www.stellarmls.com/home-details/108-kilkenny-ct-longwood-fl-32779/fxQxcsVvghI?propertySaleType=Sale&referrer=272567371" },
  { id: "1762-howland-deltona", type: "sale", name: "1762 Howland Blvd", price: 265000, area: "Deltona", zip: "32738",
    beds: 2, baths: 3, sqft: 1246, note: "Single family", photos: 12, mls: "S5153260", agent: "Manny Lopez", listed: "Jul 6, 2026",
    facts: [["Property type", "Single family residence"], ["Year built", "1988"], ["Stories", "1"], ["Lot", "0.23 acre"], ["Pool", "Private, screened"], ["Fireplace", "Yes"], ["Garage", "2 car"], ["Extra space", "Permitted salon / office with private entrance"], ["HOA / CDD", "None"], ["Property taxes", "$1,151 (2025)"]],
    desc: [
      "Welcome to 1762 Howland Blvd, Deltona, FL, where comfort, flexibility, and the best of Florida living come together. This beautifully maintained 2-bedroom, 3-bath home offers thoughtful updates, a versatile floor plan, and NO HOA or NO CDD fees. Inside, you'll be welcomed by bright, inviting living spaces anchored by a cozy fireplace, creating the perfect setting for relaxing evenings or gathering with family and friends.",
      "Major updates have already been completed, including a roof (approximately 7 years old), HVAC (approximately 5 years old), and energy-efficient windows and exterior doors (approximately 1.5 years old), giving the next owner added peace of mind. A true standout is the fully permitted salon/office, complete with its own private exterior entrance and full bathroom. Whether you're running a home-based business, welcoming clients, creating a private guest retreat, or simply looking for flexible living space, this unique feature offers endless possibilities.",
      "Step outside to your own private oasis featuring a screened-in volleyball-style pool, thoughtfully designed with approximately 5-foot depths on each end and 6 feet in the center, perfect for entertaining, relaxing, or making lasting memories under the Florida sun.",
      "Conveniently located near shopping, dining, parks, schools, and major highways, this home blends everyday convenience with exceptional versatility. Homes offering this combination of modern updates, a private pool, and a permitted flex space with its own entrance rarely come to market. Don't miss your opportunity to make this Deltona gem your own. Schedule your private showing today!"],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5153260",
    url: "https://www.stellarmls.com/home-details/1762-howland-blvd-deltona-fl-32738/lDQaFxQKeZ3?propertySaleType=Sale&referrer=272567371" },
  { id: "6065-nw-186th-hialeah", type: "sale", name: "6065 NW 186th St #312", price: 260000, area: "Hialeah", zip: "33015",
    beds: 2, baths: 2, sqft: 1004, note: "Condo", photos: 12, mls: "S5122966", agent: "Manny Lopez", listed: "Mar 17, 2025",
    facts: [["Property type", "Condominium"], ["Year built", "1991"], ["Building", "3 stories, gated community"], ["Pets", "Allowed"], ["Cooling", "Central air"], ["HOA fee", "$472.88 / month"], ["HOA includes", "24-hour guard, pool, building maintenance, trash"], ["Property taxes", "$3,129 (2024)"]],
    desc: [
      "Beautiful 2-bed, 2-bath condo in the heart of Miami offers the perfect blend of modern comfort and prime location. Nestled in a well-maintained gated community with a recently replaced roof, you'll have peace of mind knowing that major updates are already taken care of!",
      "Enjoy spacious living areas, flooded with natural light, ideal for entertaining or relaxing. Take advantage of the fantastic amenities in the community, and rest easy knowing the building is in great condition. With an unbeatable location close to shopping, dining, and Miami's best attractions, this condo is perfect for anyone looking for convenience and value. Don't miss out. Schedule your private showing today!"],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5122966",
    url: "https://www.stellarmls.com/home-details/6065-nw-186th-st-unit-312-hialeah-fl-33015/cTgCaEC8CXD?propertySaleType=Sale&referrer=272567371" },
  { id: "2528-absolute-ave-haines-city", type: "rent", name: "2528 Absolute Ave", price: 2500, area: "Haines City", zip: "33844",
    beds: 5, baths: 3, sqft: 2112, note: "Brand new 2025 home", photos: 12, mls: "S5135003", agent: "Yanet Sanchez Tapia", listed: "Sep 18, 2025",
    facts: [["Property type", "Single family residence, for lease"], ["Year built", "2025"], ["Stories", "2, with upstairs loft"], ["Bathrooms", "2 full, 1 half"], ["Garage", "2 car"], ["Lot", "0.11 acre"], ["Cooling", "Central air"], ["Community", "Hamilton Bluff"]],
    desc: [
      "Beautiful brand new home! Be the first one to occupy this stunning Edison two-story home, host to an open-concept layout that combines the kitchen with the living and dining areas, and an outdoor patio is easily reached off the main living space.",
      "Upstairs, five bedrooms surround a versatile loft, including the luxe owner's suite, complete with a generous walk-in closet and en-suite bathroom, at Hamilton Bluff."],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5135003",
    url: "https://www.stellarmls.com/home-details/2528-absolute-ave-haines-city-fl-33844/8FCT6d4DLAn?propertySaleType=Rent&referrer=272567371" },
  { id: "323-preston-cove-st-cloud", type: "rent", name: "323 Preston Cove Dr", price: 2300, area: "St. Cloud", zip: "34771",
    beds: 3, baths: 3, sqft: 1552, note: "Townhouse · built 2024", photos: 12, mls: "S5152614", agent: "Yanet Sanchez Tapia", listed: "Jul 12, 2026",
    facts: [["Property type", "Townhouse, for lease"], ["Year built", "2024"], ["Construction", "Concrete block"], ["Bathrooms", "2 full, 1 half"], ["Garage", "1 car"], ["Smart home", "Connected smart home package"], ["Cooling", "Central air"], ["Community", "Preston Cove"]],
    desc: [
      "Preston Cove community in St. Cloud: a beautiful, spacious concrete block townhome that optimizes living space, featuring 3 bedrooms, 2.5 baths and additional room in the garage that can be used for family or friends visiting or as an office space.",
      "As you enter the foyer, you'll step into a home that reflects an open concept dining area, living room and a spacious kitchen with bar seating. The kitchen is complete with a pantry, stainless steel appliances, and upgraded countertops to gather with friends and family. Towards the back of the townhome, you will find a half bathroom and private entry from the garage.",
      "As you head up to the second floor you are greeted with the 3 bedrooms and 2 bathrooms. The primary bathroom impresses with a double bowl vanity, modern shower/tub space and a spacious walk-in closet. The second floor is complete with two guest bedrooms, an additional bathroom, and an enclosed laundry room. The home also includes a connected smart home technology package, so you can control your home from your smart device while near or away."],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5152614",
    url: "https://www.stellarmls.com/home-details/323-preston-cove-drive-st-cloud-fl-34771/9NLrD1gzVNL?propertySaleType=Rent&referrer=272567371" },
  { id: "4977-cedarbrook-hernando-beach", type: "sale", name: "4977 Cedarbrook Ln", price: 189990, area: "Hernando Beach", zip: "34607",
    land: true, acres: 0.13, lot: "60 x 100", note: "Waterfront lot", photos: 12, mls: "S5136809", agent: "Yanet Sanchez Tapia", listed: "Oct 16, 2025",
    facts: [["Property type", "Vacant land, waterfront"], ["Lot size", "0.13 acre (5,998 sq ft)"], ["Dimensions", "60 x 100"], ["Water access", "Deep saltwater canal to the Gulf of Mexico"], ["Road", "Asphalt"], ["HOA fee", "None"], ["Property taxes", "$1,092 (2024)"]],
    desc: [
      "Prime waterfront lot in Hernando Beach, Florida. Discover the perfect opportunity to build your dream coastal home on this vacant waterfront lot located in the desirable Hernando Beach community.",
      "This exceptional property offers direct access to the Gulf of Mexico via a deep saltwater canal, making it ideal for boating enthusiasts, fishing and those seeking the true Florida waterfront lifestyle. There is no HOA associated with this property. Situated right on the canal, it's a very short waterway trip to the Gulf of Mexico with beautiful afternoons."],
    tour: "https://www.propertypanorama.com/instaview/stellar/S5136809",
    url: "https://www.stellarmls.com/home-details/4977-cedarbrook-ln-hernando-beach-fl-34607/4RtLjww74WA?propertySaleType=Sale&referrer=272567371" },
  { id: "3001-e-21st-alva", type: "sale", name: "3001 E 21st St", price: 20000, area: "Alva", zip: "33920",
    land: true, acres: 0.25, lot: "105 x 104", note: "Corner lot", photos: 4, mls: "S5157836", agent: "Manny Lopez", listed: "Sep 17, 2026",
    facts: [["Property type", "Vacant residential land, corner lot"], ["Lot size", "0.25 acre (10,881 sq ft)"], ["Dimensions", "105 x 104"], ["Road", "Asphalt, concrete"], ["Property taxes", "$359 (2025)"]],
    desc: [
      "Build your future in beautiful Alva! Located on a desirable corner lot, this approximately 0.25-acre residential parcel offers the perfect opportunity to create a custom home in a peaceful Southwest Florida setting. The corner location provides added frontage, convenient access, and greater flexibility when planning your homesite.",
      "Enjoy the quiet, spacious feel Alva is known for while still being within reach of schools, shopping, dining, and everyday conveniences. Outdoor lovers will appreciate nearby access to the Caloosahatchee River and Caloosahatchee Regional Park, offering trails, fishing, paddling, camping, and more.",
      "Whether you're planning your primary residence, a seasonal retreat, or holding land for the future, this property offers an appealing combination of location, space, and potential. Bring your builder, bring your plans, and take the next step toward creating your place in Alva."],
    url: "https://www.stellarmls.com/home-details/3001-e-21st-st-alva-fl-33920/ljLDkKV8gni?propertySaleType=Sale&referrer=272567371" },
];

// ---- Recently sold: closed sales from the Stellar MLS production report ----
// side: "Seller" if we listed it, "Buyer" if we represented the buyer. price = final sale price.
const SOLD = [
  { name: "166 W 11th St", area: "Chuluota", price: 595000, beds: 5, baths: 3, sqft: 3579, side: "Buyer", closed: "Dec 2026" },
  { name: "5382 Whispering Garden Way", area: "Clermont", price: 265740, beds: 2, baths: 2, sqft: 1421, side: "Buyer", closed: "Oct 2026" },
  { name: "5368 Butterfly Ct", area: "Leesburg", price: 315000, beds: 3, baths: 2, sqft: 1991, side: "Buyer", closed: "Sep 2026" },
  { name: "2152 Valencia Blossom St", area: "Clermont", price: 330000, beds: 3, baths: 3, sqft: 1484, side: "Buyer", closed: "Aug 2026" },
  { name: "13 Gracie Rd", area: "DeBary", price: 510000, beds: 4, baths: 3, sqft: 2165, side: "Buyer", closed: "Jul 2026" },
  { name: "5322 Lisa Ave", area: "Lakeland", price: 450000, beds: 4, baths: 2, sqft: 2107, side: "Seller", closed: "Jul 2026" },
];

// Site root, so listing photos load from city pages too (script.js lives at the root).
const SITE_ROOT = document.currentScript ? new URL(".", document.currentScript.src).href : "";
const money = n => "$" + n.toLocaleString("en-US");
const grid = document.getElementById("listing-grid");
const specs = l => l.land
  ? `${l.acres} Acres${l.lot ? ` · ${l.lot} Lot` : ""}`
  : `${l.beds} Bed · ${l.baths} Bath · ${l.sqft.toLocaleString("en-US")} Sq Ft`;
const altText = l => `${l.name}, ${l.land ? "land" : `${l.beds} bedroom home`} ${l.type === "sale" ? "for sale" : "for lease"} in ${l.area}, FL`;
const photo = (l, n) => `${SITE_ROOT}images/listings/${l.id}/${n}.jpg`;
const listingHref = l => `${SITE_ROOT}listing.html?id=${l.id}`;
const priceText = l => money(l.price) + (l.type === "rent" ? " / month" : "");

const cardHtml = l => `
      <article class="listing">
        <a class="listing-link" href="${listingHref(l)}">
        <div class="listing-photo">
          <img src="${photo(l, 1)}" alt="${altText(l)}" loading="lazy" width="900" height="1125">
          <span class="tag">${l.type === "sale" ? "For Sale" : "For Lease"}</span>
        </div>
        <div class="listing-meta">
          <span class="type">${l.area}, FL${l.note ? ` · ${l.note}` : ""}</span>
          <h3>${l.name}</h3>
          <div class="price">${priceText(l)}</div>
          <div class="specs">${specs(l)}</div>
          <span class="view-details">View details →</span>
        </div>
        </a>
      </article>`;

function renderListings(filter = "all") {
  if (!grid) return;
  const area = grid.dataset.area;
  const limit = Number(grid.dataset.limit) || Infinity;
  const items = LISTINGS.filter(l => (!area || l.area === area) && (filter === "all" || l.type === filter)).slice(0, limit);
  grid.innerHTML = items.map(cardHtml).join("");
  const none = document.getElementById("no-listings");
  if (none) none.hidden = items.length > 0;
}

function renderSold() {
  const soldGrid = document.getElementById("sold-grid");
  if (!soldGrid) return;
  soldGrid.innerHTML = SOLD.map(s => `
      <article class="sold-card">
        <span class="sold-tag">Sold · ${s.closed}</span>
        <h3>${s.name}</h3>
        <span class="type">${s.area}, FL</span>
        <div class="price">${money(s.price)}</div>
        <div class="specs">${s.beds} Bed · ${s.baths} Bath · ${s.sqft.toLocaleString("en-US")} Sq Ft</div>
        <div class="sold-side">Represented the ${s.side.toLowerCase()}</div>
      </article>`).join("");
  const total = SOLD.reduce((sum, s) => sum + s.price, 0);
  const vol = document.getElementById("sold-volume");
  const count = document.getElementById("sold-count");
  if (vol) vol.textContent = "$" + (Math.floor(total / 1e5) / 10) + "M+"; // rounds down, e.g. $2.4M+
  if (count) count.textContent = SOLD.length;
}
renderSold();

// ---- Listing details page (listing.html?id=...) ----
function renderListingPage() {
  const root = document.getElementById("listing-page");
  if (!root) return;
  const l = LISTINGS.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!l) {
    root.innerHTML = `<div class="narrow center section"><h1 class="display">Listing not found</h1>
      <p class="body-lg">This home may have sold or the link may be old.</p>
      <p class="idx-actions"><a class="btn" href="properties.html">See current listings</a><a class="btn btn-outline" href="search.html">Search all homes</a></p></div>`;
    return;
  }
  const place = `${l.area}, FL ${l.zip || ""}`.trim();
  const label = l.type === "sale" ? "For Sale" : "For Lease";
  const what = l.land ? "land" : "home";
  document.title = `${l.name}, ${l.area}, FL | ${priceText(l)} | Casa Sanchez Realty`;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.content = `${l.name}, ${place}. ${specs(l)}. ${priceText(l)}. ${label} with Casa Sanchez Realty.`;
  const canon = document.createElement("link");
  canon.rel = "canonical";
  canon.href = `https://casasanchezrealty.com/listing.html?id=${l.id}`;
  document.head.appendChild(canon);
  const photos = Array.from({ length: l.photos || 1 }, (_, i) => photo(l, i + 1));
  const stats = l.land
    ? `<div><strong>${l.acres}</strong><span>Acres</span></div>${l.lot ? `<div><strong>${l.lot}</strong><span>Lot</span></div>` : ""}`
    : `<div><strong>${l.beds}</strong><span>Beds</span></div><div><strong>${l.baths}</strong><span>Baths</span></div><div><strong>${l.sqft.toLocaleString("en-US")}</strong><span>Sq Ft</span></div>`;
  const ask = l.type === "sale" ? `I would like to see ${l.name}, ${l.area}.` : `I am interested in leasing ${l.name}, ${l.area}.`;
  const others = LISTINGS.filter(x => x.id !== l.id).slice(0, 3);
  root.innerHTML = `
  <nav class="breadcrumb container" aria-label="Breadcrumb">
    <a href="index.html">Home</a> <span>/</span> <a href="properties.html">Properties</a> <span>/</span> <span aria-current="page">${l.name}</span>
  </nav>
  <section class="container listing-top">
    <div class="gallery">
      <div class="gallery-main">
        <img id="gallery-img" src="${photos[0]}" alt="${altText(l)}, photo 1" width="1400" height="933">
        <span class="tag">${label}</span>
        ${photos.length > 1 ? `<button class="gallery-nav prev" aria-label="Previous photo">&#8249;</button><button class="gallery-nav next" aria-label="Next photo">&#8250;</button>
        <span class="gallery-count" id="gallery-count">1 / ${photos.length}</span>` : ""}
      </div>
      ${photos.length > 1 ? `<div class="gallery-thumbs">${photos.map((p, i) => `<button data-i="${i}"${i ? "" : ' class="active"'} aria-label="Show photo ${i + 1}"><img src="${p}" alt="" loading="lazy" width="160" height="107"></button>`).join("")}</div>` : ""}
    </div>
    <aside class="listing-box">
      <span class="type">${place}${l.note ? ` · ${l.note}` : ""}</span>
      <h1>${l.name}</h1>
      <div class="listing-price">${priceText(l)}</div>
      <div class="listing-stats">${stats}</div>
      <form class="contact-form showing-form" id="contact-form">
        <p class="kicker">${l.type === "sale" ? "Schedule a private showing" : "Ask about this rental"}</p>
        <label>Name<input type="text" name="first" required autocomplete="name"></label>
        <label>Phone<input type="tel" name="phone" required autocomplete="tel"></label>
        <label>Email<input type="email" name="email" required autocomplete="email"></label>
        <label>Message<textarea name="message" rows="2">${ask}</textarea></label>
        <input type="hidden" name="last" value="">
        <input type="hidden" name="area" value="${l.area}">
        <input type="hidden" name="topic" value="${l.type === "sale" ? "Showing request" : "Rental inquiry"}">
        <input type="hidden" name="property" value="${l.name}, ${place} (MLS ${l.mls || "n/a"})">
        <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn" type="submit">${l.type === "sale" ? "Request a Showing" : "Request Info"}</button>
        <p class="form-note" id="form-note" role="status"></p>
      </form>
      <div class="listing-quick">
        <a href="tel:+13219001799">Call (321) 900-1799</a>
        <a href="sms:+13219001799?body=${encodeURIComponent(`Hi! I'm interested in ${l.name}, ${l.area}.`)}">Text us about this ${what}</a>
      </div>
    </aside>
  </section>
  <section class="container listing-body">
    <div>
      <h2 class="display">About this <em>${what}</em></h2>
      ${(l.desc || []).map(p => `<p>${p}</p>`).join("")}
      <p class="listing-links">
        ${l.tour ? `<a class="link-arrow" href="${l.tour}" target="_blank" rel="noopener">Virtual tour →</a>` : ""}
        <a class="link-arrow" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.name}, ${place}`)}" target="_blank" rel="noopener">See on the map →</a>
      </p>
    </div>
    <div>
      <h2 class="kicker">Property details</h2>
      <dl class="facts">
        <dt>Price</dt><dd>${priceText(l)}</dd>
        <dt>Status</dt><dd>Active, ${label.toLowerCase()}</dd>
        ${(l.facts || []).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}
        ${l.mls ? `<dt>MLS #</dt><dd>${l.mls}</dd>` : ""}
        ${l.listed ? `<dt>Listed</dt><dd>${l.listed}</dd>` : ""}
        ${l.agent ? `<dt>Listing agent</dt><dd>${l.agent}, Casa Sanchez Realty</dd>` : ""}
      </dl>
    </div>
  </section>
  <section class="section-cta container">
    <div>
      <h2 class="display">Like this <em>${what}?</em></h2>
      <p>Tour it this week with a bilingual agent who knows the area. Se habla español.</p>
    </div>
    <p class="idx-actions">
      <a href="#contact-form" class="btn">${l.type === "sale" ? "Schedule a Showing" : "Request Info"}</a>
      <a href="tel:+13219001799" class="btn btn-outline">Call (321) 900-1799</a>
    </p>
  </section>
  <section class="section tint">
    <div class="container">
      <div class="head-row"><h2 class="display">More <em>Homes</em></h2><a class="link-arrow" href="properties.html">All properties →</a></div>
      <div class="listing-grid" id="more-grid"></div>
      <p class="fine">Listing information from Stellar MLS, deemed reliable but not guaranteed. Prices and availability may change.</p>
    </div>
  </section>`;
  document.getElementById("more-grid").innerHTML = others.map(cardHtml).join("");
  // gallery
  let cur = 0;
  const img = document.getElementById("gallery-img");
  const count = document.getElementById("gallery-count");
  const thumbs = [...root.querySelectorAll(".gallery-thumbs button")];
  const show = i => {
    cur = (i + photos.length) % photos.length;
    img.src = photos[cur];
    img.alt = `${altText(l)}, photo ${cur + 1}`;
    if (count) count.textContent = `${cur + 1} / ${photos.length}`;
    thumbs.forEach((t, j) => t.classList.toggle("active", j === cur));
    const t = thumbs[cur], strip = t && t.parentElement;
    if (strip) strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2, behavior: "smooth" });
  };
  thumbs.forEach(t => t.addEventListener("click", () => show(+t.dataset.i)));
  root.querySelector(".gallery-nav.prev")?.addEventListener("click", () => show(cur - 1));
  root.querySelector(".gallery-nav.next")?.addEventListener("click", () => show(cur + 1));
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let x0 = null;
  img.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}
renderListingPage();

document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderListings(btn.dataset.filter);
}));

// Header turns solid on scroll
const header = document.querySelector(".site-header");
// (a header marked data-solid, like the page-not-found page, always stays solid)
const onScroll = () => header.classList.toggle("scrolled", !!header.dataset.solid || window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  header.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
};
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
}

// "Talk to Our Broker" preselects the topic
const topic = document.getElementById("topic");
document.querySelectorAll("[data-topic]").forEach(el =>
  el.addEventListener("click", () => { if (topic) topic.value = el.dataset.topic; }));
// Links like contact.html?topic=Selling%20a%20home preselect the topic too
const topicParam = new URLSearchParams(location.search).get("topic");
if (topic && topicParam && [...topic.options].some(o => o.value === topicParam)) topic.value = topicParam;

// Fade-in on scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Contact form: sends submissions to the broker's inbox through Web3Forms (web3forms.com).
// The access key is public by design; manage the form and its email address at app.web3forms.com.
const WEB3FORMS_KEY = "c5ae8c48-5054-40f1-89a2-4d3f10005e6a";
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  const note = document.getElementById("form-note");
  const button = f.querySelector('button[type="submit"]');
  const name = `${f.first.value} ${f.last.value}`.trim();
  const data = {
    access_key: WEB3FORMS_KEY,
    subject: `Website inquiry: ${f.topic.value}${f.property ? ` (${f.property.value})` : ""}, ${name}`,
    from_name: "Casa Sanchez Realty website",
    replyto: f.email.value,
    name, email: f.email.value, phone: f.phone.value,
    area: f.area.value, interested_in: f.topic.value, message: f.message.value,
    property: f.property ? f.property.value : "",
    botcheck: f.botcheck ? f.botcheck.checked : false,
  };
  button.disabled = true;
  note.textContent = "Sending...";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    const out = await res.json();
    if (!out.success) throw new Error(out.message);
    f.reset();
    note.textContent = "Thank you! Your message was sent. An agent will reply within one business day.";
  } catch (err) {
    note.innerHTML = 'Sorry, your message could not be sent. Please call <a href="tel:+13219001799">(321) 900-1799</a> or email <a href="mailto:yanet@casasanchezrealty.com">yanet@casasanchezrealty.com</a>.';
  } finally {
    button.disabled = false;
  }
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderListings();

// ---- Text Us / Call Us buttons, fixed at the bottom of every page ----
const PHONE = "+13219001799";
const contactBar = document.createElement("div");
contactBar.className = "contact-bar";
contactBar.setAttribute("aria-label", "Text or call Casa Sanchez Realty");
contactBar.innerHTML = `
  <a href="sms:${PHONE}" class="contact-bar-btn">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H7l-3 3z"/></svg>
    <span>Text Us</span>
  </a>
  <a href="tel:${PHONE}" class="contact-bar-btn call">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>
    <span>Call Us</span>
  </a>`;
document.body.appendChild(contactBar);
document.body.classList.add("has-contact-bar");
