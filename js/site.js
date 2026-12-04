/* =====================================================================
   site.js: settings, content and core behaviour
   ---------------------------------------------------------------------
   Edit SITE and the arrays below. Every page reads from them.
   Anything marked SAMPLE is example content: replace it with the real
   details before going live.
   This file works on its own (no GSAP needed). motion.js adds the
   animation layer on top, webgl.js adds the photo ripple.
   ===================================================================== */

/* ---------- 1. Site settings ---------- */
const SITE = {
  name: "Araliya House",              // SAMPLE: your homestay name
  town: "Mirissa",                    // SAMPLE: your town
  street: "12 Temple Lane",           // SAMPLE: street address
  whatsapp: "94770000000",            // international format, digits only
  phone: "94770000000",               // for normal calls (can differ from WhatsApp)
  phoneDisplay: "+94 77 000 0000",
  email: "info@araliyahouse.lk",      // SAMPLE
  checkIn: "2:00 pm",                 // SAMPLE
  checkOut: "11:00 am",               // SAMPLE
  mapQuery: "Mirissa, Sri Lanka",     // SAMPLE: used for Google Maps links
  imgPath: "images/",
  responsiveImages: false,            // true once you add -640/-1280/-1920 .webp versions
  demoPhotos: false,                  // true = load the demo photos from Unsplash instead of images/
  priceRange: "LKR 10,000 - 18,000",
  geo: { lat: 5.9483, lng: 80.4716 }, // SAMPLE
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  siteUrl: "https://www.example.lk/"  // SAMPLE: your live domain
};

/* Demo photos (Unsplash License, free to use). Keyed by the file name each slot
   expects in images/. Stock photos are for the demo only: a homestay must show
   its own rooms, so replace them and set SITE.demoPhotos to false. */
const DEMO_PHOTOS = {
  "home-hero-1.jpg": "1730660338791-8d63548efc75",      // tropical garden with palms
  "home-about-1.jpg": "1794979978605-80da38d7566d",     // white house, red tile roof
  "home-facilities-1.jpg": "1742281095661-29de44440bb6",// Sri Lankan breakfast
  "home-reviews-1.jpg": "1530177150700-84cd9a3b059b",   // palm shadows on a wall
  "home-howtobook-1.jpg": "1514053026555-49ce8886ae41", // veranda, wicker chair
  "home-cta-1.jpg": "1722480419960-39017e2087a6",       // house among palm trees
  "gallery-house-1.jpg": "1770148078946-155ef3fe57f1",
  "gallery-garden-1.jpg": "1781753826262-d4ea45a509b3",
  "gallery-sunset-1.jpg": "1711902679665-9a3a1285f7f2",
  "gallery-lane-1.jpg": "1776283925885-ac417d12c49e",
  "rooms-1-1.jpg": "1599243075095-7199cae2c164", "rooms-1-2.jpg": "1519710889408-a67e1c7e0452",
  "rooms-1-3.jpg": "1615874959474-d609969a20ed", "rooms-1-4.jpg": "1646974400439-8472d58bb19e",
  "rooms-2-1.jpg": "1662385930165-49ebaa03b152", "rooms-2-2.jpg": "1721738861237-3e804f0c9bcc",
  "rooms-2-3.jpg": "1790419683322-b08a7050c424", "rooms-2-4.jpg": "1676089774775-c7dd632e3e07",
  "rooms-3-1.jpg": "1719569332255-030dd517952f", "rooms-3-2.jpg": "1779870458288-95fd59cd2c5b",
  "rooms-3-3.jpg": "1676089774775-733c60b17f98",
  "nearby-beach-1.jpg": "1580910527739-556eb89f9d65",
  "nearby-town-1.jpg": "1509982724584-2ce0d4366d8b",
  "nearby-temple-1.jpg": "1642095012223-65ee6d570974",
  "nearby-busstop-1.jpg": "1743007783972-a492a79a2457"
};
/* URL for a photo slot at a given width (demo photo or local file) */
function imgURL(file, w = 1280) {
  const id = SITE.demoPhotos && DEMO_PHOTOS[file];
  return id ? `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75` : SITE.imgPath + file;
}

/* ---------- 2. Content ---------- */
const ROOMS = [
  {
    id: "room-1", name: "Deluxe Double Room", price: 12000,
    line: "Bright and quiet, with a private balcony over the garden. Ideal for couples.",
    desc: "Our brightest room sits upstairs with a private balcony that looks straight into the frangipani trees. Morning light, a big comfortable bed and a quiet lane outside make it the favourite for couples.",
    bed: "Queen bed", guests: 2, size: 24, outdoor: "Private balcony", // SAMPLE details
    features: [["balcony", "Private balcony"], ["garden", "Garden view"], ["ac", "Air conditioning"], ["hotwater", "Hot water"], ["wifi", "Fast Wi-Fi"]],
    photos: ["rooms-1-1.jpg", "rooms-1-2.jpg", "rooms-1-3.jpg", "rooms-1-4.jpg"],
    colors: ["#C9D8EF", "#F3E3C2"]
  },
  {
    id: "room-2", name: "Family Room", price: 18000,
    line: "Space for the whole family on the ground floor, with a private patio.",
    desc: "A large ground-floor room with a double bed and two singles, plenty of space for bags and a private patio where the children can play while you have tea.",
    bed: "1 double + 2 single beds", guests: 5, size: 38, outdoor: "Private patio", // SAMPLE details
    features: [["patio", "Private patio"], ["users", "Sleeps up to 5"], ["ac", "Air conditioning"], ["hotwater", "Hot water"], ["wifi", "Fast Wi-Fi"]],
    photos: ["rooms-2-1.jpg", "rooms-2-2.jpg", "rooms-2-3.jpg", "rooms-2-4.jpg"],
    colors: ["#D7E4D2", "#F2D8B0"]
  },
  {
    id: "room-3", name: "Garden Twin Room", price: 10000,
    line: "A cosy twin room that opens straight onto the garden. Great for friends.",
    desc: "Two comfortable single beds and a door that opens straight onto the lawn. Step out with your coffee in the morning and listen to the birds.",
    bed: "2 single beds", guests: 2, size: 20, outdoor: "Opens onto the garden", // SAMPLE details
    features: [["garden", "Garden access"], ["bed", "Twin beds"], ["ac", "Air conditioning"], ["hotwater", "Hot water"], ["wifi", "Fast Wi-Fi"]],
    photos: ["rooms-3-1.jpg", "rooms-3-2.jpg", "rooms-3-3.jpg"],
    colors: ["#CFE0C8", "#E7EEF7"]
  }
];

const FACILITIES = [
  ["wifi", "Wi-Fi"], ["ac", "Air conditioning"], ["hotwater", "Hot water"], ["parking", "Parking"],
  ["breakfast", "Breakfast"], ["kitchen", "Kitchen"], ["garden", "Garden"], ["wave", "Beach nearby"]
];

const NEARBY = [ // SAMPLE distances in metres
  { id: "beach", name: "Beach", dist: 600, photo: "nearby-beach-1.jpg", colors: ["#9CC9E8", "#F1E1BC"], pin: [520, 120] },
  { id: "town", name: "Town", dist: 2000, photo: "nearby-town-1.jpg", colors: ["#E7B99A", "#F5E3C9"], pin: [530, 330] },
  { id: "temple", name: "Temple", dist: 200, photo: "nearby-temple-1.jpg", colors: ["#F4EBD8", "#E9C77F"], pin: [190, 300] },
  { id: "busstop", name: "Bus stop", dist: 300, photo: "nearby-busstop-1.jpg", colors: ["#D6DCE6", "#BFD3B8"], pin: [110, 140] }
];

const REVIEWS = [
  { text: "Clean rooms, warm hosts and the best breakfast we had in Sri Lanka.", name: "Anna", from: "Germany", code: "DE", source: "Google" },
  { text: "Quick replies on WhatsApp and an easy check-in. Walking distance to the beach.", name: "Nimal", from: "Colombo", code: "LK", source: "Google" },
  { text: "Quiet garden, spotless bathroom and the host helped plan every day trip.", name: "Sophie", from: "United Kingdom", code: "UK", source: "Booking.com" }
];

const GALLERY = [
  { file: "gallery-house-1.jpg", cap: "The house", cat: "property", colors: ["#F1EEE6", "#C9D8EF"] },
  { file: "rooms-1-1.jpg", cap: "Deluxe Double Room", cat: "rooms", colors: ["#C9D8EF", "#F3E3C2"] },
  { file: "nearby-beach-1.jpg", cap: "The beach", cat: "surroundings", colors: ["#9CC9E8", "#F1E1BC"] },
  { file: "home-facilities-1.jpg", cap: "Breakfast", cat: "property", colors: ["#F8E08E", "#F2B36B"] },
  { file: "rooms-3-1.jpg", cap: "Garden Twin Room", cat: "rooms", colors: ["#CFE0C8", "#E7EEF7"] },
  { file: "gallery-garden-1.jpg", cap: "The garden", cat: "property", colors: ["#A9C99A", "#E9F0D8"] },
  { file: "rooms-2-1.jpg", cap: "Family Room", cat: "rooms", colors: ["#D7E4D2", "#F2D8B0"] },
  { file: "home-howtobook-1.jpg", cap: "The veranda", cat: "property", colors: ["#E8D7BE", "#B9CBE8"] },
  { file: "nearby-temple-1.jpg", cap: "The temple", cat: "surroundings", colors: ["#F4EBD8", "#E9C77F"] },
  { file: "rooms-1-2.jpg", cap: "Deluxe balcony", cat: "rooms", colors: ["#BFD3EC", "#F7E7C8"] },
  { file: "gallery-sunset-1.jpg", cap: "Sunset on the beach", cat: "surroundings", colors: ["#F29A6A", "#F8D49A"] },
  { file: "rooms-2-2.jpg", cap: "Family Room patio", cat: "rooms", colors: ["#CFE0C8", "#F3E3C2"] },
  { file: "nearby-town-1.jpg", cap: "The town", cat: "surroundings", colors: ["#E7B99A", "#F5E3C9"] },
  { file: "home-about-1.jpg", cap: "Our family home", cat: "property", colors: ["#EFE3CF", "#B8CCE6"] },
  { file: "rooms-3-2.jpg", cap: "Twin room bathroom", cat: "rooms", colors: ["#E7EEF7", "#D7E4D2"] },
  { file: "gallery-lane-1.jpg", cap: "Our quiet lane", cat: "surroundings", colors: ["#C8D9B9", "#EFE6D2"] },
  { file: "home-hero-1.jpg", cap: "Garden view", cat: "property", colors: ["#A9C99A", "#9CC9E8"] },
  { file: "nearby-busstop-1.jpg", cap: "The bus stop", cat: "surroundings", colors: ["#D6DCE6", "#BFD3B8"] }
];
const GALLERY_PREVIEW = [0, 1, 2, 3, 4, 5]; // indexes into GALLERY for the Home page

const RULES = [ // SAMPLE policies
  ["Check-in and check-out", () => `Check-in from ${SITE.checkIn}. Check-out by ${SITE.checkOut}. Tell us your arrival time on WhatsApp and we will be at the gate.`],
  ["Cancellation", () => "Free cancellation up to 7 days before arrival. After that, the first night is charged."],
  ["Smoking", () => "No smoking inside the rooms. You are welcome to smoke in the garden."],
  ["Pets", () => "Sorry, we cannot host pets. We have a friendly house cat."]
];

const FAQ = [ // SAMPLE answers except the last
  ["How do I pay?", "Pay on arrival in cash (LKR) or by bank transfer. We send the details with your booking confirmation."],
  ["Do you offer airport pickup?", "Yes. We can arrange a trusted driver from Colombo airport. Ask on WhatsApp for the current price."],
  ["Is breakfast included?", "Yes. A home-cooked Sri Lankan or Western breakfast is included with every room."],
  ["Can you help plan day trips?", "Yes, the host helps plan every day trip."]
];

const PAGES = [
  { href: "index.html", label: "Home", title: "Home", photo: "home-hero-1.jpg", colors: ["#A9C99A", "#9CC9E8"] },
  { href: "rooms.html", label: "Rooms", title: "Our rooms", photo: "rooms-1-1.jpg", colors: ["#C9D8EF", "#F3E3C2"] },
  { href: "gallery.html", label: "Gallery", title: "A look around", photo: "gallery-house-1.jpg", colors: ["#F1EEE6", "#C9D8EF"] },
  { href: "contact.html", label: "Contact", title: "Get in touch", photo: "home-howtobook-1.jpg", colors: ["#E8D7BE", "#B9CBE8"] }
];

/* ---------- 3. Small helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lkr = (n) => "LKR " + Math.round(n).toLocaleString("en-US");
const fmtDist = (m) => (m < 1000 ? `${m} m` : `${(m / 1000).toFixed(m % 1000 ? 1 : 0)} km`);
const walkMin = (m) => Math.max(1, Math.round(m / 80));
const waLink = (text) => `https://wa.me/${SITE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const mq = (q) => window.matchMedia(q).matches;
const page = document.body.dataset.page || "home";

const HS = (window.HS = {
  SITE, ROOMS, FACILITIES, NEARBY, REVIEWS, GALLERY, PAGES,
  $, $$, esc, lkr, waLink,
  reduced: mq("(prefers-reduced-motion: reduce)"),
  fine: mq("(hover: hover) and (pointer: fine)"),
  get desktop() { return this.fine && window.innerWidth > 860; },
  page,
  hooks: {}
});

/* Inline SVG icon set: 24px grid, 2px stroke, round caps */
const ICONS = {
  wifi: '<path class="b3" d="M2.5 9a14 14 0 0 1 19 0"/><path class="b2" d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path class="b1" d="M8.7 15.8a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19" r="1"/>',
  ac: '<g class="flake"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 6.5l2.5-2M9.5 19.5 12 17.5l2.5 2"/></g><g class="frost"><path d="M20 2.5v3M18.5 4h3"/><path d="M4 18.5v3M2.5 20h3"/></g>',
  hotwater: '<path class="drop" d="M12 3c3 4 5 6.5 5 9.2a5 5 0 0 1-10 0C7 9.5 9 7 12 3z"/><path class="rip" d="M5 21.2c2-1.2 12-1.2 14 0"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h3.5a3 3 0 0 1 0 6H9"/><g class="car"><rect x="14" y="15.5" width="6" height="3" rx="1.2"/></g>',
  breakfast: '<path d="M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H15"/><path class="steam" d="M8 7c0-1.5 1.5-1.5 1.5-3M12 7c0-1.5 1.5-1.5 1.5-3"/>',
  kitchen: '<g class="fork"><path d="M7 3v6a2 2 0 0 0 4 0V3M9 3v18"/></g><g class="spoon"><path d="M16 21v-9"/><ellipse cx="16" cy="7" rx="2.6" ry="4"/></g>',
  garden: '<g class="leafg"><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z"/><path class="vein" d="M5 19 14 10"/></g>',
  bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.6"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path class="mv" d="M16 5.2a3 3 0 0 1 0 5.6M18 14.5a5.5 5.5 0 0 1 3 5.5"/>',
  size: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 16 16 8M11 8h5v5"/>',
  balcony: '<path d="M3 11h18M7 11V5h10v6"/><path class="mv" d="M5 11v8M9 11v8M13 11v8M17 11v8M3 19h18"/>',
  patio: '<path class="mv" d="M3 10a9 7 0 0 1 18 0z"/><path d="M12 10v10M8 20h8"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4"/><path class="page" d="M3 10h18v-2a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3z"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  breakfastPlate: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
  wave: '<path d="M2 14c3 0 3-3 6-3s3 3 6 3 3-3 6-3M2 19c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/>',
  hosts: '<circle cx="8" cy="7" r="3"/><circle cx="16.5" cy="8.5" r="2.5"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0M13 20a4 4 0 0 1 8 0"/><path d="M12 3.5c.8-1 2.3-.5 2 .6-.3 1-2 2-2 2s-1.7-1-2-2c-.3-1.1 1.2-1.6 2-.6z"/>'
};
const WA_SVG = '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path fill="currentColor" d="M8.8 7.8c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.2 1.7 2.1 2.3.3.2.5.2.7 0l.6-.7c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.2 1.2-.7 1.6-.6.4-1.3.6-2 .5-1-.2-2.4-.7-3.8-2-1.6-1.4-2.5-3-2.7-4-.2-.9.2-1.9.6-2.6z"/></svg>';
const CHAT_SVG = '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-5 4v-4H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8" cy="11" r="1.3" fill="currentColor"/><circle cx="12" cy="11" r="1.3" fill="currentColor"/><circle cx="16" cy="11" r="1.3" fill="currentColor"/></svg>';
const PHONE_SVG = '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const telLink = () => "tel:+" + SITE.phone;
const LOGO_SVG =(cls = "") => `<svg class="${cls}" viewBox="0 0 40 48" aria-hidden="true"><path d="M4 46V20a16 16 0 0 1 32 0v26z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 39c-7-5-7-14 2-21 4 7 4 15-2 21z" fill="#3E6B3F"/><path d="M20 39c0-7 1-13 2-20" stroke="#FAFAF6" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="29.5" cy="14" r="3.4" fill="#F29A2E"/></svg>`;
const icon = (name, cls = "") => `<svg class="ico i-${name} ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
const calIcon = () => `<svg class="ico ico-cal" viewBox="0 0 24 24" aria-hidden="true">${ICONS.cal}</svg>`;
const FLOWER = (cls = "", fill = "#FFFDF5", core = "#F2B33D") =>
  `<svg class="${cls}" viewBox="-50 -50 100 100" aria-hidden="true"><g fill="${fill}">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0C-14-10-16-34 0-46 14-36 14-12 0 0z"/>`).join("")}</g><circle r="9" fill="${core}"/></svg>`;
Object.assign(HS, { icon, ICONS, WA_SVG, LOGO_SVG, FLOWER });

/* Photo slot: a coloured placeholder with a label, the real image fades in on top.
   If the image is missing the slot still looks finished. */
function photo(file, label, opts = {}) {
  const [c1, c2] = opts.colors || ["#B9CBE8", "#E9D9B6"];
  const demo = SITE.demoPhotos && DEMO_PHOTOS[file];
  const src = imgURL(file, 1280);
  let srcset = "";
  if (demo) {
    srcset = ` srcset="${imgURL(file, 640)} 640w, ${src} 1280w, ${imgURL(file, 1920)} 1920w" sizes="${opts.sizes || "(max-width: 860px) 100vw, 50vw"}" crossorigin="anonymous"`;
  } else if (SITE.responsiveImages) {
    const base = SITE.imgPath + file.replace(/\.\w+$/, "");
    srcset = ` srcset="${base}-640.webp 640w, ${base}-1280.webp 1280w, ${base}-1920.webp 1920w" sizes="${opts.sizes || "(max-width: 860px) 100vw, 50vw"}"`;
  }
  const alt = esc(opts.alt || label);
  const lazy = opts.eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<div class="ph ${opts.cls || ""}" style="--ph1:${c1};--ph2:${c2}"${opts.attrs || ""}>` +
    `<img src="${src}"${srcset} alt="${alt}" width="1280" height="960" ${lazy} decoding="async" onload="this.classList.add('loaded')" onerror="this.remove()">` +
    (opts.noLabel ? "" : `<span class="ph-label">${esc(label)}</span>`) +
    (opts.inner || "") + `</div>`;
}
HS.photo = photo;


/* ---------- 4. Time in Sri Lanka ---------- */
function slTime() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(now);
  const h = +parts.find((p) => p.type === "hour").value;
  const m = +parts.find((p) => p.type === "minute").value;
  const label = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Colombo", hour: "numeric", minute: "2-digit" }).format(now).toLowerCase();
  return { h, m, hours: h + m / 60, label };
}
function updateLocalTime() {
  const t = slTime();
  $$("[data-localtime]").forEach((el) => (el.textContent = `It's ${t.label} in ${SITE.town}`));
}

/* Time-of-day sky for the hero garden scene */
const SKIES = {
  morning: ["#F6C3A3", "#FDE8D0", "rgba(246,170,130,.6)"],
  midday: ["#6FA8E2", "#D6EAFA", "rgba(111,168,226,.25)"],
  sunset: ["#EE8A57", "#F8D49A", "rgba(242,154,46,.7)"],
  night: ["#0F1628", "#2A3F7A", "rgba(28,59,120,.85)"]
};
function applySky() {
  const scene = $(".hero");
  if (!scene) return;
  const { hours } = slTime();
  const dark = document.documentElement.dataset.theme === "dark";
  let key = hours >= 5.5 && hours < 9 ? "morning" : hours >= 9 && hours < 16 ? "midday" : hours >= 16 && hours < 18.8 ? "sunset" : "night";
  if (dark) key = "night";
  const [s1, s2, tint] = SKIES[key];
  scene.style.setProperty("--sky1", s1);
  scene.style.setProperty("--sky2", s2);
  scene.style.setProperty("--sky-tint", tint);
  scene.dataset.sky = key;
  // sun or moon along an arc
  const day = key !== "night";
  const t = day ? Math.min(1, Math.max(0, (hours - 6) / 12)) : (((hours + 24 - 18.8) % 24) / 11.2);
  const x = 180 + t * 1240, y = 520 - Math.sin(t * Math.PI) * 360;
  const sun = $(".garden .sun"), moon = $(".garden .moon"), stars = $(".garden .stars");
  if (sun) { sun.setAttribute("transform", `translate(${x} ${y})`); sun.style.opacity = day ? 1 : 0; }
  if (moon) { moon.setAttribute("transform", `translate(${x} ${y})`); moon.style.opacity = day ? 0 : 1; }
  if (stars) stars.style.opacity = day ? 0 : 1;
}
HS.applySky = applySky;

/* Illustrated garden scene: shows inside the letters and as a fallback for the hero photo */
function gardenSVG() {
  const bush = (x, y, s = 1, c = "#3E6B3F") => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="46" fill="${c}"/><circle cx="-44" cy="14" r="34" fill="${c}"/><circle cx="44" cy="12" r="38" fill="${c}"/><use href="#gFlower" x="-20" y="-20" width="26" height="26"/><use href="#gFlower" x="20" y="4" width="22" height="22"/><use href="#gFlower" x="-52" y="10" width="20" height="20"/></g>`;
  const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#2F5A31"><path d="M0 0C10-80 4-170-10-260" stroke="#7A5C3E" stroke-width="12" fill="none" stroke-linecap="round"/>${[-70, -30, 10, 50, 95, 140].map((a) => `<path transform="translate(-10 -260) rotate(${a})" d="M0 0C40-20 90-10 130 30 90 10 40 10 0 0z"/>`).join("")}</g>`;
  const stars = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 397) % 1600}" cy="${(i * 211) % 420}" r="${1 + (i % 3) * 0.6}" fill="#fff"/>`).join("");
  return `<svg class="garden" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1,#6FA8E2)"/><stop offset="1" style="stop-color:var(--sky2,#D6EAFA)"/></linearGradient>
    <symbol id="gFlower" viewBox="-50 -50 100 100"><g fill="#FFFDF5">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0C-14-10-16-34 0-46 14-36 14-12 0 0z"/>`).join("")}</g><circle r="10" fill="#F2B33D"/></symbol>
  </defs>
  <rect width="1600" height="900" fill="url(#gSky)"/>
  <g class="stars" style="opacity:0">${stars}</g>
  <g class="sun"><circle r="80" fill="#FFD27A" opacity=".35"/><circle r="52" fill="#FFC14D"/></g>
  <g class="moon" style="opacity:0"><circle r="40" fill="#F4F1E4"/><circle cx="16" cy="-10" r="34" fill="var(--sky1,#0F1628)"/></g>
  <rect y="440" width="1600" height="110" fill="#3D7FC1"/>
  <path d="M0 450h1600" stroke="#BFE0F7" stroke-width="3" opacity=".7"/>
  <path d="M0 470c60-8 120 8 180 0s120-8 180 0 120 8 180 0 120-8 180 0 120 8 180 0 120-8 180 0 120 8 180 0 120-8 180 0 120 8 180 0" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>
  <rect y="540" width="1600" height="360" fill="#6E9B55"/>
  ${palm(170, 600, 1)}${palm(1450, 610, 1.1)}${palm(1300, 560, .8)}
  <g transform="translate(560 300)">
    <rect x="0" y="70" width="480" height="210" fill="#FAFAF6"/>
    <path d="M-40 82 240 -20 520 82z" fill="#C2553B"/>
    <path d="M-40 82 240 -20 520 82" fill="none" stroke="#9C3F2A" stroke-width="8" stroke-linejoin="round"/>
    <g fill="#2A55A3">
      <path d="M50 230v-80a30 30 0 0 1 60 0v80z"/><path d="M370 230v-80a30 30 0 0 1 60 0v80z"/>
      <path d="M205 280v-110a35 35 0 0 1 70 0v110z" fill="#1C3B78"/>
    </g>
    <rect x="-10" y="270" width="500" height="14" fill="#E8E2D4"/>
  </g>
  <path d="M770 900 790 584h20l90 316z" fill="#E9D7B2"/>
  ${bush(330, 640, 1.1)}${bush(1190, 650, 1.2, "#3A6A3C")}${bush(560, 600, .7, "#4C7F45")}${bush(1060, 600, .7, "#4C7F45")}${bush(80, 820, 1.6, "#355F35")}${bush(1530, 830, 1.6, "#355F35")}
</svg>`;
}
HS.gardenSVG = gardenSVG;

/* ---------- 5. Shared chrome (header, menu, footer, floating UI) ---------- */
function currentHref() {
  const f = location.pathname.split("/").pop() || "index.html";
  return f === "" ? "index.html" : f;
}
function injectChrome() {
  const cur = currentHref();
  const navLinks = PAGES.map((p) => `<a href="${p.href}"${p.href === cur ? ' aria-current="page"' : ""}><span class="roll"><span>${p.label}</span><span aria-hidden="true">${p.label}</span></span></a>`).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="progress" aria-hidden="true"></div>
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="${esc(SITE.name)}, home">${LOGO_SVG()}<span data-site="name">${esc(SITE.name)}</span></a>
    <nav class="nav" aria-label="Main">${navLinks}<span class="nav-underline" aria-hidden="true"></span></nav>
    <div class="header-tools">
      <a class="icon-btn call-btn" href="${telLink()}" aria-label="Call ${esc(SITE.phoneDisplay)}" data-cursor="Call">${PHONE_SVG}</a>
      <button class="icon-btn theme-btn" type="button" aria-label="Switch theme">
        <svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="seaClip"><rect x="0" y="0" width="24" height="17"/></clipPath></defs>
          <g clip-path="url(#seaClip)"><g class="t-sun"><circle cx="12" cy="11" r="4" fill="#F29A2E"/><path d="M12 3.5v1.6M5.5 11H4M20 11h-1.5M7 6l1 1M17 6l-1 1" stroke="#F29A2E" stroke-width="1.6" stroke-linecap="round"/></g>
          <g class="t-moon"><path d="M14.5 6.5a5 5 0 1 0 3 8 4 4 0 0 1-3-8z" fill="currentColor"/></g></g>
          <path d="M2 17.5h20M5 20.5h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
      <button class="btn header-cta" type="button" data-book data-cursor="Book">${calIcon()}<span>Check dates</span></button>
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="m1" d="M4 9 L12 9 L20 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path class="m2" d="M4 15 L12 15 L20 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>
  </div>`;

  const skip = document.createElement("a");
  skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "Skip to content";

  const menu = document.createElement("div");
  menu.className = "menu"; menu.id = "menu";
  menu.setAttribute("role", "dialog"); menu.setAttribute("aria-modal", "true"); menu.setAttribute("aria-label", "Menu");
  menu.innerHTML = `<div class="menu-photo" aria-hidden="true">${PAGES.map((p) => photo(p.photo, p.label, { colors: p.colors, noLabel: true, alt: "" })).join("")}</div>
    <ul>${PAGES.map((p) => `<li><a href="${p.href}"${p.href === cur ? ' aria-current="page"' : ""}>${p.label}</a></li>`).join("")}</ul>
    <div class="menu-foot"><span data-localtime></span><br><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${esc(SITE.phoneDisplay)}</a></div>`;

  document.body.prepend(skip, header, menu);

  // Footer at the end of the page wrapper
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap">
    <div class="foot-cols">
      <div><a class="brand" href="index.html" style="color:#fff">${LOGO_SVG()}<span>${esc(SITE.name)}</span></a>
        <p style="margin-top:16px;opacity:.85">${esc(SITE.name)}. A calm, family-run homestay in ${esc(SITE.town)}, Sri Lanka.</p></div>
      <div><h4>Explore</h4><ul>${PAGES.map((p) => `<li><a class="link-draw" href="${p.href}">${p.label}</a></li>`).join("")}</ul></div>
      <div><h4>Contact</h4><ul>
        <li><a class="link-draw" href="${waLink()}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a class="link-draw" href="${telLink()}">${esc(SITE.phoneDisplay)}</a></li>
        <li><a class="link-draw" href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
        <li>${esc(SITE.street)}, ${esc(SITE.town)}</li></ul></div>
      <div><h4>Follow</h4><ul>
        <li><a class="link-draw" href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a class="link-draw" href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a></li></ul></div>
    </div>
    <div class="foot-name" aria-hidden="true">${[...SITE.name].map((c) => `<span class="ch">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("")}</div>
    <div class="foot-base"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}, ${esc(SITE.town)}, Sri Lanka</span><span data-localtime></span></div>
  </div>`;
  const wrapEl = $(".page-wrap") || document.body;
  wrapEl.appendChild(footer);

  // Floating UI and overlays
  const extra = document.createElement("div");
  extra.innerHTML = `
  <div class="fab">
    <div class="fab-menu" id="fabMenu">
      <button class="fab-item" type="button" data-chat>${CHAT_SVG}<span>Book in chat</span></button>
      <a class="fab-item fab-item--wa" href="${waLink("Hi, I have a question about " + SITE.name + ".")}" target="_blank" rel="noopener">${WA_SVG}<span>WhatsApp</span></a>
      <a class="fab-item fab-item--call" href="${telLink()}">${PHONE_SVG}<span>Call ${esc(SITE.phoneDisplay)}</span></a>
    </div>
    <button class="fab-main" type="button" aria-expanded="false" aria-controls="fabMenu" aria-label="Contact options">${CHAT_SVG}<svg class="ico-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
  </div>
  <section class="chat" role="dialog" aria-modal="false" aria-labelledby="chatTitle" hidden>
    <header class="chat-head">
      <span class="chat-avatar">${LOGO_SVG()}</span>
      <div><strong id="chatTitle">Booking assistant</strong><small><i class="dot"></i>Replies instantly. The owner confirms on WhatsApp.</small></div>
      <a class="icon-btn" href="${telLink()}" aria-label="Call instead">${PHONE_SVG}</a>
      <button class="icon-btn chat-close" type="button" aria-label="Close chat">${icon("close")}</button>
    </header>
    <div class="chat-log" role="log" aria-live="polite" data-lenis-prevent></div>
    <div class="chat-quick" data-lenis-prevent></div>
    <form class="chat-input"><label class="sr-only" for="chatText">Type a message</label><input id="chatText" autocomplete="off" placeholder="Ask anything, or tap an option"><button type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-6 16-2.5-6.5z" fill="currentColor"/></svg></button></form>
  </section>
  <button class="to-top" type="button" aria-label="Back to top">
    <svg viewBox="0 0 46 54" aria-hidden="true"><path class="bg" d="M3 52V22a20 20 0 0 1 40 0v30z"/><path class="ring" d="M3 52V22a20 20 0 0 1 40 0v30z" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path class="arrowup" d="M17 32l6-6 6 6M23 26v14"/></svg>
  </button>
  <div class="cursor" aria-hidden="true"><span></span></div>
  <div class="grain" aria-hidden="true"></div>
  <div class="page-dim" aria-hidden="true"></div>
  <div class="aperture" aria-hidden="true"><svg><defs><mask id="apMask" maskUnits="userSpaceOnUse"><rect class="ap-rect" fill="#fff"/><path class="hole" fill="#000" d="M-50 65V-15a50 50 0 0 1 100 0v80z"/></mask></defs><rect class="panel ap-rect" mask="url(#apMask)"/></svg><div class="aperture-title"></div></div>
  <div class="drawer-backdrop"></div>
  <div class="drawer" role="dialog" aria-modal="true" aria-labelledby="bkTitle-drawer"><button class="icon-btn drawer-close" type="button" aria-label="Close booking form">${icon("close")}</button><div class="drawer-scroll" data-lenis-prevent></div></div>
  <div class="lightbox" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Photo viewer">
    <div class="lb-top"><span class="lb-count" aria-live="polite"></span><span class="lb-cap"></span><button class="icon-btn lb-close" type="button" aria-label="Close photo viewer">${icon("close")}</button></div>
    <div class="lb-stage"><div class="lb-photo"></div></div>
    <button class="lb-arrow lb-prev" type="button" aria-label="Previous photo">${icon("left")}</button>
    <button class="lb-arrow lb-next" type="button" aria-label="Next photo">${icon("right")}</button>
    <div class="lb-thumbs"></div>
  </div>`;
  document.body.append(...extra.children);
}

/* Fill every [data-site] element and link from the SITE settings */
function bindSite() {
  $$("[data-site]").forEach((el) => {
    const k = el.dataset.site;
    if (k === "year") el.textContent = new Date().getFullYear();
    else if (SITE[k] != null) el.textContent = SITE[k];
  });
  $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa ? a.dataset.wa.replace("{name}", SITE.name) : ""); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-tel]").forEach((a) => (a.href = telLink()));
  $$("[data-mail]").forEach((a) => (a.href = "mailto:" + SITE.email));
  $$("[data-maps]").forEach((a) => (a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.mapQuery)));
  // photos inside SVGs (closing call to action, contact map marker)
  $$("image[href]").forEach((im) => { const h = im.getAttribute("href"); if (/^https?:/.test(h)) return; const f = h.replace(SITE.imgPath, ""); im.setAttribute("href", imgURL(f, 1920)); });
  const t = document.body.dataset.title;
  if (t) document.title = `${t} | ${SITE.name}, ${SITE.town}`;
  // LodgingBusiness structured data, generated from SITE
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "LodgingBusiness",
    name: SITE.name, url: SITE.siteUrl, telephone: "+" + SITE.whatsapp, email: SITE.email,
    priceRange: SITE.priceRange, image: SITE.siteUrl + SITE.imgPath + "home-hero-1.jpg",
    address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.town, addressCountry: "LK" },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    checkinTime: SITE.checkIn, checkoutTime: SITE.checkOut,
    amenityFeature: FACILITIES.map(([, l]) => ({ "@type": "LocationFeatureSpecification", name: l, value: true }))
  });
  document.head.appendChild(ld);
}

/* ---------- 6. Section renderers (content comes from the arrays) ---------- */
const R = {};

/* Home: rooms preview */
R["rooms-preview"] = (el) => {
  el.innerHTML = ROOMS.map((r, i) => `<article class="room-tile" data-room="${r.id}">
    <a class="arch-frame sweep" href="rooms.html#${r.id}" data-shared="${r.id}" data-cursor="View" aria-label="View the ${esc(r.name)}">
      ${photo(r.photos[0], r.name, { colors: r.colors, alt: `${r.name} at ${SITE.name}` })}
    </a>
    <h3>${esc(r.name)}</h3>
    <p>${esc(r.line)}</p>
    <div class="price"><span data-count="${r.price}" data-format="lkr">${lkr(r.price)}</span> <small>/ night</small></div>
    <div class="btn-row">
      <a class="btn btn--ghost" href="rooms.html#${r.id}" data-shared="${r.id}">View room</a>
      <button class="btn" type="button" data-book="${r.id}">${calIcon()}<span>Check dates</span></button>
    </div>
  </article>`).join("");
};

/* Home: facilities tiles and marquee */
R["facilities"] = (el) => {
  el.innerHTML = `<ul class="fac-grid">${FACILITIES.map(([k, l]) => `<li class="fac">${icon(k)}<span>${l}</span></li>`).join("")}</ul>`;
};
R["fac-marquee"] = (el) => {
  const pills = (cobalt) => FACILITIES.concat([["hosts", "Family hosts"]]).map(([k, l], i) => `<span class="pill${(i + cobalt) % 3 === 0 ? " pill--cobalt" : ""}">${icon(k)}${l}</span>`).join("");
  el.innerHTML = `<div class="marquee-row m-left">${pills(0)}${pills(0)}</div><div class="marquee-row m-right">${pills(1)}${pills(1)}</div>`;
  el.setAttribute("aria-hidden", "true");
};

/* Home: gallery preview */
R["gallery-preview"] = (el) => {
  el.innerHTML = GALLERY_PREVIEW.map((gi) => {
    const g = GALLERY[gi];
    return `<figure class="gp-item" style="margin:0"><button type="button" class="gp-open" data-gallery="${gi}" data-cursor="View" aria-label="Open photo: ${esc(g.cap)}" style="all:unset;display:block;cursor:pointer;width:100%">
      ${photo(g.file, g.cap, { colors: g.colors })}</button><figcaption>${esc(g.cap)}</figcaption></figure>`;
  }).join("");
};

/* Home: nearby places (signpost, route map, postcard) */
R["nearby"] = (el) => {
  const home = [300, 210];
  const route = (p) => {
    const [x, y] = p, mx = (home[0] + x) / 2 + (y - home[1]) * 0.25, my = (home[1] + y) / 2 - (x - home[0]) * 0.25;
    return `M${home[0]} ${home[1]} Q${mx} ${my} ${x} ${y}`;
  };
  const boards = NEARBY.map((n, i) => `<button class="board${i === 0 ? " is-active" : ""}" type="button" data-place="${i}" aria-pressed="${i === 0}">
      <span>${n.name}<span class="walk"><svg class="walker" viewBox="0 0 12 14" aria-hidden="true"><circle cx="6" cy="2" r="1.6" fill="currentColor"/><path d="M6 4v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="leg" d="M6 9l-1 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="leg" d="M6 9l1 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>${walkMin(n.dist)} min walk</span></span>
      <span class="tag"><span data-count="${n.dist >= 1000 ? n.dist / 1000 : n.dist}" data-format="${n.dist >= 1000 ? "km" : "m"}">${fmtDist(n.dist)}</span></span>
    </button>`).join("");
  el.innerHTML = `<div class="nearby-grid">
    <div class="nearby-side">
      <div class="signpost" role="group" aria-label="Nearby places"><div class="post" aria-hidden="true"></div>${boards}</div>
      <div class="gate-card">
        <p class="eyebrow">Find us</p>
        <p class="gate-addr">${esc(SITE.street)}, ${esc(SITE.town)}</p>
        <p class="muted">200 m past the temple, blue gate on the left. Free parking inside.</p>
        <a class="btn btn--ghost" data-maps target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>Open in Google Maps</span></a>
      </div>
    </div>
    <div class="nearby-stage">
      <svg class="route-map" viewBox="0 0 640 440" role="img" aria-label="Map of the homestay and nearby places">
        <defs>${NEARBY.map((n, i) => `<mask id="rm${i}" maskUnits="userSpaceOnUse"><path class="rmask" d="${route(n.pin)}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></mask>`).join("")}</defs>
        <path class="sea" d="M640 0H420c30 40 60 70 50 120s20 70 80 90 70 30 90 30z"/>
        <path class="road" d="M-10 380C120 360 200 300 330 300s250 40 330 60"/>
        <path class="road" d="M300 210V440" style="stroke-width:8"/>
        ${NEARBY.map((n, i) => `<path class="route" id="route${i}" d="${route(n.pin)}" mask="url(#rm${i})"/>`).join("")}
        ${NEARBY.map((n, i) => `<g class="pin" data-pin="${i}" transform="translate(${n.pin[0]} ${n.pin[1]})"><circle class="pulse" r="7"/><circle r="7"/><text x="12" y="-10">${n.name}</text></g>`).join("")}
        <g class="home-mark" transform="translate(${home[0]} ${home[1]})"><path d="M-14 16V-2a14 14 0 0 1 28 0v18z" fill="#2A55A3" stroke="#fff" stroke-width="3"/><circle cy="-1" r="3" fill="#F29A2E"/><text class="home-lbl" x="20" y="22">${esc(SITE.name)}</text></g>
        <g class="tuk" transform="translate(${home[0]} ${home[1]})"><g transform="translate(-14 -22)"><path d="M3 18V8a6 6 0 0 1 6-6h12l5 8v8z" fill="#F29A2E" stroke="#1A2340" stroke-width="1.5"/><path d="M10 4h9l3 6H10z" fill="#FFFDF5"/><circle cx="8" cy="19" r="3" fill="#1A2340"/><circle cx="22" cy="19" r="3" fill="#1A2340"/></g></g>
      </svg>
      <div class="dist-tag" aria-hidden="true"></div>
      <div class="postcard3d" aria-live="polite">
        <div class="inner">
          <div class="face front">${photo(NEARBY[0].photo, NEARBY[0].name, { colors: NEARBY[0].colors })}</div>
          <div class="face back"><div><strong>${NEARBY[0].name}</strong><br><span class="stamp-dist">${fmtDist(NEARBY[0].dist)} away</span></div></div>
        </div>
      </div>
    </div>
  </div>`;
};

/* Home: reviews deck */
R["reviews"] = (el) => {
  const stars = '<span class="stars" aria-label="5 out of 5 stars">' + Array.from({ length: 5 }, () => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>').join("") + "</span>";
  el.innerHTML = `<div class="deck" data-cursor="Drag" aria-roledescription="carousel" aria-label="Guest reviews">
    ${REVIEWS.map((r, i) => `<article class="postcard" aria-roledescription="slide" aria-label="${i + 1} of ${REVIEWS.length}" data-i="${i}">
      <div><blockquote>${esc(r.text)}</blockquote><div class="who">${esc(r.name)}, ${esc(r.from)}<small>Review on ${esc(r.source)}</small></div></div>
      <div class="side"><div class="stampbox"><div><span class="flag">${esc(r.code)}</span><br>${esc(r.source)}</div></div>
        <svg class="postmark" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="50" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${esc(SITE.town.toUpperCase().slice(0, 10))}</text><text x="50" y="62" text-anchor="middle" font-size="9" fill="currentColor">SRI LANKA</text><path d="M95 40h30M95 50h30M95 60h30" stroke="currentColor" stroke-width="2"/></svg>
        ${stars}</div>
    </article>`).join("")}
  </div>
  <div class="review-tabs" role="tablist">${REVIEWS.map((r, i) => `<button class="review-tab" role="tab" type="button" aria-selected="${i === 0}" data-i="${i}"><i class="fill"></i><span>${esc(r.name)}, ${esc(r.from)}</span></button>`).join("")}</div>
  <div class="deck-nav"><button class="icon-btn deck-prev" type="button" aria-label="Previous review">${icon("left")}</button><button class="icon-btn deck-next" type="button" aria-label="Next review">${icon("right")}</button></div>`;
};

/* Rooms page: hero fan of arch thumbnails */
R["rooms-fan"] = (el) => {
  el.innerHTML = ROOMS.map((r, i) => `<div class="arch-frame" data-fan="${i}">${photo(r.photos[0], r.name, { colors: r.colors, noLabel: true, alt: "" })}</div>`).join("");
};

/* Rooms page: "pick up your key". A key rack holds one key per room. Each room
   opens like a door: a brass key slides into the keyhole, turns, and the
   keyhole widens until the room fills the frame (scrubbed with scroll). */
const KEYHOLE_D = "M50 13a32 32 0 0 1 12 61.7L74 150H26l12-75.3A32 32 0 0 1 50 13z";
const keySVG = (cls = "") => `<svg class="${cls}" viewBox="0 0 120 40" aria-hidden="true"><circle cx="18" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="18" cy="20" r="4" fill="currentColor" opacity=".35"/><path d="M32 17h80v6H32z" fill="currentColor"/><path d="M86 23h7v9h-7zM100 23h6v12h-6zM108 23h4v7h-4z" fill="currentColor"/></svg>`;
R["key-rack"] = (el) => {
  el.innerHTML = `<div class="kr-board"><span class="kr-label">Pick up a key</span><div class="kr-hooks">${ROOMS.map((r, i) => `<a class="kr-key" href="#${r.id}" data-key="${r.id}" aria-current="false" style="--d:${i * -0.7}s">
      <span class="kr-hook" aria-hidden="true"></span>
      <span class="kr-swing">${keySVG("kr-metal")}<span class="kr-tag"><b>0${i + 1}</b><small>${esc(r.name.replace(/ Room$/, ""))}</small></span></span>
    </a>`).join("")}</div></div>`;
};
R["rooms-keys"] = (el) => {
  el.innerHTML = ROOMS.map((r, i) => `<article class="kh-room" id="${r.id}" data-room="${r.id}" data-i="${i}" aria-labelledby="${r.id}-title">
    <div class="kh-view" data-shared-target="${r.id}">
      ${photo(r.photos[0], r.name, { colors: r.colors, noLabel: true, alt: r.name, cls: "kh-photo", sizes: "100vw" })}
      <div class="kh-door" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="kh-hole" aria-hidden="true">
        ${keySVG("kh-key")}
      </div>
      <span class="kh-no" aria-hidden="true">0${i + 1}</span>
      <button type="button" class="kh-all" data-room-photo="${r.id}:0">${r.photos.length} photos</button>
    </div>
    <div class="kh-body">
      <div class="kh-head">
        <p class="kh-where">${esc(WINDOWS[i].floor)} · ${esc(r.outdoor)}</p>
        <h2 id="${r.id}-title">${esc(r.name)}</h2>
        <div class="room-price"><span data-count="${r.price}" data-format="lkr">${lkr(r.price)}</span> <small>/ night</small></div>
        <div class="kh-thumbs">${r.photos.slice(1).map((p, j) => `<button type="button" data-room-photo="${r.id}:${j + 1}" data-cursor="View" aria-label="View ${esc(r.name)} photo ${j + 2}">${photo(p, "", { colors: r.colors, noLabel: true, alt: "", sizes: "160px" })}</button>`).join("")}</div>
      </div>
      <div class="kh-info">
        <p>${esc(r.desc)}</p>
        <ul class="chips">${r.features.map(([k, l]) => `<li class="chip">${icon(k)}${esc(l)}</li>`).join("")}</ul>
        <dl class="specs"><div><dt>Bed</dt><dd>${esc(r.bed)}</dd></div><div><dt>Max guests</dt><dd>${r.guests}</dd></div><div><dt>Size</dt><dd>${r.size} m²</dd></div></dl>
        <ul class="flower-list"><li>Breakfast included</li><li>Wi-Fi</li><li>Hot water</li></ul>
        <div class="btn-row">
          <button class="btn" type="button" data-book="${r.id}">${calIcon()}<span>Check dates</span></button>
          <button class="btn btn--cobalt" type="button" data-chat="${r.id}">${CHAT_SVG}<span>Book in chat</span></button>
        </div>
        <div class="btn-row small-links">
          <a class="link-draw" data-wa="Hi, I have a question about the ${esc(r.name)} at {name}.">Ask on WhatsApp</a>
          <a class="link-draw" data-tel>Call ${esc(SITE.phoneDisplay)}</a>
        </div>
      </div>
    </div>
  </article>`).join("");
};
const WINDOWS = [{ floor: "Upstairs" }, { floor: "Ground floor" }, { floor: "Ground floor" }]; // SAMPLE: where each room is

/* The key of the room you are reading is lifted off its hook */
function initKeys() {
  const rack = $(".kr-board"); if (!rack) return;
  let cur = null;
  const set = (id) => {
    if (id === cur) return; cur = id;
    $$(".kr-key", rack).forEach((k) => k.setAttribute("aria-current", k.dataset.key === id));
  };
  HS.setRoom = set;
  $$(".kr-key", rack).forEach((k) => k.addEventListener("click", (e) => {
    e.preventDefault();
    const t = document.getElementById(k.dataset.key); set(k.dataset.key);
    const off = -((($(".site-header") || {}).offsetHeight || 72) + rack.offsetHeight + 10);
    if (HS.lenis) HS.lenis.scrollTo(t, { offset: off }); else window.scrollTo({ top: t.getBoundingClientRect().top + scrollY + off, behavior: HS.reduced ? "auto" : "smooth" });
  }));
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set(e.target.dataset.room)), { rootMargin: "-40% 0px -55% 0px" });
  $$(".kh-room").forEach((a) => io.observe(a));
}

R["compare"] = (el) => {
  el.innerHTML = `<div class="table-scroll"><table class="compare"><caption class="sr-only">Compare rooms</caption>
    <thead><tr><th scope="col">Room</th><th scope="col">Guests</th><th scope="col">Bed</th><th scope="col">Outdoor space</th><th scope="col">Price per night</th></tr></thead>
    <tbody>${ROOMS.map((r) => `<tr><td>${esc(r.name)}</td><td>Up to ${r.guests}</td><td>${esc(r.bed)}</td><td>${esc(r.outdoor)}</td><td>${lkr(r.price)}</td></tr>`).join("")}</tbody></table></div>`;
};

const accordionHTML = (items, id) => `<div class="accordion">${items.map(([q, a], i) => `<div class="acc-item">
  <h3 style="margin:0"><button class="acc-btn" type="button" aria-expanded="false" aria-controls="${id}-${i}" id="${id}-b${i}">${esc(q)}<span class="pm" aria-hidden="true"></span></button></h3>
  <div class="acc-panel" id="${id}-${i}" role="region" aria-labelledby="${id}-b${i}" hidden><div>${esc(typeof a === "function" ? a() : a)}</div></div></div>`).join("")}</div>`;
R["rules"] = (el) => (el.innerHTML = accordionHTML(RULES, "rule"));
R["faq"] = (el) => (el.innerHTML = accordionHTML(FAQ, "faq"));

/* Gallery page: hero grid and mosaic */
R["g-hero"] = (el) => {
  const pick = [0, 2, 5, 1, 16, 4, 10, 3, 8];
  el.innerHTML = pick.map((gi, i) => photo(GALLERY[gi].file, GALLERY[gi].cap, { colors: GALLERY[gi].colors, eager: i === 4, noLabel: true, alt: GALLERY[gi].cap })).join("");
};
/* Gallery page: "the light table". Every photo is a print tossed onto a table.
   All = scattered (drag them around on desktop). A category = those prints are
   laid out in neat rows and the rest are swept into a pile at the bottom. */
R["table"] = (el) => {
  el.innerHTML = GALLERY.map((g, i) => `<button type="button" class="print" data-gallery="${i}" data-cat="${g.cat}" data-cursor="View" aria-label="Open photo: ${esc(g.cap)}">
    <span class="print-photo">${photo(g.file, g.cap, { colors: g.colors, noLabel: true, alt: g.cap, sizes: "(max-width: 700px) 50vw, 25vw" })}</span>
    <span class="print-cap">${esc(g.cap)}</span></button>`).join("") + `<p class="pile-label" aria-hidden="true">The other photos (click the pile to spread them out)</p>`;
  layoutTable(el, "all", true);
};
/* seeded random so a layout is stable until "Shuffle" */
let tableSeed = 7;
const rnd = (i, k) => { const x = Math.sin((i + 1) * 99.13 + k * 7.7 + tableSeed * 3.1) * 43758.5453; return x - Math.floor(x); };
function layoutTable(el, filter = "all", apply) {
  const prints = $$(".print", el), W = el.clientWidth || 1000;
  const cols = W > 1050 ? 4 : W > 640 ? 3 : 2, gap = W > 640 ? 26 : 12;
  const pw = (W - gap * (cols - 1)) / cols * (filter === "all" ? 0.9 : 0.96);
  el.style.setProperty("--pw", pw + "px");
  const ph = prints[0] ? prints[0].offsetHeight || pw * 1.2 : pw * 1.2;
  const cellW = (W - pw) / Math.max(1, cols - 1), cellH = ph + gap * 1.4;
  const on = prints.filter((p) => filter === "all" || p.dataset.cat === filter), off = prints.filter((p) => !on.includes(p));
  const out = [];
  on.forEach((p, n) => {
    const c = n % cols, r = Math.floor(n / cols), i = +p.dataset.gallery, loose = filter === "all";
    const edge = loose ? 10 : 0, keep = (x) => Math.min(W - pw - edge, Math.max(edge, x));
    out.push({ el: p, x: keep(c * cellW + (loose ? (rnd(i, 1) - 0.5) * cellW * 0.22 : 0)), y: r * cellH + (loose ? (rnd(i, 2) - 0.5) * cellH * 0.18 : 0), r: loose ? (rnd(i, 3) - 0.5) * 14 : (rnd(i, 3) - 0.5) * 2.4, s: 1, off: false, z: n + 1 });
  });
  const rows = Math.ceil(on.length / cols);
  let H = rows * cellH;
  if (off.length) {
    const sw = pw * 0.48, top = H + 50;
    off.forEach((p, n) => {
      const i = +p.dataset.gallery;
      out.push({ el: p, x: W / 2 - pw / 2 + (n - off.length / 2) * Math.min(26, (W * 0.6) / off.length) + (rnd(i, 4) - 0.5) * 20, y: top + (rnd(i, 5) - 0.5) * 18 - ph * 0.26, r: (rnd(i, 6) - 0.5) * 30, s: 0.48, off: true, z: n + 1 });
    });
    H = top + ph * 0.5 + 10;
    el.style.setProperty("--pile-top", top - 34 + "px");
  }
  el.classList.toggle("has-pile", off.length > 0);
  el.style.height = H + "px";
  out.forEach((o) => {
    o.el.classList.toggle("is-off", o.off);
    o.el.tabIndex = o.off ? -1 : 0;
    o.el.setAttribute("aria-hidden", o.off);
    o.el.dataset.r = o.r;
    if (apply) Object.assign(o.el.style, { transform: `translate(${o.x}px, ${o.y}px) rotate(${o.r}deg) scale(${o.s})`, zIndex: o.z });
  });
  return out;
}
HS.layoutTable = layoutTable;
HS.shuffleTable = () => { tableSeed = Math.random() * 1000; };


/* Contact page: contact options */
R["contact-options"] = (el) => {
  const opt = (k, v, href, copy, btn) => `<div class="c-opt"><span class="k">${k}</span><span class="v">${esc(v)}</span>
    <div class="btn-row">${btn}<button class="btn btn--ghost copy-btn" type="button" data-copy="${esc(copy)}" aria-label="Copy ${k.toLowerCase()}">
      <svg class="card-ico" viewBox="0 0 20 16" aria-hidden="true"><rect x="1" y="1" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="12" y="3" width="5" height="6" fill="none" stroke="currentColor" stroke-width="1.2"/><circle class="stampmark" cx="13" cy="7" r="3.2" fill="#F29A2E" opacity=".9"/><path d="M3 6h6M3 9h5M3 12h7" stroke="currentColor" stroke-width="1.2"/></svg><span>Copy</span></button></div></div>`;
  el.innerHTML = `<div class="c-opt c-opt--call"><span class="k">Call us, normal phone call</span><span class="v">${esc(SITE.phoneDisplay)}</span>
      <p class="muted" style="margin:0">Best between 7 am and 9 pm Sri Lanka time. <span data-localtime></span>.</p>
      <div class="btn-row"><a class="btn" href="${telLink()}">${PHONE_SVG}<span>Call now</span></a></div></div>` +
    opt("WhatsApp", SITE.phoneDisplay, "", SITE.phoneDisplay, `<a class="btn btn--cobalt" href="${waLink()}" target="_blank" rel="noopener">${WA_SVG}<span>Open chat</span></a>`) +
    `<div class="c-opt"><span class="k">Booking assistant</span><span class="v">Book in a quick chat</span>
      <div class="btn-row"><button class="btn btn--cobalt" type="button" data-chat>${CHAT_SVG}<span>Start chat</span></button></div></div>` +
    opt("Email", SITE.email, "", SITE.email, `<a class="btn btn--cobalt" href="mailto:${SITE.email}">${icon("mail")}<span>Write</span></a>`);
};

R["booking-inline"] = (el) => { el.classList.add("bk-inline"); HS.inlineBooking = new Booking(el, { inline: true }); };

/* Dappled light leaf shadows for the reviews background */
R["dapple"] = (el) => {
  el.outerHTML = `<svg class="dapple" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><filter id="leafBlur"><feGaussianBlur stdDeviation="14"/></filter></defs>
  <g filter="url(#leafBlur)" fill="#1A2340">${Array.from({ length: 14 }, (_, i) => `<path transform="translate(${(i * 173) % 1200} ${(i * 97) % 700}) rotate(${(i * 47) % 360})" d="M0 0C60-30 160-30 240 0 160 30 60 30 0 0z"/>`).join("")}</g></svg>`;
};

R["garden"] = (el) => (el.outerHTML = gardenSVG());
R["wave"] = (el) => {
  let d = "M0 30 Q 60 6 120 30"; for (let x = 240; x <= 2880; x += 120) d += ` T ${x} 30`;
  el.outerHTML = `<div style="overflow:hidden" aria-hidden="true"><svg class="wave-divider" viewBox="0 0 1440 60" preserveAspectRatio="none" style="width:200%"><path d="${d}"/></svg></div>`;
};

function renderAll() {
  // generic photo slots: <div data-photo="file.jpg" data-label="..." data-colors="#a,#b">
  $$("[data-photo]").forEach((el) => {
    const html = photo(el.dataset.photo, el.dataset.label || "", { colors: el.dataset.colors ? el.dataset.colors.split(",") : undefined, alt: el.dataset.alt != null ? el.dataset.alt : el.dataset.label, noLabel: !el.dataset.label, eager: el.hasAttribute("data-eager"), cls: el.className, sizes: el.dataset.sizes });
    el.outerHTML = html;
  });
  $$("[data-flower]").forEach((el) => (el.innerHTML = FLOWER("", el.dataset.flower || "#FFFDF5")));
  $$("[data-render]").forEach((el) => { const fn = R[el.dataset.render]; if (fn) fn(el); });
}

/* ---------- 7. Booking component ---------- */
const DAY = 864e5;
const atMidnight = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const fmtDate = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseISO = (s) => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
let bkUid = 0;

class Booking {
  constructor(root, opts = {}) {
    this.root = root; this.inline = !!opts.inline; this.uid = opts.uid || "bk" + (++bkUid);
    const today = atMidnight(new Date());
    this.state = { room: ROOMS[0].id, ci: null, co: null, guests: 2, month: new Date(today.getFullYear(), today.getMonth(), 1), msg: "" };
    this.today = today;
    this.render();
  }
  get room() { return ROOMS.find((r) => r.id === this.state.room) || ROOMS[0]; }
  render() {
    const u = this.uid, r = this.room;
    this.root.innerHTML = `<form class="bk" novalidate>
      <div class="bk-head"><div class="bk-ph-wrap" style="position:relative">${this.headPhoto()}</div>
        <div><h2 id="bkTitle-${u}">Check dates</h2><p class="bk-sub">${esc(r.name)} · ${lkr(r.price)} / night</p></div></div>
      <div class="bk-field" data-f="room"><label for="${u}-room">Room</label>
        <select class="bk-input" id="${u}-room">${ROOMS.map((x) => `<option value="${x.id}">${esc(x.name)}, ${lkr(x.price)}</option>`).join("")}</select></div>
      <div class="bk-field" data-f="dates"><span class="lbl" id="${u}-dl">Check-in and check-out</span>
        <div class="cal" role="group" aria-labelledby="${u}-dl"></div><p class="bk-error" aria-live="polite"></p></div>
      <div class="bk-field" data-f="guests"><span class="lbl" id="${u}-gl">Guests</span>
        <div class="stepper" role="group" aria-labelledby="${u}-gl"><button type="button" class="g-minus" aria-label="Fewer guests">−</button><output aria-live="polite">2</output><button type="button" class="g-plus" aria-label="More guests">+</button><span class="people" aria-hidden="true"></span></div>
        <p class="bk-error" aria-live="polite"></p></div>
      <div class="bk-field"><label for="${u}-msg">Message (optional)</label><textarea class="bk-input" id="${u}-msg" placeholder="Arrival time, airport pickup, special requests"></textarea></div>
      <div class="estimate"><div><small>Estimate</small><span class="est-text" aria-live="polite">Choose your dates</span></div><div class="flap" aria-hidden="true"></div></div>
      <button type="submit" class="btn bk-send">${WA_SVG}<span class="send-label">Send on WhatsApp</span></button>
      <p class="bk-note">The owner checks availability and confirms the booking and price.</p>
      <p class="bk-alt">Prefer to talk? <button type="button" class="link-draw" data-chat>Book in chat</button> or <a class="link-draw" href="${telLink()}">call ${esc(SITE.phoneDisplay)}</a></p>
    </form>`;
    this.form = $("form", this.root);
    $(`#${u}-room`, this.root).value = this.state.room;
    this.bind();
    this.renderCal(); this.renderGuests(); this.updateEstimate(true);
  }
  headPhoto() { const r = this.room; return photo(r.photos[0], r.name, { colors: r.colors, noLabel: true, alt: r.name }); }
  bind() {
    const f = this.form, u = this.uid;
    $(`#${u}-room`, f).addEventListener("change", (e) => this.setRoom(e.target.value, true));
    $(".g-minus", f).addEventListener("click", () => this.setGuests(this.state.guests - 1));
    $(".g-plus", f).addEventListener("click", () => this.setGuests(this.state.guests + 1));
    $(`#${u}-msg`, f).addEventListener("input", (e) => (this.state.msg = e.target.value));
    f.addEventListener("submit", (e) => { e.preventDefault(); this.send(); });
  }
  set(values = {}) {
    if (values.room && values.room !== this.state.room) this.setRoom(values.room, false);
    if (values.ci) { this.state.ci = atMidnight(values.ci); this.state.month = new Date(this.state.ci.getFullYear(), this.state.ci.getMonth(), 1); }
    if (values.co && this.state.ci && values.co > this.state.ci) this.state.co = atMidnight(values.co);
    if (values.guests) this.state.guests = Math.min(5, Math.max(1, +values.guests));
    this.renderCal(); this.renderGuests(); this.updateEstimate();
  }
  setRoom(id, animate) {
    this.state.room = id;
    const r = this.room;
    $(`#${this.uid}-room`, this.form).value = id;
    $(".bk-sub", this.form).textContent = `${r.name} · ${lkr(r.price)} / night`;
    const wrap = $(".bk-ph-wrap", this.form);
    const g = window.gsap;
    if (animate && g && !HS.reduced) {
      // the old room slides out, the new one slides in
      const old = $(".ph", wrap);
      g.to(old, { autoAlpha: 0, x: -24, duration: 0.25, ease: "power2.in", onComplete: () => {
        wrap.innerHTML = this.headPhoto();
        g.from($(".ph", wrap), { autoAlpha: 0, x: 24, duration: 0.5, ease: "power3.out" });
      } });
    } else wrap.innerHTML = this.headPhoto();
    this.clearError("guests");
    this.renderGuests(); this.updateEstimate();
  }
  setGuests(n) {
    n = Math.min(5, Math.max(1, n));
    if (n === this.state.guests) return;
    const grew = n > this.state.guests;
    this.state.guests = n;
    this.clearError("guests");
    this.renderGuests(grew);
  }
  renderGuests(grew) {
    const f = this.form; $("output", f).textContent = this.state.guests;
    const people = $(".people", f);
    const person = '<svg viewBox="0 0 18 22"><circle cx="9" cy="5" r="4" fill="currentColor"/><path d="M1 21a8 8 0 0 1 16 0z" fill="currentColor"/></svg>';
    while (people.children.length < this.state.guests) {
      people.insertAdjacentHTML("beforeend", person);
      if (window.gsap && !HS.reduced && grew) gsap.from(people.lastElementChild, { scale: 0, y: 6, duration: .5, ease: "back.out(3)", transformOrigin: "50% 100%" });
    }
    while (people.children.length > this.state.guests) people.removeChild(people.lastElementChild);
    $(".g-minus", f).disabled = this.state.guests <= 1;
    $(".g-plus", f).disabled = this.state.guests >= 5;
  }
  renderCal(focusISO) {
    const cal = $(".cal", this.form), s = this.state, m = s.month;
    const first = new Date(m.getFullYear(), m.getMonth(), 1);
    const startDow = (first.getDay() + 6) % 7; // Monday first
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    const canPrev = m > new Date(this.today.getFullYear(), this.today.getMonth(), 1);
    let cells = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => `<span class="cal-dow" aria-hidden="true">${d}</span>`).join("");
    for (let i = 0; i < startDow; i++) cells += "<span></span>";
    for (let d = 1; d <= days; d++) {
      const date = new Date(m.getFullYear(), m.getMonth(), d), t = date.getTime();
      const cls = ["cal-day"];
      if (t === this.today.getTime()) cls.push("is-today");
      if (s.ci && t === s.ci.getTime()) cls.push("is-start");
      if (s.co && t === s.co.getTime()) cls.push("is-end");
      if (s.ci && s.co && t > s.ci.getTime() && t < s.co.getTime()) cls.push("in-range");
      const label = date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + (cls.includes("is-start") ? ", check-in" : cls.includes("is-end") ? ", check-out" : "");
      cells += `<button type="button" class="${cls.join(" ")}" data-date="${isoDate(date)}" ${date < this.today ? "disabled" : ""} aria-label="${label}" aria-pressed="${cls.includes("is-start") || cls.includes("is-end")}">${d}</button>`;
    }
    cal.innerHTML = `<div class="cal-top"><button type="button" class="cal-prev" aria-label="Previous month" ${canPrev ? "" : "disabled"}>‹</button>
      <span aria-live="polite">${m.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span><button type="button" class="cal-next" aria-label="Next month">›</button></div>
      <div class="cal-grid">${cells}</div>
      <div class="cal-summary"><span>Check-in<b>${s.ci ? fmtDate(s.ci) : "Tap a day"}</b></span><span style="text-align:right">Check-out<b>${s.co ? fmtDate(s.co) : s.ci ? "Tap a later day" : "–"}</b></span></div>`;
    $(".cal-prev", cal).onclick = () => { s.month = new Date(m.getFullYear(), m.getMonth() - 1, 1); this.renderCal(); };
    $(".cal-next", cal).onclick = () => { s.month = new Date(m.getFullYear(), m.getMonth() + 1, 1); this.renderCal(); };
    $$(".cal-day", cal).forEach((b) => (b.onclick = () => this.pick(parseISO(b.dataset.date))));
    if (focusISO) { const fb = $(`[data-date="${focusISO}"]`, cal); if (fb) fb.focus(); }
    // stepping stones pop in along the stay
    const stones = $$(".in-range", cal);
    if (stones.length && !HS.reduced && this._animStones) {
      stones.forEach((b, i) => { b.animate([{ transform: "scale(.6)", opacity: .3 }, { transform: "scale(1)", opacity: 1 }], { duration: 300, delay: i * 45, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
    }
    this._animStones = false;
  }
  pick(date) {
    const s = this.state;
    if (!s.ci || (s.ci && s.co) || date <= s.ci) { s.ci = date; s.co = null; }
    else { s.co = date; this._animStones = true; }
    this.clearError("dates");
    this.renderCal(isoDate(date));
    this.updateEstimate();
  }
  nights() { const s = this.state; return s.ci && s.co ? Math.round((s.co - s.ci) / DAY) : 0; }
  updateEstimate(initial) {
    const n = this.nights(), r = this.room;
    const txt = $(".est-text", this.form);
    txt.textContent = n ? `${n} night${n > 1 ? "s" : ""} × ${lkr(r.price)} = ${lkr(n * r.price)}` : "Choose your dates";
    setFlap($(".flap", this.form), n ? "LKR " + (n * r.price).toLocaleString("en-US") : "LKR 0", !initial);
  }
  error(field, msg) {
    const el = $(`[data-f="${field}"]`, this.form);
    el.classList.add("has-error");
    $(".bk-error", el).textContent = msg;
    if (window.gsap && !HS.reduced) gsap.fromTo(el, { x: 0 }, { keyframes: { x: [0, -8, 8, -6, 6, 0] }, duration: .45, ease: "power1.inOut" });
    return el;
  }
  clearError(field) { const el = $(`[data-f="${field}"]`, this.form); if (el) { el.classList.remove("has-error"); $(".bk-error", el) && ($(".bk-error", el).textContent = ""); } }
  validate() {
    const s = this.state, r = this.room; let first = null;
    if (!s.ci) first = this.error("dates", "Choose your check-in date on the calendar.");
    else if (!s.co) first = this.error("dates", "Choose a check-out date after check-in.");
    if (s.guests > r.guests) first = first || this.error("guests", `The ${r.name} sleeps up to ${r.guests}. Choose the Family Room for more guests.`);
    if (first) { const b = $("button, select", first); b && b.focus(); }
    return !first;
  }
  message() {
    const s = this.state, r = this.room;
    let m = `Hi, I would like to book a room at ${SITE.name}. Room: ${r.name}. Check-in: ${fmtDate(s.ci)}. Check-out: ${fmtDate(s.co)}. Guests: ${s.guests}.`;
    if (s.msg.trim()) m += ` Note: ${s.msg.trim()}`;
    return m;
  }
  send() {
    if (!this.validate()) return;
    const url = waLink(this.message());
    window.open(url, "_blank", "noopener");
    const btn = $(".bk-send", this.form), label = $(".send-label", btn);
    const done = () => { btn.classList.add("is-sent"); label.textContent = "Opened in WhatsApp"; $("svg", btn).outerHTML = icon("check"); };
    if (window.gsap && !HS.reduced) {
      const r = btn.getBoundingClientRect();
      const b = document.createElement("div");
      b.className = "bubble"; b.innerHTML = '<svg viewBox="0 0 44 38"><path d="M6 2h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H16l-9 8v-8H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" fill="currentColor"/><circle cx="14" cy="15" r="2.4" fill="#fff"/><circle cx="22" cy="15" r="2.4" fill="#fff"/><circle cx="30" cy="15" r="2.4" fill="#fff"/></svg>';
      Object.assign(b.style, { left: r.left + r.width / 2 - 22 + "px", top: r.top + r.height / 2 - 19 + "px" });
      document.body.appendChild(b);
      gsap.timeline()
        .to(btn, { scaleX: .2, scaleY: .8, opacity: 0, duration: .3, ease: "power3.in" })
        .fromTo(b, { scale: .3 }, { scale: 1, duration: .25, ease: "back.out(3)" }, "-=.05")
        .to(b, { y: -window.innerHeight * .6, x: 60, rotation: 12, opacity: 0, duration: .9, ease: "power2.in", onComplete: () => b.remove() })
        .add(done, "-=.7")
        .to(btn, { scaleX: 1, scaleY: 1, opacity: 1, duration: .6, ease: "elastic.out(1,.6)" }, "-=.7");
    } else done();
    clearTimeout(this._t);
    this._t = setTimeout(() => { btn.classList.remove("is-sent"); label.textContent = "Send on WhatsApp"; const s = $("svg", btn); if (s) s.outerHTML = WA_SVG; }, 6000);
  }
}
HS.Booking = Booking;

/* Split-flap digits: each changed character flips like an old station board */
function setFlap(el, str, animate) {
  const chars = [...str];
  while (el.children.length < chars.length) el.insertAdjacentHTML("afterbegin", '<span class="d"></span>');
  while (el.children.length > chars.length) el.removeChild(el.firstElementChild);
  Array.from(el.children).forEach((d, i) => {
    const c = chars[i];
    d.classList.toggle("sep", !/\d/.test(c));
    if (d.textContent === c) return;
    if (animate && window.gsap && !HS.reduced && /\d/.test(c)) {
      gsap.timeline({ delay: i * 0.04 })
        .to(d, { rotateX: -90, duration: .12, ease: "power1.in" })
        .add(() => (d.textContent = c))
        .fromTo(d, { rotateX: 90 }, { rotateX: 0, duration: .22, ease: "back.out(2)" });
    } else d.textContent = c === " " ? " " : c;
  });
}

/* Drawer (desktop) / bottom sheet (mobile) that holds the shared booking form */
const drawer = { open: false, lastFocus: null, bk: null };
function openBooking(values = {}, fromEl = null) {
  const d = $(".drawer"), back = $(".drawer-backdrop");
  if (!drawer.bk) drawer.bk = new Booking($(".drawer-scroll", d), { uid: "drawer" });
  drawer.bk.set(values);
  drawer.lastFocus = document.activeElement;
  drawer.open = true;
  HS.lenis && HS.lenis.stop();
  document.documentElement.style.overflow = "hidden";
  d.classList.add("is-open"); back.classList.add("is-open");
  const g = window.gsap, mobile = window.innerWidth <= 640;
  const prop = mobile ? "yPercent" : "xPercent";
  const focusFirst = () => { const s = $("select", d); s && s.focus({ preventScroll: true }); };
  if (g && !HS.reduced) {
    g.set(d, { x: 0, y: 0, xPercent: 0, yPercent: 0, [prop]: 105 });
    const tl = g.timeline({ onComplete: focusFirst });
    // the button morphs into the panel
    if (fromEl && fromEl.getBoundingClientRect) {
      const r = fromEl.getBoundingClientRect(), dr = { left: mobile ? 0 : window.innerWidth - d.offsetWidth, top: mobile ? window.innerHeight - d.offsetHeight : 0, width: d.offsetWidth, height: mobile ? d.offsetHeight : window.innerHeight };
      const ghost = document.createElement("div"); ghost.className = "morph-ghost"; document.body.appendChild(ghost);
      g.set(ghost, { left: r.left, top: r.top, width: r.width, height: r.height });
      tl.to(ghost, { left: dr.left, top: dr.top, width: dr.width, height: dr.height, borderRadius: mobile ? "24px 24px 0 0" : 0, backgroundColor: getComputedStyle(document.body).backgroundColor, duration: .55, ease: "power3.inOut" })
        .set(d, { [prop]: 0 })
        .add(() => ghost.remove());
    } else {
      tl.to(d, { [prop]: 0, duration: .7, ease: "expo.out" });
    }
    tl.from($$(".bk > *", d), { y: 24, opacity: 0, duration: .6, stagger: .06, ease: "expo.out" }, "-=.15");
    // preselected room photo flies into the form header (manual Flip)
    const src = fromEl && fromEl.closest("[data-room]") && $(".ph", fromEl.closest("[data-room]"));
    if (src) {
      tl.add(() => {
        const target = $(".bk-ph-wrap .ph", d); if (!target) return;
        const a = src.getBoundingClientRect(), b = target.getBoundingClientRect();
        g.from(target, { x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: "0 0", duration: .9, ease: "expo.out" });
      }, "<");
    }
  } else { d.style.transform = "none"; focusFirst(); }
}
function closeBooking() {
  if (!drawer.open) return;
  const d = $(".drawer"), back = $(".drawer-backdrop");
  drawer.open = false;
  back.classList.remove("is-open");
  const finish = () => { d.classList.remove("is-open"); d.style.transform = ""; HS.lenis && HS.lenis.start(); document.documentElement.style.overflow = ""; drawer.lastFocus && drawer.lastFocus.focus && drawer.lastFocus.focus({ preventScroll: true }); };
  if (window.gsap && !HS.reduced) {
    const mobile = window.innerWidth <= 640;
    gsap.to(d, { [mobile ? "yPercent" : "xPercent"]: 105, duration: .5, ease: "power3.in", onComplete: () => { gsap.set(d, { clearProps: "all" }); finish(); } });
  } else finish();
}
HS.openBooking = openBooking; HS.closeBooking = closeBooking;

/* Focus trap shared by drawer, menu and lightbox */
function trapFocus(container, e) {
  const f = $$('a[href], button:not([disabled]), select, textarea, input, [tabindex]:not([tabindex="-1"])', container).filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ---------- 8. Lightbox ---------- */
const lb = { open: false, items: [], i: 0, from: null, lastFocus: null };
function lbRender(dir = 0) {
  const L = $(".lightbox"), it = lb.items[lb.i];
  const ph = $(".lb-photo", L);
  const html = photo(it.file, it.cap, { colors: it.colors, alt: it.cap, eager: true, sizes: "100vw" });
  if (window.gsap && !HS.reduced && dir) {
    const old = ph.firstElementChild;
    ph.insertAdjacentHTML("beforeend", html);
    const nu = ph.lastElementChild;
    gsap.fromTo(nu, { xPercent: 30 * dir, opacity: 0 }, { xPercent: 0, opacity: 1, duration: .6, ease: "expo.out" });
    gsap.to(old, { xPercent: -30 * dir, opacity: 0, duration: .5, ease: "expo.out", onComplete: () => old.remove() });
  } else ph.innerHTML = html;
  $(".lb-count", L).textContent = `${lb.i + 1} of ${lb.items.length}`;
  $(".lb-cap", L).textContent = it.cap;
  const th = $(".lb-thumbs", L);
  if (th.children.length !== lb.items.length) {
    th.innerHTML = lb.items.map((x, j) => `<button type="button" aria-label="Show photo ${j + 1}: ${esc(x.cap)}" data-j="${j}">${photo(x.file, "", { colors: x.colors, noLabel: true, alt: "" })}</button>`).join("");
    $$("button", th).forEach((b) => (b.onclick = () => lbGo(+b.dataset.j - lb.i)));
  }
  $$("button", th).forEach((b, j) => b.classList.toggle("on", j === lb.i));
  // slide the thumbnail strip so the current one stays centred
  const cur = th.children[lb.i];
  if (cur) {
    const shift = th.clientWidth / 2 - (cur.offsetLeft + cur.offsetWidth / 2);
    const x = Math.min(0, Math.max(shift, th.clientWidth - th.scrollWidth));
    if (window.gsap) gsap.to(th.children, { x: th.scrollWidth > th.clientWidth ? x : 0, duration: .6, ease: "expo.out" });
  }
}
function lbGo(d) { if (!d) return; lb.i = (lb.i + d + lb.items.length) % lb.items.length; lbRender(Math.sign(d)); }
function openLightbox(index, fromEl, items = GALLERY) {
  const L = $(".lightbox");
  lb.items = items; lb.i = index; lb.from = fromEl; lb.open = true; lb.lastFocus = document.activeElement;
  $(".lb-thumbs", L).innerHTML = "";
  L.classList.add("is-open");
  HS.lenis && HS.lenis.stop();
  document.documentElement.style.overflow = "hidden";
  lbRender(0);
  $(".lb-close", L).focus({ preventScroll: true });
  if (window.gsap && !HS.reduced) {
    gsap.fromTo(L, { backgroundColor: "rgba(10,14,28,0)" }, { backgroundColor: "rgba(10,14,28,.94)", duration: .5 });
    gsap.from([$(".lb-top", L), $(".lb-thumbs", L), ...$$(".lb-arrow", L)], { opacity: 0, duration: .5, delay: .3 });
    const src = fromEl && $(".ph", fromEl);
    const ph = $(".lb-photo", L);
    if (src) {
      const a = src.getBoundingClientRect(), b = ph.getBoundingClientRect();
      gsap.from(ph, { x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: "0 0", duration: .8, ease: "expo.out" });
    }
  }
}
function closeLightbox() {
  if (!lb.open) return;
  const L = $(".lightbox"), ph = $(".lb-photo", L);
  lb.open = false;
  const finish = () => { L.classList.remove("is-open"); L.style.backgroundColor = ""; $(".lb-photo", L).style.transform = ""; window.gsap && gsap.set([ph, L, ...$$(".lb-top, .lb-thumbs, .lb-arrow", L)], { clearProps: "all" }); HS.lenis && HS.lenis.start(); document.documentElement.style.overflow = ""; lb.lastFocus && lb.lastFocus.focus({ preventScroll: true }); };
  if (window.gsap && !HS.reduced) {
    // close back to the photo's position in the grid (if it is on the page)
    const target = $(`[data-gallery="${GALLERY.indexOf(lb.items[lb.i])}"] .ph`);
    const tl = gsap.timeline({ onComplete: finish });
    if (target && target.offsetParent) {
      const a = target.getBoundingClientRect(), b = ph.getBoundingClientRect();
      tl.to(ph, { x: a.left - b.left + gsap.getProperty(ph, "x"), y: a.top - b.top + gsap.getProperty(ph, "y"), scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: "0 0", duration: .6, ease: "power3.inOut" }, 0);
    } else tl.to(ph, { scale: .8, opacity: 0, duration: .4 }, 0);
    tl.to(L, { backgroundColor: "rgba(10,14,28,0)", duration: .5 }, 0).to($$(".lb-top, .lb-thumbs, .lb-arrow", L), { opacity: 0, duration: .2 }, 0);
  } else finish();
}
function initLightboxGestures() {
  const L = $(".lightbox"), stage = $(".lb-stage", L);
  $(".lb-close", L).onclick = closeLightbox;
  $(".lb-prev", L).onclick = () => lbGo(-1);
  $(".lb-next", L).onclick = () => lbGo(1);
  let sx = 0, sy = 0, dragging = false;
  stage.addEventListener("pointerdown", (e) => { dragging = true; sx = e.clientX; sy = e.clientY; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dy = e.clientY - sy, dx = e.clientX - sx;
    const ph = $(".lb-photo", L);
    if (Math.abs(dy) > Math.abs(dx) && dy > 0) {
      // drag down: the photo shrinks with the drag
      const s = Math.max(.6, 1 - dy / 900);
      ph.style.transform = `translate(${dx * .3}px, ${dy}px) scale(${s})`;
      L.style.backgroundColor = `rgba(10,14,28,${Math.max(.3, .94 - dy / 600)})`;
    } else ph.style.transform = `translateX(${dx * .5}px)`;
  });
  const end = (e) => {
    if (!dragging) return; dragging = false;
    const dy = e.clientY - sy, dx = e.clientX - sx, ph = $(".lb-photo", L);
    if (dy > 120 && Math.abs(dy) > Math.abs(dx)) { closeLightbox(); return; }
    ph.style.transform = ""; L.style.backgroundColor = "";
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) lbGo(dx < 0 ? 1 : -1);
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
}
HS.openLightbox = openLightbox;

/* ---------- 9. Accordions, copy buttons, menu, theme, header ---------- */
function initAccordions() {
  $$(".acc-btn").forEach((b) => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    const p = document.getElementById(b.getAttribute("aria-controls"));
    b.setAttribute("aria-expanded", !open);
    if (window.gsap && !HS.reduced) {
      if (!open) { p.hidden = false; gsap.fromTo(p, { height: 0 }, { height: "auto", duration: .6, ease: "expo.out", onComplete: () => HS.refresh && HS.refresh() }); gsap.fromTo(p.firstElementChild, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: .5, delay: .1 }); }
      else gsap.to(p, { height: 0, duration: .45, ease: "power3.inOut", onComplete: () => { p.hidden = true; HS.refresh && HS.refresh(); } });
    } else { p.hidden = open; p.style.height = open ? "0" : "auto"; }
  }));
}

function initCopy() {
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); }
    catch { const t = document.createElement("textarea"); t.value = b.dataset.copy; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    const label = $("span", b);
    b.classList.add("copied"); label.textContent = "Copied";
    if (window.gsap && !HS.reduced) gsap.fromTo($(".stampmark", b), { scale: 2.2, transformOrigin: "50% 50%" }, { scale: 1, duration: .35, ease: "back.out(3)" });
    setTimeout(() => { b.classList.remove("copied"); label.textContent = "Copy"; }, 2200);
  }));
}

function initTheme() {
  const btn = $(".theme-btn");
  const setLabel = () => btn.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  setLabel();
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setLabel(); applySky();
  });
}

function initMenu() {
  const btn = $(".menu-btn"), menu = $("#menu");
  const links = $$("a", menu), photos = $$(".menu-photo .ph", menu);
  const cur = PAGES.findIndex((p) => p.href === currentHref());
  const showPhoto = (i) => photos.forEach((p, j) => p.classList.toggle("on", j === i));
  links.forEach((a, i) => { if (i < PAGES.length) { a.addEventListener("mouseenter", () => showPhoto(i)); a.addEventListener("focus", () => showPhoto(i)); } });
  const m1 = $(".m1", btn), m2 = $(".m2", btn);
  const set = (open) => {
    btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const g = window.gsap;
    if (open) { menu.classList.add("is-open"); showPhoto(Math.max(0, cur)); HS.lenis && HS.lenis.stop(); }
    if (!g || HS.reduced) {
      if (!open) menu.classList.remove("is-open");
      m1.setAttribute("d", open ? "M6 6 L12 12 L18 18" : "M4 9 L12 9 L20 9");
      m2.setAttribute("d", open ? "M6 18 L12 12 L18 6" : "M4 15 L12 15 L20 15");
      if (open) links[0].focus(); else { HS.lenis && HS.lenis.start(); btn.focus(); }
      return;
    }
    const r = btn.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
    const small = `inset(${r.top}px ${W - r.right}px ${H - r.bottom}px ${r.left}px round 50% 50% 8px 8px / 34% 34% 8px 8px)`;
    const full = "inset(0px 0px 0px 0px round 0% 0% 0px 0px / 0% 0% 0px 0px)";
    const lis = $$("li a", menu);
    if (open) {
      // icon: two lines → latch and bar → close
      g.timeline().to(m1, { attr: { d: "M4 9 L16 9 L16 13" }, duration: .18 }).to(m1, { attr: { d: "M6 6 L12 12 L18 18" }, duration: .25, ease: "back.out(2)" });
      g.timeline().to(m2, { attr: { d: "M4 15 L12 15 L20 15" }, duration: .18 }).to(m2, { attr: { d: "M6 18 L12 12 L18 6" }, duration: .25, ease: "back.out(2)" });
      g.timeline()
        .fromTo(menu, { clipPath: small }, { clipPath: full, duration: .8, ease: "power3.inOut" })
        .fromTo(lis, { yPercent: 110 }, { yPercent: 0, duration: .8, stagger: .08, ease: "expo.out" }, "-=.35")
        .add(() => links[0].focus());
    } else {
      g.timeline().to(m1, { attr: { d: "M4 9 L16 9 L16 13" }, duration: .18 }).to(m1, { attr: { d: "M4 9 L12 9 L20 9" }, duration: .25 });
      g.timeline().to(m2, { attr: { d: "M4 15 L12 15 L20 15" }, duration: .43 });
      g.timeline({ onComplete: () => { menu.classList.remove("is-open"); g.set(menu, { clearProps: "clipPath" }); HS.lenis && HS.lenis.start(); btn.focus(); } })
        .to(lis, { yPercent: -110, duration: .35, stagger: .04, ease: "power3.in" })
        .to(menu, { clipPath: small, duration: .6, ease: "power3.inOut" }, "-=.1");
    }
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("keydown", (e) => { if (e.key === "Tab") trapFocus($(".site-header").parentNode === document.body ? menu : menu, e); });
  HS.closeMenu = () => btn.getAttribute("aria-expanded") === "true" && set(false);
}

function initHeader() {
  const h = $(".site-header"), prog = $(".progress", h), top = $(".to-top"), ring = top && $(".ring", top);
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    h.classList.toggle("is-scrolled", y > 40);
    if (!$("#menu").classList.contains("is-open")) h.classList.toggle("is-hidden", y > lastY && y > 300);
    lastY = y;
    const p = max > 0 ? y / max : 0;
    prog.style.transform = `scaleX(${p})`;
    if (ring) ring.style.strokeDashoffset = 1 - p;
    top.classList.toggle("show", y > window.innerHeight);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top.addEventListener("click", () => {
    if (HS.lenis) HS.lenis.scrollTo(0, { duration: 1.4, onComplete: () => HS.hooks.replayHero && HS.hooks.replayHero() });
    else { window.scrollTo({ top: 0, behavior: HS.reduced ? "auto" : "smooth" }); }
  });
}

/* Hero booking bar → opens the drawer with the values filled in */
/* Hero glass cards: facts read from the settings so they stay correct */
function initHeroFacts() {
  const r = $('[data-hero-fact="rooms"]'), c = $('[data-hero-fact="checkin"]');
  if (r) r.innerHTML = `${ROOMS.length} garden rooms<small>From ${lkr(Math.min(...ROOMS.map((x) => x.price)))} a night</small>`;
  if (c) c.innerHTML = `Check-in from ${esc(SITE.checkIn)}<small>Free Wi-Fi and parking</small>`;
}

/* ---------- 10. Global click and key handling ---------- */
function initDelegation() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-book]");
    if (b) { e.preventDefault(); HS.closeMenu && HS.closeMenu(); openBooking(b.dataset.book ? { room: b.dataset.book } : {}, b); return; }
    const c = e.target.closest("[data-chat]");
    if (c) { e.preventDefault(); HS.closeMenu && HS.closeMenu(); if (drawer.open) closeBooking(); openChat(c.dataset.chat ? { room: c.dataset.chat } : {}); return; }
    const rp = e.target.closest("[data-room-photo]");
    if (rp) {
      const [id, j] = rp.dataset.roomPhoto.split(":"), r = ROOMS.find((x) => x.id === id);
      openLightbox(+j, rp, r.photos.map((f, k) => ({ file: f, cap: `${r.name}, photo ${k + 1}`, colors: r.colors })));
      return;
    }
    const g = e.target.closest("[data-gallery]");
    if (g) {
      e.preventDefault();
      if (g.dataset.dragged) return; // a print that was just dragged, not clicked
      const all = $$(".print:not(.is-off)");
      if (all.length && g.classList.contains("print")) {
        if (g.classList.contains("is-off")) { const a = $('[data-filter="all"]'); a && a.click(); return; } // the pile: spread everything out again
        const items = all.map((x) => GALLERY[+x.dataset.gallery]);
        openLightbox(all.indexOf(g), g, items);
      } else openLightbox(+g.dataset.gallery, g);
    }
  });
  $(".drawer-close").addEventListener("click", closeBooking);
  $(".drawer-backdrop").addEventListener("click", closeBooking);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (lb.open) closeLightbox(); else if (drawer.open) closeBooking(); else if (!$(".chat").hidden) closeChat(); else if ($(".fab").classList.contains("is-open")) { closeFab(); $(".fab-main").focus(); } else HS.closeMenu && HS.closeMenu(); }
    if (lb.open) { if (e.key === "ArrowRight") lbGo(1); if (e.key === "ArrowLeft") lbGo(-1); if (e.key === "Tab") trapFocus($(".lightbox"), e); }
    else if (drawer.open && e.key === "Tab") trapFocus($(".drawer"), e);
  });
}

/* Compare table: hovering a room name highlights its row */
function initCompare() {
  $$(".compare tbody td:first-child").forEach((td) => {
    td.addEventListener("mouseenter", () => td.parentNode.classList.add("hl"));
    td.addEventListener("mouseleave", () => td.parentNode.classList.remove("hl"));
  });
}

/* Gallery filters (Flip version lives in motion.js; this is the plain fallback) */
function initFilters() {
  const bar = $(".filters"); if (!bar) return;
  const table = $(".table");
  const current = () => ($('[aria-pressed="true"]', bar) || {}).dataset?.filter || "all";
  $$("button[data-filter]", bar).forEach((b) => b.addEventListener("click", () => {
    $$("button[data-filter]", bar).forEach((x) => x.setAttribute("aria-pressed", x === b));
    if (HS.hooks.filter) HS.hooks.filter(b.dataset.filter, b);
    else layoutTable(table, b.dataset.filter, true);
  }));
  const sh = $(".shuffle");
  if (sh) sh.addEventListener("click", () => { HS.shuffleTable(); HS.hooks.filter ? HS.hooks.filter(current(), $('[aria-pressed="true"]', bar), true) : layoutTable(table, current(), true); });
  let w = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(w - window.innerWidth) < 40) return;
    w = window.innerWidth;
    HS.hooks.filter ? HS.hooks.filter(current(), $('[aria-pressed="true"]', bar), false, true) : layoutTable(table, current(), true);
  });
}

/* Swipe-row buttons on touch layouts */
function initRowButtons() {
  $$("[data-row-prev], [data-row-next]").forEach((b) => b.addEventListener("click", () => {
    const row = document.getElementById(b.dataset.rowPrev || b.dataset.rowNext);
    row.scrollBy({ left: (b.dataset.rowNext ? 1 : -1) * row.clientWidth * .8, behavior: HS.reduced ? "auto" : "smooth" });
  }));
}

/* Nearby signpost: tapping a board selects that place (motion.js adds the tuk-tuk and postcard flip) */
function initNearby() {
  const boards = $$(".board"); if (!boards.length) return;
  let cur = 0;
  const swap = (i) => {
    const n = NEARBY[i];
    $(".postcard3d .back", document).innerHTML = `<div><strong>${esc(n.name)}</strong><br><span class="stamp-dist">${fmtDist(n.dist)} away</span></div>`;
    $(".postcard3d .front").innerHTML = photo(n.photo, n.name, { colors: n.colors });
  };
  HS.nearbySwap = swap;
  boards.forEach((b, i) => b.addEventListener("click", () => {
    boards.forEach((x, j) => { x.classList.toggle("is-active", j === i); x.setAttribute("aria-pressed", j === i); });
    if (HS.hooks.place) HS.hooks.place(i, cur); else swap(i);
    cur = i;
  }));
}

/* Reviews deck: basic version shows one card at a time (motion.js animates it) */
function initDeck() {
  const deck = $(".deck"); if (!deck) return;
  const cards = $$(".postcard", deck), tabs = $$(".review-tab");
  let cur = 0;
  const go = (i) => {
    i = (i + cards.length) % cards.length;
    const dir = i > cur || (cur === cards.length - 1 && i === 0) ? 1 : -1;
    if (HS.hooks.deckGo) HS.hooks.deckGo(i, dir, cur);
    else cards.forEach((c, j) => { c.style.visibility = j === i ? "visible" : "hidden"; $$(".stars svg", c).forEach((s) => s.classList.add("on")); $(".postmark", c).style.opacity = .85; });
    tabs.forEach((t, j) => t.setAttribute("aria-selected", j === i));
    cur = i;
  };
  HS.deck = { go: (i) => go(i), get cur() { return cur; }, cards, tabs };
  tabs.forEach((t, j) => t.addEventListener("click", () => go(j)));
  $(".deck-prev").addEventListener("click", () => go(cur - 1));
  $(".deck-next").addEventListener("click", () => go(cur + 1));
  if (!window.gsap || HS.reduced) go(0);
}

/* ---------- 10b. Booking assistant (guided chat, runs in the browser) ----------
   Walks the guest through room → dates → guests → requests → summary, answers
   common questions from the FAQ, then opens WhatsApp with the request filled in.
   No server and no AI service: everything here is rule-based and private. */
const chat = { s: {}, step: null, started: false, lastQuick: [], lastFocus: null };
const pause = (ms) => new Promise((r) => setTimeout(r, HS.reduced ? 0 : ms));
const fmtShort = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
function bookingMessage(s) {
  const r = ROOMS.find((x) => x.id === s.room);
  let m = `Hi, I would like to book a room at ${SITE.name}. Room: ${r.name}. Check-in: ${fmtDate(s.ci)}. Check-out: ${fmtDate(s.co)}. Guests: ${s.guests}.`;
  if (s.note && s.note.trim()) m += ` Note: ${s.note.trim()}`;
  return m;
}
function chatScroll() { const l = $(".chat-log"); l.scrollTop = l.scrollHeight; }
function popIn(el) { if (window.gsap && !HS.reduced) gsap.from(el, { y: 14, opacity: 0, duration: 0.45, ease: "expo.out" }); }
async function bot(html, delay = 650) {
  const log = $(".chat-log"), m = document.createElement("div");
  m.className = "msg bot typing"; m.innerHTML = "<i></i><i></i><i></i>"; m.setAttribute("aria-label", "Assistant is typing");
  log.appendChild(m); chatScroll();
  await pause(delay);
  m.className = "msg bot"; m.removeAttribute("aria-label"); m.innerHTML = html;
  popIn(m); chatScroll();
  return m;
}
function me(text) {
  const m = document.createElement("div");
  m.className = "msg me"; m.textContent = text;
  $(".chat-log").appendChild(m); popIn(m); chatScroll();
}
function quick(items) {
  const q = $(".chat-quick"); q.innerHTML = ""; chat.lastQuick = items;
  items.forEach((it) => {
    const b = document.createElement(it.href ? "a" : "button");
    b.className = "qr" + (it.cls ? " " + it.cls : "");
    if (it.href) { b.href = it.href; if (it.blank) { b.target = "_blank"; b.rel = "noopener"; } } else b.type = "button";
    b.innerHTML = it.html || esc(it.label);
    b.addEventListener("click", () => { if (it.href && !it.do) return; if (it.echo !== false) me(it.label); q.innerHTML = ""; it.do && it.do(); });
    q.appendChild(b);
  });
  chatScroll();
  if (window.gsap && !HS.reduced) gsap.from(q.children, { y: 10, opacity: 0, duration: 0.4, stagger: 0.05, ease: "expo.out" });
}
const callChip = () => ({ label: `Call ${SITE.phoneDisplay}`, html: `${PHONE_SVG}<span>Call instead</span>`, href: telLink(), cls: "qr--ghost" });

async function askRoom() {
  chat.step = "room";
  const m = await bot(`Which room would you like?<div class="chat-rooms">${ROOMS.map((r) => `<button type="button" class="chat-room" data-r="${r.id}">${photo(r.photos[0], r.name, { colors: r.colors, noLabel: true, alt: "" })}<b>${esc(r.name)}</b><small>${lkr(r.price)} / night · sleeps ${r.guests}</small></button>`).join("")}</div>`, 500);
  m.classList.add("wide");
  $$(".chat-room", m).forEach((b) => b.addEventListener("click", () => { if (chat.step !== "room") return; $$(".chat-room", m).forEach((x) => (x.disabled = true)); b.classList.add("picked"); pickRoom(b.dataset.r); }));
  quick([{ label: "Help me choose", do: helpChoose }, callChip()]);
}
async function helpChoose() {
  await bot("Couples love the <b>Deluxe Double</b> upstairs with its balcony. Families take the <b>Family Room</b>, which sleeps five. Friends usually pick the <b>Garden Twin</b>, right on the lawn.");
  quick(ROOMS.map((r) => ({ label: r.name, do: () => pickRoom(r.id, true) })));
}
async function pickRoom(id, echoed) {
  const r = ROOMS.find((x) => x.id === id); if (!r) return;
  chat.s.room = id; chat.step = "busy";
  if (!echoed) me(r.name);
  $(".chat-quick").innerHTML = "";
  await bot(`Lovely choice. The ${esc(r.name)} is ${lkr(r.price)} a night, breakfast included.`);
  if (chat.s.ci && chat.s.co) return chat.s.guests > r.guests ? askGuests() : summary();
  askDates();
}
async function askDates() {
  chat.step = "dates";
  const m = await bot(`When would you like to stay? Tap your check-in day, then your check-out day.<div class="chat-cal"></div>`, 500);
  m.classList.add("wide");
  miniCal($(".chat-cal", m), (ci, co) => {
    chat.s.ci = ci; chat.s.co = co;
    me(`${fmtShort(ci)} to ${fmtShort(co)}`);
    const r = ROOMS.find((x) => x.id === chat.s.room);
    if (chat.s.guests && chat.s.guests <= r.guests) summary(); else askGuests();
  });
  quick([callChip()]);
}
function miniCal(el, done) {
  const today = atMidnight(new Date());
  const st = { ci: null, co: null, month: new Date(today.getFullYear(), today.getMonth(), 1), locked: false };
  const render = () => {
    const m = st.month, first = (new Date(m.getFullYear(), m.getMonth(), 1).getDay() + 6) % 7, days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    let cells = "";
    for (let i = 0; i < first; i++) cells += "<span></span>";
    for (let d = 1; d <= days; d++) {
      const date = new Date(m.getFullYear(), m.getMonth(), d), t = date.getTime(), c = ["cal-day"];
      if (t === today.getTime()) c.push("is-today");
      if (st.ci && t === st.ci.getTime()) c.push("is-start");
      if (st.co && t === st.co.getTime()) c.push("is-end");
      if (st.ci && st.co && t > st.ci && t < st.co) c.push("in-range");
      cells += `<button type="button" class="${c.join(" ")}" data-d="${isoDate(date)}" ${date < today || st.locked ? "disabled" : ""} aria-label="${date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}">${d}</button>`;
    }
    const n = st.ci && st.co ? Math.round((st.co - st.ci) / DAY) : 0;
    el.innerHTML = `<div class="cal-top"><button type="button" class="p" aria-label="Previous month" ${m <= new Date(today.getFullYear(), today.getMonth(), 1) || st.locked ? "disabled" : ""}>‹</button><span>${m.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span><button type="button" class="n" aria-label="Next month" ${st.locked ? "disabled" : ""}>›</button></div>
      <div class="cal-grid">${["M", "T", "W", "T", "F", "S", "S"].map((x) => `<span class="cal-dow">${x}</span>`).join("")}${cells}</div>
      ${n && !st.locked ? `<button type="button" class="qr qr--primary chat-cal-ok">Confirm ${n} night${n > 1 ? "s" : ""}</button>` : ""}`;
    $(".p", el).onclick = () => { st.month = new Date(m.getFullYear(), m.getMonth() - 1, 1); render(); };
    $(".n", el).onclick = () => { st.month = new Date(m.getFullYear(), m.getMonth() + 1, 1); render(); };
    $$(".cal-day", el).forEach((b) => (b.onclick = () => {
      const d = parseISO(b.dataset.d);
      if (!st.ci || st.co || d <= st.ci) { st.ci = d; st.co = null; } else st.co = d;
      render(); chatScroll();
    }));
    const ok = $(".chat-cal-ok", el);
    if (ok) ok.onclick = () => { st.locked = true; render(); done(st.ci, st.co); };
  };
  render();
}
async function askGuests() {
  chat.step = "guests";
  await bot("How many guests, including children?");
  quick([1, 2, 3, 4, 5].map((n) => ({ label: String(n), do: () => pickGuests(n) })).concat([callChip()]));
}
async function pickGuests(n) {
  const r = ROOMS.find((x) => x.id === chat.s.room);
  chat.step = "busy";
  if (n > r.guests) {
    const fam = ROOMS.reduce((a, b) => (b.guests > a.guests ? b : a));
    await bot(`The ${esc(r.name)} sleeps up to ${r.guests}. The ${esc(fam.name)} sleeps ${fam.guests} for ${lkr(fam.price)} a night.`);
    quick([{ label: `Switch to the ${fam.name}`, do: () => { chat.s.room = fam.id; chat.s.guests = n; askNote(); } }, { label: "Choose fewer guests", do: askGuests }]);
    return;
  }
  chat.s.guests = n;
  chat.s.note == null ? askNote() : summary();
}
async function askNote() {
  chat.step = "note";
  await bot("Anything we should know? Arrival time, airport pickup, food preferences. Type it below or tap an option.");
  quick([{ label: "No, that's all", do: () => { chat.s.note = ""; summary(); } }, { label: "Airport pickup please", do: () => { chat.s.note = "Airport pickup please"; summary(); } }, { label: "I'll arrive late", do: () => { chat.s.note = "Arriving late in the evening"; summary(); } }]);
  $("#chatText").focus();
}
async function summary() {
  chat.step = "summary";
  const s = chat.s, r = ROOMS.find((x) => x.id === s.room), n = Math.round((s.co - s.ci) / DAY);
  const m = await bot(`Here is your booking request:<div class="chat-summary">
    ${photo(r.photos[0], r.name, { colors: r.colors, noLabel: true, alt: "" })}
    <dl><div><dt>Room</dt><dd>${esc(r.name)}</dd></div><div><dt>Check-in</dt><dd>${fmtDate(s.ci)}</dd></div><div><dt>Check-out</dt><dd>${fmtDate(s.co)}</dd></div><div><dt>Guests</dt><dd>${s.guests}</dd></div>${s.note ? `<div><dt>Note</dt><dd>${esc(s.note)}</dd></div>` : ""}</dl>
    <div class="chat-est"><span>${n} night${n > 1 ? "s" : ""} × ${lkr(r.price)}</span><b>${lkr(n * r.price)}</b></div>
    <small>Estimate only. The owner checks availability and confirms the booking and price.</small></div>`, 800);
  m.classList.add("wide");
  quick([
    { label: "Send on WhatsApp", html: `${WA_SVG}<span>Send on WhatsApp</span>`, cls: "qr--wa", echo: false, do: sendChat },
    { label: "Change dates", do: () => { chat.s.ci = chat.s.co = null; askDates(); } },
    { label: "Change room", do: askRoom },
    { label: "Change guests", do: askGuests },
    callChip()
  ]);
}
async function sendChat() {
  window.open(waLink(bookingMessage(chat.s)), "_blank", "noopener");
  me("Send on WhatsApp");
  await bot("WhatsApp is open with your request written out. Just press send there. The owner will reply with availability and the final price.");
  quick([{ label: "Start a new booking", do: () => { chat.s = {}; askRoom(); } }, callChip()]);
}
/* Free-text questions: simple keyword answers from the site content */
function answer(text) {
  const t = text.toLowerCase(), beach = NEARBY.find((n) => n.id === "beach");
  const A = [
    [/breakfast|food|eat|meal/, FAQ[2][1]],
    [/pay|card|cash|transfer|deposit/, FAQ[0][1]],
    [/airport|pick ?up|taxi|transfer|driver/, FAQ[1][1]],
    [/trip|tour|whale|excursion|safari/, "Yes, the host helps plan every day trip, from whale watching to tea country."],
    [/wi-?fi|internet/, "Yes, fast Wi-Fi in every room and in the garden."],
    [/beach|sea|swim/, `The beach is ${fmtDist(beach.dist)} away, about ${walkMin(beach.dist)} minutes on foot.`],
    [/check.?in|check.?out|arriv|time/, `Check-in is from ${SITE.checkIn} and check-out is by ${SITE.checkOut}.`],
    [/park|car/, "Free parking inside our gate."],
    [/price|cost|rate|how much|cheap/, ROOMS.map((r) => `${r.name}: ${lkr(r.price)}`).join("<br>") + "<br>Prices are per room per night, breakfast included."],
    [/call|phone|speak|talk/, `You can call us on <a href="${telLink()}">${esc(SITE.phoneDisplay)}</a>.`],
    [/cancel/, RULES[1][1]()],
    [/pet|dog|cat/, RULES[3][1]()],
    [/smok/, RULES[2][1]()],
    [/hello|hi\b|hey|ayubowan/, "Hello! Happy to help."]
  ];
  const hit = A.find(([re]) => re.test(t));
  return hit ? hit[1] : null;
}
async function onChatText(text) {
  me(text);
  const t = text.toLowerCase();
  if (chat.step === "note" && !(/\?\s*$/.test(text) && answer(text))) { chat.s.note = text; $(".chat-quick").innerHTML = ""; return summary(); }
  if (chat.step === "guests" && /^\s*[1-9]\s*$/.test(t)) return pickGuests(Math.min(9, +t));
  if (chat.step === "room") { const r = ROOMS.find((x) => t.includes(x.name.split(" ")[0].toLowerCase()) || (x.id === "room-3" && t.includes("twin"))); if (r) return pickRoom(r.id, true); }
  const a = answer(text);
  if (a) await bot(a);
  else await bot(`I'm a simple booking assistant, so I may not know that one. The owner can answer on WhatsApp or by phone.`);
  if (!a) quick([{ label: "Ask on WhatsApp", html: `${WA_SVG}<span>Ask on WhatsApp</span>`, href: waLink(text), blank: true, cls: "qr--wa" }, callChip()].concat(chat.lastQuick.filter((x) => !x.href)));
  else quick(chat.lastQuick);
}
async function openChat(preset = {}) {
  const c = $(".chat");
  closeFab();
  chat.lastFocus = document.activeElement;
  c.hidden = false;
  document.documentElement.classList.add("chat-open");
  if (window.gsap && !HS.reduced) gsap.fromTo(c, { y: 30, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "expo.out", transformOrigin: "100% 100%" });
  $("#chatText").focus({ preventScroll: true });
  if (!chat.started) {
    chat.started = true;
    await bot(`Ayubowan! I'm the booking assistant at ${esc(SITE.name)}. I'll put your booking request together in under a minute.`, 500);
    if (preset.room) { chat.s.room = preset.room; const r = ROOMS.find((x) => x.id === preset.room); await bot(`Let's book the ${esc(r.name)}.`, 400); askDates(); }
    else askRoom();
  } else if (preset.room && (chat.step === "room" || chat.step === "dates")) pickRoom(preset.room);
}
function closeChat() {
  const c = $(".chat"); if (c.hidden) return;
  const done = () => { c.hidden = true; document.documentElement.classList.remove("chat-open"); chat.lastFocus && chat.lastFocus.focus && chat.lastFocus.focus({ preventScroll: true }); };
  if (window.gsap && !HS.reduced) gsap.to(c, { y: 30, scale: 0.94, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: () => { gsap.set(c, { clearProps: "all" }); done(); } });
  else done();
}
HS.openChat = openChat;
function initChat() {
  $(".chat-close").addEventListener("click", closeChat);
  $(".chat-input").addEventListener("submit", (e) => {
    e.preventDefault();
    const i = $("#chatText"), v = i.value.trim(); if (!v) return;
    i.value = ""; onChatText(v);
  });
}

/* Floating contact speed-dial: book in chat, WhatsApp, normal call */
function closeFab() { const f = $(".fab"); f.classList.remove("is-open"); $(".fab-main", f).setAttribute("aria-expanded", "false"); }
function initFab() {
  const f = $(".fab"), main = $(".fab-main", f);
  main.addEventListener("click", () => { const open = !f.classList.contains("is-open"); f.classList.toggle("is-open", open); main.setAttribute("aria-expanded", open); });
  document.addEventListener("click", (e) => { if (!f.contains(e.target)) closeFab(); });
}

/* Footer: the big name always fits on one line */
function fitFooterName() {
  const el = $(".foot-name"); if (!el) return;
  el.style.fontSize = "";
  const avail = el.clientWidth, need = el.scrollWidth;
  if (need > avail) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * (avail / need) * 0.97 + "px";
}

/* Buttons: the label's letters hop one after another as the top corners round into an arch.
   Letters are aria-hidden; screen readers get the label once from a hidden copy. */
function initButtons() {
  $$(".btn > span:last-child").forEach((s) => {
    const t = s.textContent; if (!t.trim() || s.dataset.hop) return;
    s.dataset.hop = "1";
    s.innerHTML = `<span class="sr-only">${esc(t)}</span><span class="hop" aria-hidden="true">${[...t].map((c, i) => `<i style="--i:${i}">${c === " " ? "&nbsp;" : esc(c)}</i>`).join("")}</span>`;
  });
}

/* ---------- 11. Boot ---------- */
injectChrome();
renderAll();
bindSite();
updateLocalTime(); setInterval(updateLocalTime, 30000);
applySky(); setInterval(applySky, 60000);
initHeader(); initTheme(); initMenu(); initAccordions(); initCopy(); initCompare(); initFilters(); initRowButtons();
initHeroFacts(); initDelegation(); initLightboxGestures(); initNearby(); initDeck();
initKeys(); initChat(); initFab(); initButtons();
fitFooterName(); document.fonts && document.fonts.ready.then(fitFooterName); window.addEventListener("resize", fitFooterName);
