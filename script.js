// ---- Properties: edit this list to show your real listings ----
// area must match a city name (e.g. "Kissimmee", "St. Cloud") so the listing also shows on that city's page.
// img: a file in the repo (e.g. "images/listings/house1.jpg") or an Unsplash photo id.
// For land, leave out beds/baths/sqft and set acres (and lot, e.g. "60 x 100").
// url: the listing on Stellar MLS Home Search (keep ?referrer=272567371 so inquiries come to you).
const LISTINGS = [
  { type: "rent", name: "2528 Absolute Ave", price: 2500, area: "Haines City", beds: 5, baths: 3, sqft: 2112, note: "Brand new 2025 home",
    img: "images/listings/2528-absolute-ave-haines-city.jpg",
    url: "https://www.stellarmls.com/home-details/2528-absolute-ave-haines-city-fl-33844/8FCT6d4DLAn?propertySaleType=Rent&referrer=272567371" },
  { type: "rent", name: "323 Preston Cove Dr", price: 2300, area: "St. Cloud", beds: 3, baths: 3, sqft: 1552, note: "Townhouse · built 2024",
    img: "images/listings/323-preston-cove-st-cloud.jpg",
    url: "https://www.stellarmls.com/home-details/323-preston-cove-drive-st-cloud-fl-34771/9NLrD1gzVNL?propertySaleType=Rent&referrer=272567371" },
  { type: "sale", name: "4977 Cedarbrook Ln", price: 189990, area: "Hernando Beach", land: true, acres: 0.13, lot: "60 x 100", note: "Waterfront lot",
    img: "images/listings/4977-cedarbrook-hernando-beach.jpg",
    url: "https://www.stellarmls.com/home-details/4977-cedarbrook-ln-hernando-beach-fl-34607/4RtLjww74WA?propertySaleType=Sale&referrer=272567371" },
];

// Site root, so listing photos load from city pages too (script.js lives at the root).
const SITE_ROOT = document.currentScript ? new URL(".", document.currentScript.src).href : "";
const imgUrl = (i, w = 900) => i.startsWith("photo-") ? `https://images.unsplash.com/${i}?w=${w}&q=75&auto=format` : SITE_ROOT + i;
const money = n => "$" + n.toLocaleString("en-US");
const grid = document.getElementById("listing-grid");
const specs = l => l.land
  ? `${l.acres} Acres${l.lot ? ` · ${l.lot} Lot` : ""}`
  : `${l.beds} Bed · ${l.baths} Bath · ${l.sqft.toLocaleString("en-US")} Sq Ft`;
const altText = l => `${l.name} — ${l.land ? "land" : `${l.beds} bedroom home`} ${l.type === "sale" ? "for sale" : "for lease"} in ${l.area}, FL`;

function renderListings(filter = "all") {
  if (!grid) return;
  const area = grid.dataset.area;
  const items = LISTINGS.filter(l => (!area || l.area === area) && (filter === "all" || l.type === filter));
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

document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderListings(btn.dataset.filter);
}));

// Header turns solid on scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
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
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// "Talk to Our Broker" preselects the topic
const topic = document.getElementById("topic");
document.querySelectorAll("[data-topic]").forEach(el =>
  el.addEventListener("click", () => { if (topic) topic.value = el.dataset.topic; }));

// Fade-in on scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Contact form: GitHub Pages has no server, so this opens the visitor's email app.
// To receive submissions directly, connect a form service (e.g. Formspree) — see README.
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const body = `Name: ${f.first.value} ${f.last.value}\nEmail: ${f.email.value}\nPhone: ${f.phone.value}\nArea: ${f.area.value}\nInterested in: ${f.topic.value}\n\n${f.message.value}`;
  location.href = `mailto:yanet@casasanchezrealty.com?subject=${encodeURIComponent("Website inquiry: " + f.topic.value)}&body=${encodeURIComponent(body)}`;
  document.getElementById("form-note").textContent = "Thank you — your email app should open to send your message.";
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderListings();
