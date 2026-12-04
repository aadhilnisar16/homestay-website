/* =====================================================================
   webgl.js: water ripple on .ripple photos (desktop only)
   Online: one shared WebGL canvas is moved onto whichever .ripple photo
   the pointer is over. Opened from disk (double-click index.html), or if
   WebGL can't read the photo: an SVG water filter does the same job.
   Off for visitors who prefer reduced motion.
   Loaded after first paint (requestIdleCallback).
   ===================================================================== */
(function () {
  const H = window.HS;
  if (!H || H.reduced || !H.fine) return;

  /* SVG water: used when WebGL may not read the photo (opening index.html from
     disk blocks that). A moving turbulence map gently displaces the photo. */
  let svgFx = null, svgHost = null, svgStr = 0, svgTarget = 0, svgRaf = 0, svgSpeed = 0, lastXY = null;
  function svgSetup() {
    if (svgFx) return svgFx;
    const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg");
    s.setAttribute("aria-hidden", "true");
    s.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    s.innerHTML = '<filter id="hs-water" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.01 0.03" numOctaves="2" seed="4" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
    document.body.appendChild(s);
    svgFx = { turb: s.querySelector("feTurbulence"), disp: s.querySelector("feDisplacementMap"), t0: performance.now() };
    return svgFx;
  }
  function svgAttach(el) {
    const im = el.querySelector(".ph img");
    if (!im) return;
    const fx = svgSetup();
    if (svgHost && svgHost !== im) svgHost.style.filter = "";
    svgHost = im; im.style.filter = "url(#hs-water)";
    svgTarget = 1;
    if (!svgRaf) svgLoop();
    return fx;
  }
  function svgLoop() {
    const t = (performance.now() - svgFx.t0) / 1000;
    svgStr += (svgTarget - svgStr) * 0.07;
    svgSpeed *= 0.92;
    svgFx.turb.setAttribute("baseFrequency", `${(0.009 + 0.003 * Math.sin(t * 1.1)).toFixed(4)} ${(0.028 + 0.008 * Math.sin(t * 0.8 + 1)).toFixed(4)}`);
    svgFx.disp.setAttribute("scale", (svgStr * (4 + Math.min(svgSpeed, 5))).toFixed(1));
    if (svgTarget === 0 && svgStr < 0.02) { if (svgHost) svgHost.style.filter = ""; svgHost = null; svgRaf = 0; svgFx.disp.setAttribute("scale", 0); return; }
    svgRaf = requestAnimationFrame(svgLoop);
  }
  document.addEventListener("pointermove", (e) => {
    if (!svgHost) return;
    if (lastXY) svgSpeed = Math.min(10, svgSpeed + Math.hypot(e.clientX - lastXY[0], e.clientY - lastXY[1]) * 0.08);
    lastXY = [e.clientX, e.clientY];
  }, { passive: true });

  const startSvg = () => {
    document.addEventListener("pointerover", (e) => { const el = e.target.closest(".ripple"); if (el) svgAttach(el); });
    document.addEventListener("pointerout", (e) => { const el = e.target.closest(".ripple"); if (el && !el.contains(e.relatedTarget)) svgTarget = 0; });
  };

  const start = () => {
    if (location.protocol === "file:") return startSvg();
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", zIndex: 1, pointerEvents: "none", borderRadius: "inherit" });
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, alpha: true });
    if (!gl) return startSvg();

    const vs = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
    const fs = `precision mediump float;
      uniform sampler2D uTex; uniform vec2 uMouse; uniform float uTime, uStr, uAspect; uniform vec2 uCover;
      varying vec2 vUv;
      void main(){
        vec2 uv = vUv;
        vec2 d = uv - uMouse; d.x *= uAspect;
        float dist = length(d);
        float wave = sin(dist * 32. - uTime * 5.) * exp(-dist * 5.) * .005 * uStr;
        uv += normalize(d + 1e-5) * wave * vec2(1. / uAspect, 1.);
        uv = (uv - .5) * uCover + .5;
        gl_FragColor = texture2D(uTex, uv);
      }`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ["uTex", "uMouse", "uTime", "uStr", "uAspect", "uCover"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

    let host = null, img = null, str = 0, target = 0, mouse = [0.5, 0.5], tm = [0.5, 0.5], raf = 0, t0 = performance.now();

    function attach(el) {
      const ph = el.querySelector(".ph"), im = ph && ph.querySelector("img.loaded");
      if (!im || !im.naturalWidth) return;
      if (ph.classList.contains("develop") && !ph.classList.contains("done")) return;
      host = ph; img = im;
      const r = ph.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = r.width * dpr; canvas.height = r.height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch (e) { host = null; svgAttach(el); return; }
      const ea = r.width / r.height, ia = img.naturalWidth / img.naturalHeight;
      gl.uniform2f(U.uCover, ea > ia ? 1 : ea / ia, ea > ia ? ia / ea : 1);
      gl.uniform1f(U.uAspect, ea);
      ph.appendChild(canvas);
      target = 1;
      if (!raf) loop();
    }
    function loop() {
      str += (target - str) * 0.08;
      mouse[0] += (tm[0] - mouse[0]) * 0.15; mouse[1] += (tm[1] - mouse[1]) * 0.15;
      gl.uniform1f(U.uTime, (performance.now() - t0) / 1000);
      gl.uniform1f(U.uStr, str);
      gl.uniform2f(U.uMouse, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (target === 0 && str < 0.01) { canvas.remove(); host = null; raf = 0; return; }
      raf = requestAnimationFrame(loop);
    }
    document.addEventListener("pointerover", (e) => {
      const el = e.target.closest(".ripple");
      if (!el || (host && el.contains(host))) return;
      if (host) { canvas.remove(); host = null; }
      attach(el);
    });
    document.addEventListener("pointerout", (e) => {
      const el = e.target.closest(".ripple");
      if (el && !el.contains(e.relatedTarget)) { target = 0; svgTarget = 0; }
    });
    document.addEventListener("pointermove", (e) => {
      if (!host) return;
      const r = host.getBoundingClientRect();
      tm = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
    }, { passive: true });
  };
  (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(start, { timeout: 2500 });
})();
