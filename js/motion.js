/* =====================================================================
   motion.js: every GSAP / Lenis animation, grouped by page and section.
   Each block is a named function called from boot() at the bottom.
   To switch one off, comment out its line in boot().
   Motion tokens: durations fast .4 / base .8 / slow 1.2 / hero 1.8,
   expo.out for entrances, power3.inOut for transitions, none for scrub.
   ===================================================================== */
(function () {
  const H = window.HS, root = document.documentElement, g = window.gsap;
  const $ = H.$, $$ = H.$$;

  /* Reduced motion or GSAP missing: show the complete, still website */
  if (!g || H.reduced) {
    root.classList.remove("motion", "is-preloading", "is-entering");
    root.classList.add("no-motion");
    sessionStorage.setItem("hs-visited", "1");
    sessionStorage.removeItem("hs-transition"); sessionStorage.removeItem("hs-shared");
    if (window.__hsHash) { history.replaceState(null, "", window.__hsHash); const t = document.querySelector(window.__hsHash); t && t.scrollIntoView(); }
    H.motionReady = true;
    return;
  }

  const ST = window.ScrollTrigger, Split = window.SplitText, Flip = window.Flip, Drag = window.Draggable;
  g.registerPlugin(...[ST, Split, Flip, Drag].filter(Boolean));
  const T = { fast: 0.35, base: 0.6, slow: 0.85, hero: 1.8 };
  const IN = "expo.out", TR = "power3.inOut";
  const fine = H.fine;
  const isDesktop = () => fine && window.innerWidth > 860;
  const headerOffset = () => (parseInt(getComputedStyle(root).getPropertyValue("--header-h")) || 72) + 16;
  // page position of an element ignoring sticky offsets (sum of earlier siblings)
  // page position of an element, minus the sticky key rack on the Rooms page
  const naturalTop = (el) => el.getBoundingClientRect().top + window.scrollY - (($(".kr-board") || {}).offsetHeight || 0);
  const once = (trigger, fn, start = "top 90%") => ST.create({ trigger, start, once: true, onEnter: fn });

  /* Make SVG strokes drawable without a plugin: pathLength=1 + dash offset */
  const drawable = (els) => els.forEach((p) => { p.setAttribute("pathLength", 1); p.style.strokeDasharray = "1 2"; p.style.strokeDashoffset = 1; });
  const undraw = (els) => els.forEach((p) => { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; p.removeAttribute("pathLength"); });

  let revealDone;
  const revealed = new Promise((r) => (revealDone = r));
  const fontsReady = Promise.race([
    Promise.all([document.fonts.load('800 100px "Funnel Display"'), document.fonts.ready]).catch(() => {}),
    new Promise((r) => setTimeout(r, 2500))
  ]);

  /* ===== Global: smooth scrolling (Lenis synced to the GSAP ticker) ===== */
  function initLenis() {
    if (!window.Lenis) return;
    const lenis = new window.Lenis({ lerp: 0.1, anchors: { offset: -headerOffset() } });
    H.lenis = lenis;
    lenis.on("scroll", ST.update);
    g.ticker.add((t) => lenis.raf(t * 1000));
    g.ticker.lagSmoothing(0);
  }
  H.refresh = () => ST.refresh();

  /* ===== Global: arch aperture used by the preloader and page transitions ===== */
  const ap = { el: $(".aperture") };
  ap.svg = $("svg", ap.el); ap.hole = $(".hole", ap.el); ap.title = $(".aperture-title", ap.el);
  const coverScale = () => (1.6 * Math.hypot(window.innerWidth, window.innerHeight)) / 100;
  function sizeAperture(svg = ap.svg) {
    const W = window.innerWidth, Hh = window.innerHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
    $$(".ap-rect", svg).forEach((r) => { r.setAttribute("width", W); r.setAttribute("height", Hh); });
  }
  const setHole = (hole, s) => hole.setAttribute("transform", `translate(${s.cx} ${s.cy}) scale(${s.sx} ${s.sy})`);
  const centre = (s) => ({ cx: window.innerWidth / 2, cy: window.innerHeight / 2, sx: s, sy: s });
  const rectHole = (r) => ({ cx: r.left + r.width / 2, cy: r.top + r.height / 2, sx: r.width / 100, sy: r.height / 130 });

  /* ===== Global: preloader (first visit in this tab only) ===== */
  function preloader() {
    const pl = document.createElement("div");
    pl.className = "preloader is-on";
    pl.setAttribute("aria-hidden", "true");
    pl.innerHTML = `<svg class="ap"><defs><mask id="plMask" maskUnits="userSpaceOnUse"><rect class="ap-rect" fill="#fff"/><path class="hole" fill="#000" d="M-50 65V-15a50 50 0 0 1 100 0v80z"/></mask></defs><rect class="panel ap-rect" mask="url(#plMask)"/></svg>
      <svg class="logo-draw" viewBox="0 0 40 48"><path d="M4 46V20a16 16 0 0 1 32 0v26z"/><path d="M20 39c-7-5-7-14 2-21 4 7 4 15-2 21z"/><path d="M20 39c0-7 1-13 2-20"/><circle class="sun" cx="29.5" cy="14" r="3.4"/></svg>
      <div class="count">0</div><div class="pl-name">${H.esc(H.SITE.name)}</div>`;
    document.body.appendChild(pl);
    root.classList.remove("is-preloading");
    const svg = $("svg.ap", pl), hole = $(".hole", pl), logo = $(".logo-draw", pl), count = $(".count", pl);
    sizeAperture(svg);
    const st = { cx: 0, cy: 0, sx: 0, sy: 0 };
    setHole(hole, st);
    const strokes = $$("path", logo);
    drawable(strokes);
    const c = { v: 0 };
    const tl = g.timeline({ onComplete: () => { pl.remove(); sessionStorage.setItem("hs-visited", "1"); revealDone(); } });
    tl.to(strokes, { strokeDashoffset: 0, duration: T.slow, stagger: 0.2, ease: "power2.inOut" }, 0.1)
      .from($(".sun", logo), { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(3)" }, 0.9)
      .from($(".pl-name", pl), { y: 20, opacity: 0, duration: T.base, ease: IN }, 0.2)
      .to(c, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => (count.textContent = Math.round(c.v)) }, 0)
      .add(() => {
        // the arch in the logo becomes the aperture
        const r = logo.getBoundingClientRect();
        const arch = { left: r.left + r.width * 0.1, top: r.top + r.height * (4 / 48), width: r.width * 0.8, height: r.height * (42 / 48) };
        Object.assign(st, rectHole(arch));
        setHole(hole, st);
        g.set([logo, count, $(".pl-name", pl)], { opacity: 0 });
      })
      .to(st, { ...centre(coverScale()), duration: T.slow, ease: TR, onUpdate: () => setHole(hole, st) })
      .from(".page-wrap", { scale: 1.06, duration: T.slow, ease: TR, transformOrigin: "50% 30vh", clearProps: "transform" }, "<");
  }

  /* ===== Global: page transitions (arch aperture closes, title, opens) ===== */
  const titleFor = (path) => {
    const f = path.split("/").pop() || "index.html";
    const p = H.PAGES.find((x) => x.href === f);
    return p ? p.title : "";
  };
  function leave(url, link) {
    const W = window.innerWidth;
    sizeAperture();
    ap.el.classList.add("is-on");
    ap.title.textContent = titleFor(url.pathname);
    const st = centre(coverScale());
    setHole(ap.hole, st);
    const sharedPh = link.dataset.shared && W > 860 ? $(".ph", link.closest("[data-room]")) : null;
    let gone = false;
    const go = () => { if (!gone) { gone = true; location.href = url.href; } };
    setTimeout(go, 1600); // never get stuck if animation frames are paused (background tab)
    const tl = g.timeline({ onComplete: go });
    tl.to(".page-wrap", { scale: 0.94, transformOrigin: `50% ${window.scrollY + window.innerHeight / 2}px`, duration: 0.6, ease: TR }, 0)
      .to(".page-dim", { opacity: 0.5, duration: 0.6 }, 0);
    if (sharedPh) {
      // the panel closes around the room photo, which then travels to the Rooms page
      const r = sharedPh.getBoundingClientRect();
      const room = H.ROOMS.find((x) => x.id === link.dataset.shared);
      sessionStorage.setItem("hs-shared", JSON.stringify({ room: room.id, rect: { left: r.left, top: r.top, width: r.width, height: r.height } }));
      tl.to(st, { ...rectHole(r), duration: 0.7, ease: TR, onUpdate: () => setHole(ap.hole, st) }, 0);
      sessionStorage.setItem("hs-transition", "");
    } else {
      tl.to(st, { ...centre(0), duration: 0.6, ease: TR, onUpdate: () => setHole(ap.hole, st) }, 0.05)
        .to(ap.title, { opacity: 1, y: 0, duration: 0.3 }, "-=.05");
      sessionStorage.setItem("hs-transition", ap.title.textContent || " ");
    }
    // the underline slides to the clicked link
    const navLink = link.closest(".nav a");
    if (navLink) H.hooks.navTo && H.hooks.navTo(navLink);
  }
  function enter() {
    const title = sessionStorage.getItem("hs-transition");
    const sharedRaw = sessionStorage.getItem("hs-shared");
    sessionStorage.removeItem("hs-transition"); sessionStorage.removeItem("hs-shared");
    sizeAperture();
    ap.el.classList.add("is-on");
    const st = centre(0);
    setHole(ap.hole, st);
    root.classList.remove("is-entering");
    const finish = () => { ap.el.classList.remove("is-on"); g.set(ap.title, { opacity: 0 }); revealDone(); };
    const shared = sharedRaw && JSON.parse(sharedRaw);
    const target = shared && document.getElementById(shared.room);
    if (shared && target) {
      H.sharedArrival = true;
      // shared element: the clicked room photo flies into the room card's photo column
      const room = H.ROOMS.find((x) => x.id === shared.room);
      const r0 = shared.rect;
      Object.assign(st, rectHole(r0)); setHole(ap.hole, st);
      const clone = document.createElement("div");
      clone.innerHTML = H.photo(room.photos[0], room.name, { colors: room.colors, noLabel: true, alt: "", eager: true });
      const ph = clone.firstElementChild;
      Object.assign(ph.style, { position: "fixed", zIndex: 205, left: r0.left + "px", top: r0.top + "px", width: r0.width + "px", height: r0.height + "px", borderRadius: "50% 50% 14px 14px / 34% 34% 14px 14px", transition: "border-radius .9s cubic-bezier(.16,1,.3,1)" });
      document.body.appendChild(ph);
      const y = naturalTop(target) - headerOffset() + 2;
      window.scrollTo(0, y); H.lenis && H.lenis.scrollTo(y, { immediate: true, force: true });
      history.replaceState(null, "", "#" + shared.room);
      requestAnimationFrame(() => {
        ST.refresh();
        // land in the room's (already opened) door frame
        H.setRoom && H.setRoom(shared.room, true);
        const view = $(`[data-shared-target="${shared.room}"]`);
        view.classList.add("is-open");
        const tr = view.getBoundingClientRect();
        ph.style.borderRadius = "28px";
        g.timeline({ onComplete: () => { ph.remove(); finish(); } })
          .to(ph, { left: tr.left, top: tr.top, width: tr.width, height: tr.height, duration: 1, ease: TR })
          .to(st, { ...centre(coverScale()), duration: 1, ease: TR, onUpdate: () => setHole(ap.hole, st) }, 0.35)
          .to(ph, { opacity: 0, duration: 0.3 }, "-=.2");
      });
      return;
    }
    ap.title.textContent = title && title.trim() ? title : "";
    g.set(ap.title, { opacity: ap.title.textContent ? 1 : 0 });
    g.timeline({ onComplete: finish, delay: 0.15 })
      .to(ap.title, { opacity: 0, y: -20, duration: 0.35, ease: "power2.in" }, 0.25)
      .to(st, { ...centre(coverScale()), duration: 0.9, ease: TR, onUpdate: () => setHole(ap.hole, st) }, 0.4)
      .from(".page-wrap", { scale: 1.04, duration: 1, ease: TR, transformOrigin: "50% 30vh", clearProps: "transform" }, 0.4);
  }
  function initTransitions() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-no-transition")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
      const samePage = url.pathname.replace(/index\.html$/, "") === location.pathname.replace(/index\.html$/, "");
      if (samePage) {
        if (url.hash && document.querySelector(url.hash)) { e.preventDefault(); H.closeMenu && H.closeMenu(); H.lenis ? H.lenis.scrollTo(url.hash, { offset: -headerOffset() }) : document.querySelector(url.hash).scrollIntoView(); }
        else if (!url.hash) { e.preventDefault(); H.closeMenu && H.closeMenu(); H.lenis ? H.lenis.scrollTo(0) : window.scrollTo(0, 0); }
        return;
      }
      e.preventDefault();
      leave(url, a);
    });
    // coming back with the back button (bfcache): reset everything
    window.addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      ap.el.classList.remove("is-on");
      g.set([".page-wrap", ".page-dim", ap.title], { clearProps: "all" });
    });
  }

  /* ===== Global: header underline, magnetic buttons, cursor, FAB, footer ===== */
  function initNavUnderline() {
    const nav = $(".nav"), u = $(".nav-underline", nav); if (!nav) return;
    const active = $("a[aria-current]", nav);
    const place = (a, anim) => {
      if (!a) { g.set(u, { width: 0 }); return; }
      const v = { left: a.offsetLeft + 12, width: a.offsetWidth - 24 };
      anim ? g.to(u, { ...v, duration: 0.6, ease: IN }) : g.set(u, v);
    };
    fontsReady.then(() => place(active, false));
    $$("a", nav).forEach((a) => a.addEventListener("mouseenter", () => place(a, true)));
    nav.addEventListener("mouseleave", () => place(active, true));
    H.hooks.navTo = (a) => place(a, true);
  }

  function initMagnetic() {
    if (!fine) return;
    $$(".btn").forEach((b) => {
      const qx = g.quickTo(b, "x", { duration: 0.4, ease: "power3.out" }), qy = g.quickTo(b, "y", { duration: 0.4, ease: "power3.out" });
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        qx(g.utils.clamp(-8, 8, (e.clientX - r.left - r.width / 2) * 0.2));
        qy(g.utils.clamp(-8, 8, (e.clientY - r.top - r.height / 2) * 0.3));
      });
      b.addEventListener("pointerleave", () => g.to(b, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" }));
    });
  }

  function initCursor() {
    if (!fine) return;
    const c = $(".cursor"), label = $("span", c);
    g.set(c, { opacity: 0 });
    const qx = g.quickTo(c, "x", { duration: 0.35, ease: "power3.out" }), qy = g.quickTo(c, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;
    window.addEventListener("pointermove", (e) => {
      if (!shown) { g.set(c, { x: e.clientX, y: e.clientY }); g.to(c, { opacity: 1, duration: 0.3 }); shown = true; }
      qx(e.clientX); qy(e.clientY);
    });
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor]");
      c.classList.toggle("is-label", !!t);
      label.textContent = t ? t.dataset.cursor : "";
    });
    document.addEventListener("mouseleave", () => { g.to(c, { opacity: 0, duration: 0.2 }); shown = false; });
  }

  function initFab() {
    const fab = $(".fab");
    let visible = false;
    const show = (v) => { if (v === visible) return; visible = v; g.to(fab, { scale: v ? 1 : 0, duration: v ? 0.8 : 0.3, ease: v ? "elastic.out(1, 0.5)" : "power2.in" }); };
    const hero = $(".hero");
    ST.create({ start: () => (hero ? hero.offsetHeight - window.innerHeight * 0.5 : 200), end: "max", onToggle: (s) => show(s.isActive) });
    setInterval(() => { if (visible && !fab.classList.contains("is-open")) g.fromTo($(".fab-main", fab), { scale: 1 }, { keyframes: { scale: [1, 1.16, 0.96, 1] }, duration: 0.9, ease: "power1.inOut" }); }, 20000);
  }

  function initFooter() {
    const chars = $$(".foot-name .ch"); if (!chars.length) return;
    g.set(chars, { yPercent: 105 });
    once(".foot-name", () => g.to(chars, { yPercent: 0, duration: T.slow, stagger: 0.035, ease: IN }), "top 98%");
  }

  /* ===== Global: heading line reveals, generic fades, counters ===== */
  function initHeadings() {
    $$("[data-split]").forEach((el) => {
      g.set(el, { visibility: "visible" });
      if (!Split) return;
      const s = Split.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
      g.set(s.lines, { yPercent: 110 });
      once(el, () => g.to(s.lines, { yPercent: 0, duration: T.slow, stagger: 0.08, ease: IN }), "top 92%");
    });
  }
  function initReveals() {
    $$("[data-reveal]").forEach((el) => {
      const kids = el.dataset.reveal === "stagger" ? Array.from(el.children) : [el];
      g.set(el, { opacity: 1 });
      g.from(kids, { y: 30, opacity: 0, duration: T.base, stagger: 0.12, ease: IN, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
    });
  }
  function initCounters() {
    const f = { lkr: (n) => H.lkr(n), km: (n) => n.toFixed(1).replace(/\.0$/, "") + " km", m: (n) => Math.round(n) + " m" };
    $$("[data-count]").forEach((el) => {
      const v = +el.dataset.count, fmt = f[el.dataset.format] || ((n) => Math.round(n));
      const o = { v: 0 };
      el.textContent = fmt(0);
      once(el, () => g.to(o, { v, duration: 1, ease: "power2.out", onUpdate: () => (el.textContent = fmt(o.v)) }), "top 96%");
    });
  }


  /* ===== Home: hero, zoom through the name ===== */
  function initHero() {
    const hero = $(".hero"); if (!hero) return;
    const sticky = $(".hero-sticky", hero), media = $(".hero-media", hero), svg = $(".hero-mask", hero);
    const NS = "http://www.w3.org/2000/svg";
    let built = null, tl = null, introDone = false;

    // find a point deep inside a letter's stroke (so the zoom fills the screen with photo)
    function stemPoint(ch, fs, baseline) {
      const pad = 6, w = Math.ceil(ch.ex.width) + pad * 2, h = Math.ceil(ch.ex.height) + pad * 2;
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const ctx = cv.getContext("2d", { willReadFrequently: true });
      ctx.font = `800 ${fs}px "Funnel Display", sans-serif`; ctx.textBaseline = "alphabetic";
      ctx.fillText(ch.c, ch.x - ch.ex.x + pad, baseline - ch.ex.y + pad);
      const d = ctx.getImageData(0, 0, w, h).data;
      const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 128;
      const step = Math.max(1, Math.round(fs / 70));
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]];
      let best = { r: 0, x: w / 2, y: h / 2 };
      for (let y = step; y < h; y += step) for (let x = step; x < w; x += step) {
        if (!on(x, y)) continue;
        let r = Infinity;
        for (const [dx, dy] of dirs) { let k = 1; while (k < r && on(Math.round(x + dx * k), Math.round(y + dy * k))) k++; r = Math.min(r, k); }
        if (r > best.r) best = { r, x, y };
      }
      return { r: best.r, x: ch.ex.x - pad + best.x, y: ch.ex.y - pad + best.y };
    }

    function build() {
      const W = sticky.clientWidth, Hh = sticky.clientHeight, name = H.SITE.name;
      svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
      svg.innerHTML = "";
      const tmp = document.createElementNS(NS, "text");
      tmp.setAttribute("font-family", '"Funnel Display", sans-serif'); tmp.setAttribute("font-weight", 800); tmp.setAttribute("font-size", 100);
      tmp.textContent = name; svg.appendChild(tmp);
      let fs = (100 * W * (W < 700 ? 0.94 : 0.9)) / tmp.getComputedTextLength();
      fs = Math.min(fs, Hh * 0.42);
      tmp.setAttribute("font-size", fs);
      const len = tmp.getComputedTextLength(), x0 = (W - len) / 2, base = Hh * 0.52 + fs * 0.34;
      tmp.setAttribute("x", x0); tmp.setAttribute("y", base);
      const chars = [];
      for (let i = 0; i < name.length; i++) {
        if (name[i] === " ") continue;
        chars.push({ c: name[i], x: tmp.getStartPositionOfChar(i).x, ex: tmp.getExtentOfChar(i) });
      }
      tmp.remove();
      // pick the letter with the thickest stroke near the middle
      let pick = null;
      chars.forEach((ch) => {
        const p = stemPoint(ch, fs, base);
        const score = p.r - Math.abs(p.x - W / 2) * 0.01;
        if (!pick || score > pick.score) pick = { ...p, score };
      });
      const s = Math.min(260, (Math.hypot(W, Hh) / 2 / Math.max(1, pick.r)) * 1.15);
      const top = base - fs * 1.02, lineH = fs * 1.3;
      svg.innerHTML = `<defs>
          <clipPath id="heroClip" clipPathUnits="userSpaceOnUse"><rect x="-10" y="${top}" width="${W + 20}" height="${lineH}"/></clipPath>
          <mask id="heroMask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${Hh}">
            <rect width="${W}" height="${Hh}" fill="#fff"/>
            <g class="zoom"><g clip-path="url(#heroClip)">${chars.map((ch) => `<g class="ch"><text x="${ch.x}" y="${base}" font-family='"Funnel Display", sans-serif' font-weight="800" font-size="${fs}" fill="#000">${H.esc(ch.c)}</text></g>`).join("")}</g></g>
          </mask></defs>
        <rect class="veil" width="${W}" height="${Hh}" mask="url(#heroMask)"/>
        <text class="hero-intro" x="${W / 2}" y="${top + fs * 0.12}" text-anchor="middle" style="fill:var(--cobalt);font:600 ${Math.max(14, Math.min(18, W / 60))}px var(--f-body)">Homestay in ${H.esc(H.SITE.town)}, Sri Lanka · scroll to step inside</text>`;
      built = { zoom: $(".zoom", svg), chars: $$(".ch", svg), fs, s, px: pick.x, py: pick.y, dx: W / 2 - pick.x, dy: Hh / 2 - pick.y };
      g.set(built.chars, { y: introDone ? 0 : fs * 1.2 });
    }

    function scroll() {
      if (tl) { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); }
      const copy = [".hero-copy .eyebrow", ".hero-copy h1", ".hero-copy .lead", ".hero-copy .btn-row", ".hero-copy .hero-time"].map((s) => $(s, hero));
      const marker = $$(".marker path", hero);
      drawable(marker);
      tl = g.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.to(built.zoom, { scale: built.s, x: built.dx, y: built.dy, svgOrigin: `${built.px} ${built.py}`, duration: 5.5, ease: "power3.in" }, 0)
        .to(".hero-intro", { opacity: 0, duration: 0.6 }, 0)
        .to(".scroll-cue", { opacity: 0, duration: 0.4 }, 0)
        .fromTo(media, { scale: 1.12 }, { scale: 1, duration: 5.5 }, 0)
        .to(svg, { opacity: 0, duration: 0.5 }, 5)
        .fromTo(copy, { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.25, duration: 1.2, ease: IN }, 5.3)
        .to(marker, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, 6.4)
        .fromTo(".gc-1", { x: 140, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: IN }, 5.8)
        .fromTo(".gc-2", { x: 180, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: IN }, 6.1)
        .to({}, { duration: 1.5 });
    }

    function intro() {
      introDone = true;
      g.fromTo(built.chars, { y: built.fs * 1.2 }, { y: 0, duration: 1.4, stagger: 0.035, ease: IN });
      g.fromTo($$(".hero-media > *", hero), { scale: 1.1 }, { scale: 1, duration: T.hero, ease: IN });
      g.from(".hero-intro", { opacity: 0, y: 14, duration: T.base, delay: 0.5, ease: IN });
      g.from(".scroll-cue", { opacity: 0, duration: T.base, delay: 1 });
    }
    H.hooks.replayHero = () => built && g.fromTo(built.chars, { y: built.fs * 1.2 }, { y: 0, duration: 1.2, stagger: 0.035, ease: IN });

    fontsReady.then(() => {
      build(); scroll(); ST.refresh();
      revealed.then(intro);
    });

    // after the pin releases the photo moves slower than the page and darkens
    g.to(media, { yPercent: 16, ease: "none", scrollTrigger: { trigger: hero, start: "bottom bottom", end: "bottom top", scrub: true } });
    g.to(".hero-shade", { opacity: 0.55, ease: "none", scrollTrigger: { trigger: hero, start: "bottom bottom", end: "bottom top", scrub: true } });

    // the photo inside the letters drifts with the pointer
    if (fine) {
      const qx = g.quickTo($(".hero-media .ph", hero) || media, "x", { duration: 1, ease: "power3.out" });
      const qy = g.quickTo($(".hero-media .ph", hero) || media, "y", { duration: 1, ease: "power3.out" });
      const gx = g.quickTo($(".hero-media .garden", hero), "x", { duration: 1, ease: "power3.out" });
      const gy = g.quickTo($(".hero-media .garden", hero), "y", { duration: 1, ease: "power3.out" });
      hero.addEventListener("pointermove", (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 24, ny = (e.clientY / window.innerHeight - 0.5) * 24;
        qx(nx); qy(ny); gx(nx); gy(ny);
      });
    }

    let w = window.innerWidth, to;
    window.addEventListener("resize", () => {
      clearTimeout(to);
      to = setTimeout(() => { if (Math.abs(window.innerWidth - w) < 2) return; w = window.innerWidth; build(); scroll(); ST.refresh(); }, 250);
    });
  }

  /* ===== Home: about, words light up as you scroll ===== */
  function initAbout() {
    const words = $(".about-text .words"); if (!words) return;
    words.innerHTML = words.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
    words.classList.add("is-split");
    g.to($$(".w", words), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: words, start: "top 92%", end: "bottom 82%", scrub: 0.3 } });
    const ph = $(".about-photo .ph");
    if (ph) {
      g.set(ph, { autoAlpha: 0, y: 50 });
      once(ph, () => g.to(ph, { autoAlpha: 1, y: 0, duration: 0.8, ease: IN }), "top 92%");
      const img = $("img", ph);
      if (img) g.fromTo(img, { yPercent: -7, scale: 1.18 }, { yPercent: 7, scale: 1.18, ease: "none", scrollTrigger: { trigger: ph, start: "top bottom", end: "bottom top", scrub: true } });
    }
  }

  /* ===== Home: rooms preview, the three cards are dealt out from one stack ===== */
  function initRoomsPreview() {
    const tiles = $$(".room-tile"); if (!tiles.length) return;
    const frames = tiles.map((t) => $(".arch-frame", t)), text = tiles.map((t) => Array.from(t.children).slice(1));
    const mm = g.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const mid = frames[1] || frames[0];
      const dx = () => frames.map((f) => mid.getBoundingClientRect().left - f.getBoundingClientRect().left);
      const d = dx();
      g.set(frames, { x: (i) => d[i], rotation: (i) => [-7, 0, 7][i] || 0, y: 40, autoAlpha: 0, zIndex: (i) => (i === 1 ? 3 : 1) });
      g.set(text.flat(), { autoAlpha: 0, y: 20 });
      once(tiles[0].parentNode, () => g.timeline()
        .to(frames, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" })
        .to(frames, { x: 0, rotation: 0, duration: 0.85, ease: "expo.out", stagger: 0.03, clearProps: "transform,zIndex" }, 0.2)
        .to(text.flat(), { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.02, ease: IN }, 0.4), "top 88%");
    });
    mm.add("(max-width: 860px)", () => {
      tiles.forEach((t) => { g.set(t, { autoAlpha: 0, y: 40 }); once(t, () => g.to(t, { autoAlpha: 1, y: 0, duration: 0.7, ease: IN, clearProps: "transform" }), "top 92%"); });
    });
  }

  /* ===== Home: breakfast band, frangipani bloom, petals, icons, badge ===== */
  function initBreakfast() {
    const sec = $(".breakfast"); if (!sec) return;
    const ph = $(".bf-photo .ph", sec);
    if (ph) {
      const img = $("img", ph);
      g.set(img || ph, { filter: "blur(16px)", scale: 1.06 });
      once(ph, () => g.to(img || ph, { filter: "blur(0px)", scale: 1, duration: 0.9, ease: "power2.out", clearProps: "filter" }), "top 88%");
    }
    // facility icons draw their lines one by one
    const icons = $$(".fac svg", sec);
    const strokes = icons.flatMap((s) => $$("path, circle, rect, ellipse", s));
    drawable(strokes);
    once($(".fac-grid", sec), () => g.to(strokes, { strokeDashoffset: 0, duration: 0.9, stagger: 0.05, ease: "power2.inOut", onComplete: () => undraw(strokes) }), "top 92%");
    g.from($$(".fac", sec), { y: 24, opacity: 0, duration: T.base, stagger: 0.06, ease: IN, scrollTrigger: { trigger: $(".fac-grid", sec), start: "top 92%", once: true } });
    // the circular badge rotates with scroll
    g.to(".badge", { rotation: 360, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
    g.from(".flower-deco", { scale: 0, rotation: -90, duration: 1, stagger: 0.15, ease: "back.out(2)", scrollTrigger: { trigger: sec, start: "top 86%", once: true } });
    if (isDesktop()) petals(sec);
  }
  function petals(sec) {
    const cv = document.createElement("canvas"); cv.className = "petals"; cv.setAttribute("aria-hidden", "true");
    sec.prepend(cv);
    const ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    let W, Hh;
    const size = () => { W = sec.clientWidth; Hh = sec.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener("resize", size);
    const rnd = Math.random;
    const P = Array.from({ length: 8 }, () => ({ x: rnd() * W, y: rnd() * Hh, s: 10 + rnd() * 10, vx: 0.15 + rnd() * 0.35, vy: 0.25 + rnd() * 0.45, a: rnd() * 6, va: (rnd() - 0.5) * 0.02, ph: rnd() * 6 }));
    let run = false, t = 0;
    const petal = (p) => {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(p.s / 40, p.s / 40);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-14, -10, -16, -34, 0, -46); ctx.bezierCurveTo(14, -36, 14, -12, 0, 0);
      const gr = ctx.createLinearGradient(0, 0, 0, -46); gr.addColorStop(0, "#F2B33D"); gr.addColorStop(0.35, "#FFF6DA"); gr.addColorStop(1, "#FFFDF5");
      ctx.fillStyle = gr; ctx.globalAlpha = 0.9; ctx.fill(); ctx.restore();
    };
    const frame = () => {
      if (!run) return;
      t += 0.01; ctx.clearRect(0, 0, W, Hh);
      P.forEach((p) => {
        p.x += p.vx + Math.sin(t * 2 + p.ph) * 0.4; p.y += p.vy; p.a += p.va;
        if (p.y > Hh + 30) { p.y = -30; p.x = rnd() * W; }
        if (p.x > W + 30) p.x = -30;
        petal(p);
      });
      requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => { const was = run; run = e.isIntersecting; if (run && !was) frame(); }).observe(sec);
  }

  /* ===== Home: gallery preview, pinned sideways scroll + still-water reveal ===== */
  function initGalleryPreview() {
    const sec = $(".gp"); if (!sec) return;
    const track = $(".gp-track", sec), items = $$(".gp-item", sec);
    // each photo floats in with a small tilt, its caption follows
    const revealPhoto = (ph) => {
      if (!ph || ph.dataset.in) return;
      ph.dataset.in = 1;
      const cap = $("figcaption", ph.closest(".gp-item"));
      g.timeline()
        .fromTo(ph, { autoAlpha: 0, xPercent: 18, yPercent: 6, rotation: 4, scale: 0.9 }, { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 0.8, ease: "power3.out", clearProps: "transform" })
        .fromTo(cap || {}, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.3);
    };
    items.forEach((it) => { g.set($(".ph", it), { autoAlpha: 0 }); g.set($("figcaption", it), { autoAlpha: 0 }); });
    const mm = g.matchMedia();
    mm.add("(min-width: 861px) and (hover: hover) and (pointer: fine)", () => {
      const dist = () => track.scrollWidth - window.innerWidth;
      // photos lean with the scroll speed, like prints drifting on water, then settle
      const lean = items.map((it) => g.quickTo(it, "skewX", { duration: 0.6, ease: "power3.out" }));
      let settle;
      const onUpdate = (s) => {
        const v = g.utils.clamp(-7, 7, s.getVelocity() / -350);
        lean.forEach((f) => f(v));
        clearTimeout(settle); settle = setTimeout(() => lean.forEach((f) => f(0)), 140);
      };
      const tween = g.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, onUpdate } });
      items.forEach((it) => {
        const img = $("img", it);
        if (img) g.fromTo(img, { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: { trigger: it, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        ST.create({ trigger: it, containerAnimation: tween, start: "left 90%", once: true, onEnter: () => revealPhoto($(".ph", it)) });
      });
    });
    mm.add("(max-width: 860px), (hover: none), (pointer: coarse)", () => {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { revealPhoto($(".ph", e.target)); io.unobserve(e.target); } }), { threshold: 0.4 });
      items.forEach((it) => io.observe(it));
    });
  }

  /* ===== Home: nearby places, signpost swing, route, tuk-tuk, postcard flip ===== */
  function initNearby() {
    const grid = $(".nearby-grid"); if (!grid) return;
    const boards = $$(".board", grid), pins = $$(".pin", grid), masks = $$(".rmask", grid);
    const svg = $(".route-map", grid), tuk = $(".tuk", grid), inner = $(".postcard3d .inner", grid), tag = $(".dist-tag", grid);
    g.set(boards, { rotation: -90, transformOrigin: "14px 50%" });
    g.set(pins, { scale: 0, transformOrigin: "50% 50%" });
    g.set(inner, { rotateY: 180 });
    g.set(tuk, { opacity: 0 });
    drawable(masks);
    const fmt = (m) => (m < 1000 ? `${m} m` : `${(m / 1000).toFixed(m % 1000 ? 1 : 0)} km`);

    let driving = null;
    function drive(i) {
      const path = $("#route" + i, svg), len = path.getTotalLength(), o = { t: 0 };
      let prev = path.getPointAtLength(0);
      driving && driving.kill();
      g.set(tag, { opacity: 0 });
      g.set(tuk, { opacity: 1 });
      driving = g.to(o, {
        t: 1, duration: 1.5, ease: "power2.inOut",
        onUpdate: () => {
          const p = path.getPointAtLength(o.t * len);
          const dir = p.x < prev.x - 0.01 ? -1 : 1;
          tuk.setAttribute("transform", `translate(${p.x} ${p.y}) scale(${dir} 1)`);
          prev = p;
        },
        onComplete: () => {
          const n = H.NEARBY[i], r = svg.getBoundingClientRect(), k = r.width / 640, gr = grid.querySelector(".nearby-stage").getBoundingClientRect();
          tag.textContent = `${n.name}, ${fmt(n.dist)}`;
          g.set(tag, { left: r.left - gr.left + n.pin[0] * k, top: r.top - gr.top + n.pin[1] * k });
          g.fromTo(tag, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(3)" });
        }
      });
    }
    H.hooks.place = (i) => {
      drive(i);
      // the postcard flips to its back (name + distance stamp), then over to the new photo
      const n = H.NEARBY[i];
      g.timeline()
        .to(inner, { rotateY: 180, duration: 0.6, ease: "power3.in", onStart: () => { $(".postcard3d .back", grid).innerHTML = `<div><strong>${H.esc(n.name)}</strong><br><span class="stamp-dist">${fmt(n.dist)} away</span></div>`; } })
        .add(() => { $(".postcard3d .front", grid).innerHTML = H.photo(n.photo, n.name, { colors: n.colors }); })
        .to(inner, { rotateY: 360, duration: 1, ease: IN, delay: 0.5 })
        .set(inner, { rotateY: 0 });
    };
    once(grid, () => {
      g.timeline()
        .to(boards, { rotation: 0, duration: 1, stagger: 0.08, ease: "elastic.out(1, 0.6)" }, 0)
        .to(masks, { strokeDashoffset: 0, duration: 1, stagger: 0.25, ease: "power2.inOut" }, 0.2)
        .to(pins, { scale: 1, duration: 0.6, stagger: 0.25, ease: "back.out(3)" }, 0.7)
        .to(inner, { rotateY: 0, duration: 0.9, ease: IN }, 0.35)
        .add(() => drive(0), 1.4);
    }, "top 86%");
  }

  /* ===== Home: reviews, postcard deck with postmark, stars, drag ===== */
  function initReviews() {
    const deck = $(".deck"); if (!deck || !H.deck) return;
    const { cards, tabs } = H.deck, n = cards.length;
    const AUTOPLAY = window.innerWidth <= 640 ? 6 : 7;
    let cur = 0, fill = null, busy = false, hovering = false, inView = false;
    // prepare words for the word-by-word reveal
    cards.forEach((c) => { const q = $("blockquote", c); q.innerHTML = q.textContent.split(" ").map((w) => `<span style="display:inline-block">${w}</span>`).join(" "); });
    const layout = (instant) => cards.forEach((c, j) => {
      const pos = (j - cur + n) % n;
      const v = { x: 0, y: pos * 16, scale: 1 - pos * 0.045, rotation: pos === 0 ? 0 : pos % 2 ? 2.5 : -2.5, zIndex: n - pos, opacity: pos > 2 ? 0 : 1 };
      instant ? g.set(c, v) : g.to(c, { ...v, duration: 0.7, ease: IN });
      c.setAttribute("aria-hidden", pos !== 0);
    });
    const activate = (c) => {
      g.fromTo($$("blockquote span", c), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.035, ease: IN });
      g.fromTo($(".postmark", c), { scale: 1.8, opacity: 0, rotation: -20 }, { scale: 1, opacity: 0.85, rotation: g.utils.random(-14, 6), duration: 0.35, delay: 0.35, ease: "back.out(2.5)" });
      const stars = $$(".stars svg", c); stars.forEach((s) => s.classList.remove("on"));
      stars.forEach((s, k) => g.delayedCall(0.5 + k * 0.12, () => { s.classList.add("on"); g.fromTo(s, { scale: 0.4 }, { scale: 1, duration: 0.4, ease: "back.out(3)" }); }));
    };
    const runFill = () => {
      fill && fill.kill();
      tabs.forEach((t, j) => g.set($(".fill", t), { scaleX: j < cur ? 1 : 0 }));
      fill = g.fromTo($(".fill", tabs[cur]), { scaleX: 0 }, { scaleX: 1, duration: AUTOPLAY, ease: "none", paused: !inView || hovering, onComplete: () => H.deck.go(cur + 1) });
    };
    H.hooks.deckGo = (i, dir) => {
      if (busy || i === cur) return;
      busy = true;
      const out = cards[cur];
      g.to(out, { x: dir * window.innerWidth * 0.6, rotation: dir * 12, opacity: 0, duration: 0.55, ease: "power3.in", onComplete: () => { busy = false; } });
      cur = i;
      g.delayedCall(0.3, () => { layout(); activate(cards[cur]); });
      runFill();
    };
    layout(true); activate(cards[0]); runFill();
    ST.create({ trigger: deck, start: "top bottom", end: "bottom top", onToggle: (s) => { inView = s.isActive; inView && !hovering ? fill.play() : fill.pause(); } });
    deck.addEventListener("mouseenter", () => { hovering = true; fill && fill.pause(); });
    deck.addEventListener("mouseleave", () => { hovering = false; inView && fill && fill.play(); });
    if (Drag) cards.forEach((c) => Drag.create(c, {
      type: "x", allowContextMenu: true,
      onPress() { if ((cards.indexOf(c) - cur + n) % n !== 0) this.endDrag(); },
      onDrag() { g.set(c, { rotation: this.x * 0.03 }); },
      onDragEnd() {
        if (Math.abs(this.x) > 100) H.deck.go(this.x < 0 ? cur + 1 : cur - 1);
        else g.to(c, { x: 0, rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
      }
    }));
  }

  /* ===== Home: how to book, footprints walk the line, still-water photo ===== */
  function initHowToBook() {
    const steps = $(".steps"); if (!steps) return;
    const line = $(".steps-line", steps), draw = $(".draw", line), items = $$(".step", steps);
    const feet = [];
    for (let k = 0; k < 9; k++) {
      const f = document.createElement("span");
      f.className = "foot";
      f.innerHTML = '<svg viewBox="0 0 10 16"><ellipse cx="5" cy="6" rx="4" ry="5.5"/><ellipse cx="5" cy="13.5" rx="2.6" ry="2.4"/></svg>';
      f.style.top = `${(k + 0.5) / 9 * 100}%`;
      f.style.left = k % 2 ? "8px" : "-12px";
      line.appendChild(f); feet.push(f);
    }
    g.set(feet, { opacity: 0, scale: 0.4 });
    ST.create({
      trigger: steps, start: "top 85%", end: "bottom 95%", scrub: 0.3,
      onUpdate: (s) => {
        const p = s.progress;
        g.set(draw, { scaleY: p });
        feet.forEach((f, k) => { const on = p > (k + 0.5) / 9; if (f._on !== on) { f._on = on; g.to(f, { opacity: on ? 1 : 0, scale: on ? 1 : 0.4, duration: 0.3 }); } });
        const lr = line.getBoundingClientRect();
        items.forEach((it) => { const n = $(".n", it).getBoundingClientRect(); const pos = (n.top + n.height / 2 - lr.top) / lr.height; it.classList.toggle("is-lit", p >= pos - 0.01); });
      }
    });
    const hph = $(".htb-photo .ph");
    if (hph) {
      const himg = $("img", hph);
      g.set(hph, { autoAlpha: 0 });
      once(".htb-photo", () => g.timeline()
        .to(hph, { autoAlpha: 1, duration: 0.5, ease: "power1.out" })
        .fromTo(himg || {}, { scale: 1.3, xPercent: -8 }, { scale: 1, xPercent: 0, duration: 1.4, ease: "power2.out" }, 0), "top 88%");
    }
  }

  /* ===== Home: closing call to action, lime-wash brush + velocity marquee ===== */
  function initCTA() {
    const cta = $(".cta-photo"); if (!cta) return;
    const strokes = $$(".brush .stroke", cta);
    drawable(strokes);
    once(cta, () => g.to(strokes, { strokeDashoffset: 0, duration: 0.9, stagger: 0.25, ease: "power2.inOut" }), "top 84%");
    g.fromTo(cta, { clipPath: "inset(6% 14% 6% 14% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: cta, start: "top bottom", end: "center center", scrub: true } });
    g.fromTo($(".brush image", cta), { scale: 1.15, transformOrigin: "50% 50%" }, { scale: 1, ease: "none", scrollTrigger: { trigger: cta, start: "top bottom", end: "bottom top", scrub: true } });
    g.from($$(".cta-copy > *", cta), { y: 40, opacity: 0, duration: T.base, stagger: 0.12, ease: IN, scrollTrigger: { trigger: cta, start: "top 72%", once: true } });
    marquee();
  }
  function marquee() {
    const row = $(".big-marquee .row"); if (!row) return;
    let x = 0, dir = 1, run = false;
    new IntersectionObserver(([e]) => (run = e.isIntersecting)).observe(row);
    g.ticker.add(() => {
      if (!run) return;
      const v = H.lenis ? H.lenis.velocity : 0;
      if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1;
      x -= (0.6 + Math.min(12, Math.abs(v) * 0.6)) * dir;
      const half = row.scrollWidth / 2;
      if (x <= -half) x += half; if (x > 0) x -= half;
      g.set(row, { x });
    });
  }

  /* ===== Rooms page: hero fan, postcard stack, compare table ===== */
  function initRoomsPage() {
    const fan = $$(".fan .arch-frame");
    if (fan.length) {
      g.set(fan, { xPercent: -50, rotation: 0 });
      revealed.then(() => g.to(fan, { xPercent: (i) => [-150, -50, 50][i], rotation: (i) => [-8, 0, 8][i], y: (i) => [24, 0, 24][i], duration: T.slow, ease: IN, stagger: 0.05, delay: 0.2 }));
    }
    // Each room opens like a door: the key slides into the keyhole and turns,
    // then the keyhole widens until the room fills the frame. Scrubbed with scroll.
    $$(".kh-view").forEach((view) => {
      const photoEl = $(".kh-photo", view), img = $("img", view), key = $(".kh-key", view), hole = $(".kh-hole", view), door = $(".kh-door", view);
      const k = { v: 22 };
      const setK = () => view.style.setProperty("--k", k.v);
      g.set(key, { xPercent: -70, opacity: 0 });
      g.timeline({ scrollTrigger: { trigger: view, start: "top 92%", end: "top 40%", scrub: 0.5, onLeave: () => view.classList.add("is-open"), onEnterBack: () => view.classList.remove("is-open") } })
        .to(key, { xPercent: 0, opacity: 1, duration: 0.25, ease: "power2.out" })
        .to(key, { scaleY: -1, duration: 0.15, ease: "power1.inOut" })
        .to(key, { xPercent: -30, opacity: 0, duration: 0.1 })
        .to(k, { v: 2600, duration: 0.5, ease: "power3.in", onUpdate: setK }, "<")
        .to(door, { opacity: 0, duration: 0.2 }, "-=.15")
        .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 0.6, ease: "none" }, 0.3);
      // tags and chips settle in once the room is open
      const room = view.closest(".kh-room");
      g.from($$(".chip", room), { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.06, ease: "back.out(2.5)", scrollTrigger: { trigger: $(".kh-body", room), start: "top 92%", once: true } });
      g.from($$(".kh-thumbs button", room), { yPercent: 60, opacity: 0, rotation: (i) => (i % 2 ? 6 : -6), duration: 0.8, stagger: 0.08, ease: "back.out(1.8)", scrollTrigger: { trigger: $(".kh-body", room), start: "top 92%", once: true } });
    });
    const rack = $(".kr-board");
    if (rack) revealed.then(() => g.from($$(".kr-swing", rack), { y: -90, duration: 1.1, stagger: 0.12, ease: "bounce.out", clearProps: "transform", delay: 0.2 }));
    g.from(".compare tbody tr", { opacity: 0, y: 20, duration: T.base, stagger: 0.12, ease: IN, scrollTrigger: { trigger: ".compare", start: "top 90%", once: true } });
    // arriving with #room-n (not via the shared-element transition)
    const hash = window.__hsHash || location.hash;
    if (hash && !H.sharedArrival) {
      const t = document.querySelector(hash);
      history.replaceState(null, "", hash);
      if (t) fontsReady.then(() => { ST.refresh(); const y = naturalTop(t) - headerOffset() + 2; H.lenis ? H.lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y); });
    }
  }

  /* ===== Gallery page: zoom-out grid, the light table ===== */
  function initGalleryPage() {
    const ghero = $(".g-hero");
    if (ghero) {
      const grid = $(".g-hero-grid", ghero), cells = $$(".ph", grid), mid = cells[4];
      g.set(cells, { autoAlpha: 0, scale: 0.7 });
      const S = () => Math.max(window.innerWidth / mid.offsetWidth, window.innerHeight / mid.offsetHeight) * 1.02;
      g.timeline({ scrollTrigger: { trigger: ghero, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } })
        .fromTo(grid, { scale: S }, { scale: 1, ease: "none", duration: 1 }, 0)
        .to(".g-hero-copy", { opacity: 0, y: -40, duration: 0.3, ease: "none" }, 0.05);
      revealed.then(() => { g.to(cells, { autoAlpha: 1, scale: 1, duration: 1, ease: "expo.out", stagger: { grid: [3, 3], from: "center", each: 0.09 } }); g.from(".g-hero-copy > *", { y: 40, opacity: 0, stagger: 0.08, duration: T.slow, ease: IN }); });
    }
    const table = $(".table"); if (!table) return;
    const prints = $$(".print", table);
    const bar = $(".filters"), pill = $(".filter-pill", bar);
    const movePill = (b, anim) => { const v = { left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight }; anim ? g.to(pill, { ...v, duration: 0.6, ease: IN }) : g.set(pill, v); };
    fontsReady.then(() => movePill($('[aria-pressed="true"]', bar), false));
    window.addEventListener("resize", () => movePill($('[aria-pressed="true"]', bar), false));

    // GSAP owns the transforms from here on
    const place = (out, anim, opts = {}) => out.forEach((o, n) => {
      const v = { x: o.x, y: o.y, rotation: o.r, scale: o.s, zIndex: o.z };
      if (!anim) return g.set(o.el, v);
      g.to(o.el, { ...v, duration: opts.d || 0.9, delay: (opts.stagger || 0.025) * n, ease: o.off ? "power3.inOut" : "back.out(1.15)", overwrite: "auto" });
    });
    prints.forEach((p) => (p.style.transform = ""));
    let out = H.layoutTable(table, "all", false);
    place(out, false);
    // toss: the prints land on the table one after another
    g.set(prints, { autoAlpha: 0 });
    once(table, () => out.forEach((o, n) => g.fromTo(o.el,
      { autoAlpha: 0, x: o.x + (n % 2 ? 120 : -120), y: o.y - 260, rotation: o.r + (n % 2 ? 40 : -40), scale: 1.35 },
      { autoAlpha: 1, x: o.x, y: o.y, rotation: o.r, scale: 1, duration: 0.7, delay: Math.min(n * 0.035, 0.7), ease: "power3.out", onStart: () => o.el.classList.add("is-air"), onComplete: () => o.el.classList.remove("is-air") })), "top 88%");

    // hover: the print lifts off the table and straightens a little
    if (fine) prints.forEach((p) => {
      p.addEventListener("mouseenter", () => { if (!p.classList.contains("is-off")) g.to(p, { scale: 1.05, rotation: +p.dataset.r * 0.3, duration: 0.4, ease: "power3.out" }); });
      p.addEventListener("mouseleave", () => { if (!p.classList.contains("is-off")) g.to(p, { scale: 1, rotation: +p.dataset.r, duration: 0.6, ease: "power3.out" }); });
    });
    // drag prints around the table (desktop); the dragged one comes to the top
    let top = 100;
    if (Drag && fine) Draggable.create(prints, {
      bounds: table, zIndexBoost: false, minimumMovement: 6,
      onPress() { if (this.target.classList.contains("is-off")) return this.endDrag(); g.set(this.target, { zIndex: ++top }); },
      onDragStart() { this.target.classList.add("is-air"); },
      onDragEnd() { const t = this.target; t.classList.remove("is-air"); t.dataset.dragged = "1"; setTimeout(() => delete t.dataset.dragged, 60); }
    });
    // filters: the chosen prints are laid out in rows, the rest swept into a pile
    H.hooks.filter = (f, btn, shuffle, quiet) => {
      if (btn) movePill(btn, !quiet);
      out = H.layoutTable(table, f, false);
      if (quiet) return place(out, false);
      if (shuffle) out.forEach((o) => g.to(o.el, { y: "-=30", rotation: "+=" + (Math.random() * 30 - 15), duration: 0.25, ease: "power2.out" }));
      place(out, true, { d: shuffle ? 1 : 0.9, stagger: shuffle ? 0.03 : 0.025 });
      ST.refresh();
    };
  }

  /* ===== Contact page: hand-drawn map, pin, WhatsApp pulse, form stagger ===== */
  function initContactPage() {
    const wa = $(".contact-hero .wa-big");
    if (wa) revealed.then(() => g.fromTo(wa, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(3)", onComplete: () => g.to(wa, { keyframes: { scale: [1, 1.14, 1] }, duration: 0.8, delay: 0.3 }) }));
    const bk = $(".bk-inline .bk");
    if (bk) g.from(Array.from(bk.children), { y: 24, opacity: 0, duration: T.base, stagger: 0.06, ease: IN, scrollTrigger: { trigger: bk, start: "top 90%", once: true } });
    const map = $(".find-map"); if (!map) return;
    const roads = $$(".road-main, .road-lane", map), rmask = $$(".rmask", map);
    drawable(roads); drawable(rmask);
    g.set([".map-sea", ".map-temple", ".map-gate"], { opacity: 0 });
    g.set(".map-pin", { y: -80, opacity: 0 });
    g.set(".map-arch-photo", { opacity: 0 });
    once(map, () => g.timeline()
      .to(roads, { strokeDashoffset: 0, duration: 0.7, stagger: 0.1, ease: "power2.inOut" })
      .to(".map-sea", { opacity: 1, duration: 0.4 }, 0.2)
      .fromTo(".map-temple", { opacity: 0, scale: 0.5, transformOrigin: "50% 100%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)" }, "<")
      .to(rmask, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 0.4)
      .to(".map-pin", { y: 0, opacity: 1, duration: 0.7, ease: "bounce.out" }, "-=.4")
      .to(".map-gate", { opacity: 1, duration: 0.4 }, "<")
      .to(".map-arch-photo", { opacity: 1, duration: 0.5 }, "<")
      .fromTo(".map-label", { opacity: 0, scale: 0.6, transformOrigin: "50% 100%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)" }, "-=.2"), "top 92%");
    $$("[data-maps]").forEach((a) => a.addEventListener("click", () => g.fromTo(".map-pin", { y: -60 }, { y: 0, duration: 0.8, ease: "bounce.out" })));
  }

  /* ===== Boot ===== */
  function boot() {
    initLenis();
    initTransitions();
    initNavUnderline();
    initCursor();
    initFab();
    // first visit → preloader; arriving from another page → aperture opens; otherwise straight in
    if (sessionStorage.getItem("hs-transition") !== null || sessionStorage.getItem("hs-shared")) enter();
    else if (!sessionStorage.getItem("hs-visited")) preloader();
    else { root.classList.remove("is-preloading", "is-entering"); revealDone(); }

    fontsReady.then(() => {
      initHeadings(); initReveals(); initCounters(); initFooter();
      // Home
      initHero(); initAbout(); initRoomsPreview(); initBreakfast(); initGalleryPreview(); initNearby(); initReviews(); initHowToBook(); initCTA();
      // Other pages
      initRoomsPage(); initGalleryPage(); initContactPage();
      ST.refresh();
    });
    // re-measure scroll positions whenever the page settles or changes size
    // (opening index.html by double-click can finish loading before this runs)
    let rt; const refreshSoon = () => { clearTimeout(rt); rt = setTimeout(() => ST.refresh(), 200); };
    if (document.readyState === "complete") refreshSoon(); else window.addEventListener("load", refreshSoon);
    fontsReady.then(() => { refreshSoon(); setTimeout(refreshSoon, 1200); });
    if ("ResizeObserver" in window) {
      let lastH = 0;
      new ResizeObserver(() => { const h = document.body.scrollHeight; if (Math.abs(h - lastH) > 2) { lastH = h; refreshSoon(); } }).observe(document.body);
    }
    $$("img").forEach((im) => { if (!im.complete) im.addEventListener("load", refreshSoon, { once: true }); });
    H.motionReady = true;
  }
  boot();
})();
