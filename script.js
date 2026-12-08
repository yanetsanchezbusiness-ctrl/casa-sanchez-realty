// ---- Properties: edit this list to show your real listings ----
// area must match a city name (e.g. "Kissimmee") so the listing also shows on that city's page.
// img: an Unsplash photo id, or a file you add to the repo (e.g. "images/house1.jpg").
const LISTINGS = [
  { type: "sale", name: "Lakeside Retreat", price: 489000, area: "Kissimmee", beds: 4, baths: 3, sqft: 2450, img: "photo-1600585154340-be6161a56a0c" },
  { type: "sale", name: "Champions Gate Villa", price: 615000, area: "Kissimmee", beds: 5, baths: 4, sqft: 3100, img: "photo-1613490493576-7fde63acd811" },
  { type: "rent", name: "Downtown Orlando Residence", price: 2150, area: "Orlando", beds: 2, baths: 2, sqft: 1100, img: "photo-1502672260266-1c1ef2d93688" },
  { type: "sale", name: "Park Avenue Cottage", price: 725000, area: "Winter Park", beds: 3, baths: 2, sqft: 1850, img: "photo-1564013799919-ab600027ffc6" },
  { type: "rent", name: "Lake Nona Loft", price: 1950, area: "Lake Nona", beds: 1, baths: 1, sqft: 880, img: "photo-1560448204-e02f11c3d0e2" },
  { type: "sale", name: "Horizon West Modern", price: 815000, area: "Winter Garden", beds: 4, baths: 3, sqft: 3100, img: "photo-1580587771525-78b9dba3b914" },
];

const imgUrl = (i, w = 900) => i.startsWith("photo-") ? `https://images.unsplash.com/${i}?w=${w}&q=75&auto=format` : i;
const money = n => "$" + n.toLocaleString("en-US");
const grid = document.getElementById("listing-grid");

function renderListings(filter = "all") {
  if (!grid) return;
  const area = grid.dataset.area;
  const items = LISTINGS.filter(l => (!area || l.area === area) && (filter === "all" || l.type === filter));
  grid.innerHTML = items.map(l => `
      <article class="listing">
        <div class="listing-photo">
          <img src="${imgUrl(l.img)}" alt="${l.name} — ${l.beds} bedroom home ${l.type === "sale" ? "for sale" : "for lease"} in ${l.area}, FL" loading="lazy" width="900" height="1125">
          <span class="tag">${l.type === "sale" ? "For Sale" : "For Lease"}</span>
        </div>
        <div class="listing-meta">
          <span class="type">${l.area}, FL</span>
          <h3>${l.name}</h3>
          <div class="price">${money(l.price)}${l.type === "rent" ? " / month" : ""}</div>
          <div class="specs">${l.beds} Bed · ${l.baths} Bath · ${l.sqft.toLocaleString("en-US")} Sq Ft</div>
        </div>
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

// ---- MLS search page: show the Stellar MLS (Matrix) IDX search when a link is set ----
const idx = document.getElementById("idx-search");
if (idx && idx.dataset.idxUrl && idx.dataset.idxUrl.startsWith("https://")) {
  const frame = document.createElement("iframe");
  frame.src = idx.dataset.idxUrl;
  frame.title = "Search Stellar MLS homes for sale";
  frame.className = "idx-iframe";
  frame.loading = "lazy";
  idx.replaceChildren(frame);
}
