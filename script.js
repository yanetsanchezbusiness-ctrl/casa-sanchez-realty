// ---- Properties: edit this list to show your real listings ----
// area must match a city name (e.g. "Kissimmee", "St. Cloud") so the listing also shows on that city's page.
// img: a file in the repo (e.g. "images/listings/house1.jpg") or an Unsplash photo id.
// For land, leave out beds/baths/sqft and set acres (and lot, e.g. "60 x 100").
// url: the listing on Stellar MLS Home Search (keep ?referrer=272567371 so inquiries come to you).
const LISTINGS = [
  { type: "sale", name: "195 E Cedarwood Cir", price: 350000, area: "Kissimmee", beds: 3, baths: 2, sqft: 1390, note: "Single family",
    img: "images/listings/195-e-cedarwood-kissimmee.jpg",
    url: "https://www.stellarmls.com/home-details/195-e-cedarwood-cir-kissimmee-fl-34743/hDJiJPEEOyk?propertySaleType=Sale&referrer=272567371" },
  { type: "sale", name: "108 Kilkenny Ct", price: 505000, area: "Longwood", beds: 3, baths: 2, sqft: 1979, note: "Updated pool home",
    img: "images/listings/108-kilkenny-longwood.jpg",
    url: "https://www.stellarmls.com/home-details/108-kilkenny-ct-longwood-fl-32779/fxQxcsVvghI?propertySaleType=Sale&referrer=272567371" },
  { type: "sale", name: "1762 Howland Blvd", price: 265000, area: "Deltona", beds: 2, baths: 3, sqft: 1246, note: "Single family",
    img: "images/listings/1762-howland-deltona.jpg",
    url: "https://www.stellarmls.com/home-details/1762-howland-blvd-deltona-fl-32738/lDQaFxQKeZ3?propertySaleType=Sale&referrer=272567371" },
  { type: "sale", name: "6065 NW 186th St #312", price: 260000, area: "Hialeah", beds: 2, baths: 2, sqft: 1004, note: "Condo",
    img: "images/listings/6065-nw-186th-hialeah.jpg",
    url: "https://www.stellarmls.com/home-details/6065-nw-186th-st-unit-312-hialeah-fl-33015/cTgCaEC8CXD?propertySaleType=Sale&referrer=272567371" },
  { type: "rent", name: "2528 Absolute Ave", price: 2500, area: "Haines City", beds: 5, baths: 3, sqft: 2112, note: "Brand new 2025 home",
    img: "images/listings/2528-absolute-ave-haines-city.jpg",
    url: "https://www.stellarmls.com/home-details/2528-absolute-ave-haines-city-fl-33844/8FCT6d4DLAn?propertySaleType=Rent&referrer=272567371" },
  { type: "rent", name: "323 Preston Cove Dr", price: 2300, area: "St. Cloud", beds: 3, baths: 3, sqft: 1552, note: "Townhouse · built 2024",
    img: "images/listings/323-preston-cove-st-cloud.jpg",
    url: "https://www.stellarmls.com/home-details/323-preston-cove-drive-st-cloud-fl-34771/9NLrD1gzVNL?propertySaleType=Rent&referrer=272567371" },
  { type: "sale", name: "4977 Cedarbrook Ln", price: 189990, area: "Hernando Beach", land: true, acres: 0.13, lot: "60 x 100", note: "Waterfront lot",
    img: "images/listings/4977-cedarbrook-hernando-beach.jpg",
    url: "https://www.stellarmls.com/home-details/4977-cedarbrook-ln-hernando-beach-fl-34607/4RtLjww74WA?propertySaleType=Sale&referrer=272567371" },
  { type: "sale", name: "3001 E 21st St", price: 20000, area: "Alva", land: true, acres: 0.25, lot: "105 x 104", note: "Corner lot",
    img: "images/listings/3001-e-21st-alva.jpg",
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
const imgUrl = (i, w = 900) => i.startsWith("photo-") ? `https://images.unsplash.com/${i}?w=${w}&q=75&auto=format` : SITE_ROOT + i;
const money = n => "$" + n.toLocaleString("en-US");
const grid = document.getElementById("listing-grid");
const specs = l => l.land
  ? `${l.acres} Acres${l.lot ? ` · ${l.lot} Lot` : ""}`
  : `${l.beds} Bed · ${l.baths} Bath · ${l.sqft.toLocaleString("en-US")} Sq Ft`;
const altText = l => `${l.name}, ${l.land ? "land" : `${l.beds} bedroom home`} ${l.type === "sale" ? "for sale" : "for lease"} in ${l.area}, FL`;

function renderListings(filter = "all") {
  if (!grid) return;
  const area = grid.dataset.area;
  const limit = Number(grid.dataset.limit) || Infinity;
  const items = LISTINGS.filter(l => (!area || l.area === area) && (filter === "all" || l.type === filter)).slice(0, limit);
  grid.innerHTML = items.map(l => `
      <article class="listing">
        <a class="listing-link" href="${l.url || "#contact"}"${l.url ? ' target="_blank" rel="noopener"' : ""}>
        <div class="listing-photo">
          <img src="${imgUrl(l.img)}" alt="${altText(l)}" loading="lazy" width="900" height="1125">
          <span class="tag">${l.type === "sale" ? "For Sale" : "For Lease"}</span>
        </div>
        <div class="listing-meta">
          <span class="type">${l.area}, FL${l.note ? ` · ${l.note}` : ""}</span>
          <h3>${l.name}</h3>
          <div class="price">${money(l.price)}${l.type === "rent" ? " / month" : ""}</div>
          <div class="specs">${specs(l)}</div>
        </div>
        </a>
      </article>`).join("");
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
    subject: `Website inquiry: ${f.topic.value} (${name})`,
    from_name: "Casa Sanchez Realty website",
    replyto: f.email.value,
    name, email: f.email.value, phone: f.phone.value,
    area: f.area.value, interested_in: f.topic.value, message: f.message.value,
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
