/* head.js: runs before first paint (tiny, render-blocking on purpose).
   Sets the theme and the motion classes so nothing flashes. */
(function (d) {
  var h = d.documentElement, s;
  h.classList.remove("no-js");
  try {
    var t = localStorage.getItem("theme");
    h.dataset.theme = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch (e) {}
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { h.classList.add("no-motion"); return; }
  h.classList.add("motion");
  // hold the #hash back so the browser does not jump before motion.js scrolls there smoothly
  if (location.hash) { window.__hsHash = location.hash; try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
  try {
    s = sessionStorage;
    if (s.getItem("hs-transition") !== null || s.getItem("hs-shared")) h.classList.add("is-entering");
    else if (!s.getItem("hs-visited")) h.classList.add("is-preloading");
  } catch (e) {}
  // safety net: if the animation layer fails to start, show the still website
  setTimeout(function () {
    if (!(window.HS && window.HS.motionReady)) {
      h.classList.remove("motion", "is-entering", "is-preloading");
      h.classList.add("no-motion");
      if (window.__hsHash) { history.replaceState(null, "", window.__hsHash); var el = d.querySelector(window.__hsHash); if (el) el.scrollIntoView(); }
    }
  }, 6000);
})(document);
