# Homestay website, "Through the window"

A static, four-page website (Home, Rooms, Gallery, Contact, plus 404). No build step: plain HTML, CSS and JavaScript, with GSAP 3.13 and Lenis saved in `js/vendor/` and the fonts in `fonts/`. Everything is in the folder, so it works offline: just double-click `index.html`.

## Before going live

1. **Edit `js/site.js`, section 1 (`SITE`).** Name, town, street, WhatsApp number (digits only, with 94), phone, email, check-in/out times, map query, geo, social links and `siteUrl`. Every page reads from it.
2. **Replace everything marked `SAMPLE`** in `js/site.js`. That covers room details (bed, size, max guests), distances, house rules and FAQ answers.
3. **Update the static fallbacks** in each HTML `<head>` (title, description, canonical, og:image) and in `sitemap.xml` / `robots.txt` (replace `www.example.lk`).
4. **Replace the photos** in `images/` with your own, keeping the same file names (see below).

## Demo photos

The photos in `images/` are free demo photos from Unsplash (Unsplash License, free for commercial use, no attribution required). Guests expect to see the real house and rooms, so replace each one with your own photo of the same name before launch. `DEMO_PHOTOS` in `js/site.js` lists where each came from; setting `demoPhotos: true` in `SITE` loads them from Unsplash instead of `images/`.

## Photos (`images/`)

| File | Used for |
|---|---|
| home-hero-1.jpg | Hero (inside the letters), contact map marker |
| home-about-1.jpg | About arch photo |
| home-facilities-1.jpg | Breakfast band (frangipani bloom) |
| home-reviews-1.jpg | Reviews background |
| home-howtobook-1.jpg | Veranda photo (How to book) |
| home-cta-1.jpg | Closing call to action (brush reveal) |
| rooms-1-1 … rooms-1-4.jpg | Deluxe Double Room |
| rooms-2-1 … rooms-2-4.jpg | Family Room |
| rooms-3-1 … rooms-3-3.jpg | Garden Twin Room |
| nearby-beach-1, nearby-town-1, nearby-temple-1, nearby-busstop-1.jpg | Nearby postcards |
| gallery-house-1, gallery-garden-1, gallery-sunset-1, gallery-lane-1.jpg | Gallery extras |
| og-image.jpg (1200×630) | Social sharing preview |

Optional: export `name-640.webp`, `name-1280.webp`, `name-1920.webp` for each photo and set `responsiveImages: true` in `SITE` to switch on `srcset`.

## Files

- `css/main.css`: design tokens (light and dark), all layout, numbered by section.
- `js/head.js`: tiny blocking script; sets theme and motion classes before first paint.
- `js/site.js`: settings, content arrays, renderers, booking form, lightbox, menu, accordions. Works without GSAP.
- `js/motion.js`: every animation, one function per page section. Comment out a line in `boot()` at the bottom to switch one off.
- `js/webgl.js`: a soft water ripple on hover over the About photo (desktop only). Online it uses WebGL; opened by double-click it uses an SVG water filter, so it works either way.
- `svg/`: logo, favicon, frangipani, arch pattern, bloom and tide masks.

## Open it

Double-click `index.html`. No server, Python or internet connection needed. (WhatsApp, phone links and Google Maps open their own apps or sites as usual.)

## Deploy

Netlify: drag the folder into the Netlify dashboard, or connect the repo. `netlify.toml` sets caching and the 404 page. Vercel and Cloudflare Pages work too (publish the folder as-is).

## Notes on the build

- Page transitions use a custom arch aperture (no Barba.js), so each page stays a normal multi-page document. The room photo travels from Home to Rooms as a shared element.
- Line drawing uses `pathLength` + dash offset instead of DrawSVGPlugin, and the menu icon morphs with GSAP attribute tweens instead of MorphSVGPlugin, so fewer plugins load.
- The Rooms page is a key rack: one key per room hangs on a board that stays pinned while you scroll the rooms. The key of the room you are reading is taken off its hook (only the empty hook stays) and goes back when you move to another room. Each room opens like a door: as you scroll, a brass key slides into the keyhole and turns, then the keyhole widens until the room photo fills the frame.
- Buttons: on hover the button lifts on a soft coloured glow and the letters hop one after another. Links get a small rolling wave underline.
- Photo reveals differ by section, kept quiet on purpose: about photo rises softly (and ripples gently like water on hover); the three room cards are dealt out from one stack; breakfast photo comes into focus; "A look around" photos float in with a small tilt and lean with your scroll speed as the strip slides sideways; the How to book photo is a slow camera pan; the Gallery hero tiles appear from the centre outwards; the booking drawer slides between rooms. Each lives in its section's function in `js/motion.js`.
- Gallery ("light table"): every photo is a print tossed onto a table. "All" scatters them (drag them around on desktop, "Shuffle the prints" re-tosses). A category lays its prints out in neat rows and sweeps the rest into a pile; clicking the pile spreads everything out again. Layout is `layoutTable()` in `js/site.js`.
- The booking assistant (chat) is rule-based and runs entirely in the browser, with no server or AI service. It asks for room, dates, guests and a note, answers common questions from the FAQ and rules, then opens WhatsApp with the request written out. Its answers live in `answer()` in `js/site.js`.
- Phone calls: set `phone` (digits, with 94) and `phoneDisplay` in `SITE`. The header, floating button, chat, contact page and every room use it.
- Reduced motion: smooth scroll, pinning, WebGL, marquees and transitions are off and all content shows straight away.
