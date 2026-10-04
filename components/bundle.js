/* @ds-bundle: {"format":4,"namespace":"Thanakorn","components":[{"name":"Wordmark"},{"name":"Button"},{"name":"Badge"},{"name":"Card"},{"name":"GradientField"},{"name":"KeyFigure"},{"name":"DotGrid"},{"name":"ProgressBar"},{"name":"GradientRule"},{"name":"Slide"},{"name":"ShareCard"},{"name":"OgImage"},{"name":"Masthead"},{"name":"Wash"},{"name":"PixelField"},{"name":"DotGradient"},{"name":"DotScale"},{"name":"Texture"},{"name":"Contours"},{"name":"PixelSprite"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }
  function omit(props, keys) {
    var o = {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && keys.indexOf(k) < 0) o[k] = props[k];
    return o;
  }

  function Wordmark(p) {
    var size = p.size || "md";
    var rest = omit(p, ["size", "short", "className"]);
    rest.className = cx("th-wordmark", p.className);
    rest["data-size"] = size;
    rest["aria-label"] = p.short ? "tan." : "thanakorn.";
    return h("span", rest,
      h("span", { "aria-hidden": "true" }, p.short ? "tan" : "thanakorn"),
      h("span", { className: "th-wordmark-dot", "aria-hidden": "true" }));
  }

  function Button(p) {
    var rest = omit(p, ["variant", "size", "className", "href", "children"]);
    rest.className = cx("th-btn", p.className);
    rest["data-variant"] = p.variant || "primary";
    rest["data-size"] = p.size || "md";
    if (p.href) {
      rest.href = p.href;
      if (p.disabled) { rest["aria-disabled"] = "true"; delete rest.disabled; }
      return h("a", rest, p.children);
    }
    if (!rest.type) rest.type = "button";
    return h("button", rest, p.children);
  }

  function Badge(p) {
    var rest = omit(p, ["tone", "className", "children"]);
    rest.className = cx("th-badge", p.className);
    rest["data-tone"] = p.tone || "neutral";
    return h("span", rest, p.children);
  }

  function Card(p) {
    var rest = omit(p, ["variant", "eyebrow", "title", "className", "children", "as"]);
    rest.className = cx("th-card", p.className);
    rest["data-variant"] = p.variant || "surface";
    return h(p.as || "article", rest,
      p.eyebrow ? h("p", { className: "th-eyebrow" }, p.eyebrow) : null,
      p.title ? h("h3", { className: "th-card-title" }, p.title) : null,
      typeof p.children === "string" ? h("p", { className: "th-card-body" }, p.children) : p.children);
  }

  function GradientField(p) {
    if (p.pixelate) return h(PixelField, Object.assign({}, omit(p, ["grain"]), { cell: p.pixelate }));
    var rest = omit(p, ["variant", "grain", "texture", "pixelate", "seed", "flat", "className", "children", "as", "minHeight", "style"]);
    rest.className = cx("th-field", p.className);
    rest["data-variant"] = p.variant || "dawn";
    var tex = p.texture !== undefined ? p.texture : (p.grain === false ? null : "grain");
    rest["data-grain"] = tex === "grain" ? "true" : "false";
    if (p.flat) rest["data-flat"] = "true";
    var style = Object.assign({}, p.style || {});
    if (p.minHeight != null) style.minHeight = p.minHeight;
    rest.style = style;
    return h(p.as || "section", rest, tex && tex !== "grain" && tex !== "none" ? h(Texture, { kind: tex, strength: "medium" }) : null, p.children);
  }

  function KeyFigure(p) {
    var rest = omit(p, ["value", "unit", "label", "note", "estimate", "size", "className"]);
    rest.className = cx("th-figure", p.className);
    rest["data-size"] = p.size || "md";
    var missing = p.value == null || p.value === "";
    return h("div", rest,
      h("p", { className: "th-figure-value" },
        p.estimate && !missing ? h("span", { className: "th-figure-approx", title: "estimate" }, "≈") : null,
        missing ? "unknown" : String(p.value),
        p.unit && !missing ? h("span", { className: "th-figure-unit" }, p.unit) : null),
      p.label ? h("p", { className: "th-figure-label" }, p.label) : null,
      p.note ? h("p", { className: "th-figure-note" }, p.note) : null);
  }

  function DotGrid(p) {
    var total = Math.max(0, p.total || 0);
    var elapsed = Math.max(0, Math.min(total, p.elapsed || 0));
    var cols = p.columns || 12;
    var showToday = p.today !== false && elapsed < total;
    var rest = omit(p, ["total", "elapsed", "columns", "today", "size", "className", "label"]);
    rest.className = cx("th-dots", p.className);
    rest["data-size"] = p.size || "md";
    rest.role = "img";
    rest["aria-label"] = p.label || (elapsed + " of " + total + " elapsed");
    rest.style = Object.assign({ gridTemplateColumns: "repeat(" + cols + ", max-content)" }, p.style || {});
    var dots = [];
    for (var i = 0; i < total; i++) {
      var state = i < elapsed ? "past" : (showToday && i === elapsed ? "today" : "future");
      dots.push(h("span", { key: i, className: "th-dot", "data-state": state }));
    }
    return h("div", rest, dots);
  }

  function ProgressBar(p) {
    var max = p.max || 100;
    var value = Math.max(0, Math.min(max, p.value || 0));
    var pct = (value / max) * 100;
    var rest = omit(p, ["value", "max", "label", "valueText", "variant", "solid", "className"]);
    rest.className = cx("th-progress", p.className);
    var text = p.valueText || (Math.round(pct) + "%");
    return h("div", rest,
      (p.label || text) ? h("div", { className: "th-progress-head" },
        h("span", null, p.label || ""),
        h("span", { className: "th-progress-value" }, text)) : null,
      h("div", { className: "th-progress-track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, "aria-valuetext": text, "aria-label": p.label || undefined },
        h("div", { className: "th-progress-fill", "data-variant": p.variant || "lagoon", "data-solid": p.solid ? "true" : "false", style: { width: pct + "%" } })));
  }

  function GradientRule(p) {
    if (p.look === "dots") return h(DotGradient, { shape: "rule", tone: p.tone || "ember", variant: p.variant, pitch: p.weight === "bold" ? 14 : 10, size: p.weight === "bold" ? 3.2 : 2.4, fade: p.fade || "end", protectText: false, className: cx("th-rule-dots", p.className), style: { height: p.weight === "bold" ? 28 : 20 } });
    var rest = omit(p, ["variant", "weight", "className", "look", "fade"]);
    rest.className = cx("th-rule", p.className);
    rest["data-variant"] = p.variant || "lagoon";
    rest["data-weight"] = p.weight || "regular";
    rest.role = "presentation";
    return h("hr", rest);
  }

  /* ================= Finishes and textures ================= */
  var uid = 0;
  function useId(prefix) { var r = React.useRef(null); if (r.current == null) r.current = prefix + (++uid); return r.current; }
  var STOPS = ["1", "2", "3", "4"];
  function readStops(el, variant) {
    var cs = getComputedStyle(el);
    return STOPS.map(function (n) { return cs.getPropertyValue("--" + variant + "-" + n).trim(); });
  }
  function hexToRgb(hx) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hx || "");
    if (!m) return [128, 128, 128];
    var v = parseInt(m[1], 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }
  function useThemeTick() {
    var s = React.useState(0), set = s[1];
    React.useEffect(function () {
      var mo = new MutationObserver(function () { set(function (x) { return x + 1; }); });
      mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["data-theme"] });
      return function () { mo.disconnect(); };
    }, []);
    return s[0];
  }
  /* tiny deterministic PRNG so a seed always paints the same picture */
  function rng(seed) { var a = (seed || 1) >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- Texture: an overlay for any positioned container ---------- */
  function Texture(p) {
    return h("span", { className: cx("th-tex", p.className), "data-kind": p.kind || "paper", "data-strength": p.strength || "low", "aria-hidden": "true" });
  }

  /* ---------- colour helpers: CSS colour -> sRGB bytes -> OKLab ---------- */
  var probe = null;
  function cssToRgb(css) {
    if (!probe) { probe = document.createElement("canvas"); probe.width = probe.height = 1; }
    var x = probe.getContext("2d", { willReadFrequently: true });
    x.clearRect(0, 0, 1, 1); x.fillStyle = "#000"; x.fillStyle = css; x.fillRect(0, 0, 1, 1);
    var d = x.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
  }
  function toLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function oklab(rgb) {
    var r = toLin(rgb[0]), g = toLin(rgb[1]), b = toLin(rgb[2]);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
  }
  var BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  /* Quantise an image to a fixed palette: find the two nearest palette colours in OKLab,
     then let the Bayer threshold choose between them. Output pixels are always palette colours. */
  function ditherToPalette(img, cols, rows, palette) {
    var labs = palette.map(oklab), d = img.data;
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var k = (y * cols + x) * 4, p = oklab([d[k], d[k + 1], d[k + 2]]);
      var a = -1, b = -1, da = 1e9, db = 1e9;
      for (var i = 0; i < labs.length; i++) {
        var q = labs[i], dd = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]) + (p[2] - q[2]) * (p[2] - q[2]);
        if (dd < da) { db = da; b = a; da = dd; a = i; } else if (dd < db) { db = dd; b = i; }
      }
      var A = Math.sqrt(da), B = Math.sqrt(db), f = b < 0 ? 0 : A / (A + B);
      var thr = (BAYER4[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      var c = palette[f > thr ? b : a];
      d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
    }
    return img;
  }

  /* ---------- Wash: watercolor. One SVG generator feeds the live DOM (var() colours)
     and the pixelated raster (resolved colours), so both are the same painting. ---------- */
  function washBlobs(seed) {
    var rand = rng(seed), out = [];
    var spots = [[0.06, 0.1], [0.84, 0.14], [0.62, 0.76], [0.12, 0.92], [0.42, 0.34]];
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i];
      out.push({ cx: (s[0] + (rand() - 0.5) * 0.14) * 1600, cy: (s[1] + (rand() - 0.5) * 0.14) * 1000,
        rx: 380 + rand() * 260, ry: 270 + rand() * 170, rot: rand() * 180, stop: (i % 4) + 1 });
    }
    var blooms = [];
    for (var j = 0; j < 3; j++) {
      var host = out[Math.floor(rand() * out.length)];
      blooms.push({ cx: host.cx + (rand() - 0.5) * host.rx * 0.8, cy: host.cy + (rand() - 0.5) * host.ry * 0.8, r: 70 + rand() * 90 });
    }
    return { blobs: out, blooms: blooms };
  }
  function washSvg(o) {
    /* o: {uid, seed, c:{1..4,k1,k2,pool,paper}, blend, body, halo, rim, granule, width, height} — strings */
    var u = o.uid, s = o.seed, g = washBlobs(s), c = o.c;
    function warp(id, f1, s1, f2, s2, blur, sd) {
      return '<filter id="' + u + id + '" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="' + f1 + '" numOctaves="3" seed="' + (s + sd) + '" result="a"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="a" scale="' + s1 + '" xChannelSelector="R" yChannelSelector="G" result="b"/>' +
        '<feTurbulence type="fractalNoise" baseFrequency="' + f2 + '" numOctaves="3" seed="' + (s + sd + 11) + '" result="c"/>' +
        '<feDisplacementMap in="b" in2="c" scale="' + s2 + '" xChannelSelector="G" yChannelSelector="R" result="d"/>' +
        (blur ? '<feGaussianBlur in="d" stdDeviation="' + blur + '"/>' : '') + '</filter>';
    }
    function ell(b, k, extra) {
      return '<ellipse cx="' + b.cx.toFixed(1) + '" cy="' + b.cy.toFixed(1) + '" rx="' + (b.rx * k).toFixed(1) + '" ry="' + (b.ry * k).toFixed(1) + '" transform="rotate(' + b.rot.toFixed(1) + ' ' + b.cx.toFixed(1) + ' ' + b.cy.toFixed(1) + ')" ' + extra + '/>';
    }
    var defs = warp("h", 0.004, 240, 0.05, 90, 46, 0) + warp("b", 0.005, 170, 0.035, 42, 15, 0) + warp("r", 0.005, 170, 0.035, 42, 1.4, 0) + warp("m", 0.012, 110, 0.09, 30, 1.2, 21) +
      '<filter id="' + u + 'n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0045" numOctaves="2" seed="' + (s + 41) + '"/><feColorMatrix type="matrix" values="3.2 0 0 0 -1.25  3.2 0 0 0 -1.25  3.2 0 0 0 -1.25  0 0 0 0 1"/></filter>' +
      '<mask id="' + u + 'k" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000"><rect width="1600" height="1000" filter="url(#' + u + 'n)" style="fill:#fff"/></mask>' +
      '<filter id="' + u + 'g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="' + (s + 3) + '"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.8 1.0"/></filter>';
    g.blobs.forEach(function (b, i) {
      defs += '<radialGradient id="' + u + 'p' + i + '"><stop offset="0" style="stop-color:' + c[b.stop] + ';stop-opacity:.5"/><stop offset=".72" style="stop-color:' + c[b.stop] + ';stop-opacity:.78"/><stop offset="1" style="stop-color:' + c[b.stop] + ';stop-opacity:1"/></radialGradient>';
    });
    var bl = "mix-blend-mode:" + o.blend;
    var halo = '<g filter="url(#' + u + 'h)" style="opacity:' + o.halo + '">' + g.blobs.map(function (b) { return ell(b, 1.2, 'style="fill:' + c[b.stop] + ';' + bl + '"'); }).join("") + "</g>";
    var body = '<g filter="url(#' + u + 'b)" style="opacity:' + o.body + '">' + g.blobs.map(function (b, i) { return ell(b, 1, 'style="fill:url(#' + u + "p" + i + ");" + bl + '"'); }).join("") + "</g>";
    var rim = '<g mask="url(#' + u + 'k)"><g filter="url(#' + u + 'r)" style="opacity:' + o.rim + '">' + g.blobs.map(function (b) { return ell(b, 0.985, 'style="fill:none;stroke-width:3.5;stroke:' + (c.pool || c[b.stop < 3 ? "k1" : "k2"]) + ";" + bl + '"'); }).join("") + "</g></g>";
    var bloom = '<g filter="url(#' + u + 'm)">' + g.blooms.map(function (m) {
      return '<circle cx="' + m.cx.toFixed(1) + '" cy="' + m.cy.toFixed(1) + '" r="' + m.r.toFixed(1) + '" style="fill:' + c.paper + ';fill-opacity:' + o.bloom + ';stroke:' + (c.pool || c.k1) + ';stroke-opacity:' + o.rim * 0.7 + ';stroke-width:2"/>';
    }).join("") + "</g>";
    var gran = '<rect width="1600" height="1000" filter="url(#' + u + 'g)" style="fill:' + (c.pool || c.k1) + ";opacity:" + o.granule + ";" + bl + '"/>';
    var size = o.width ? ' width="' + o.width + '" height="' + o.height + '"' : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"' + size + ' class="th-wash-svg"><defs>' + defs + "</defs>" +
      '<rect width="1600" height="1000" style="fill:' + o.ground + '"/>' + halo + body + rim + bloom + gran + "</svg>";
  }
  function varColours(v) {
    return { 1: "var(--" + v + "-1)", 2: "var(--" + v + "-2)", 3: "var(--" + v + "-3)", 4: "var(--" + v + "-4)", k1: "var(--" + v + "-strong-1)", k2: "var(--" + v + "-strong-2)", pool: "var(--wash-pool, var(--" + v + "-strong-1))", paper: "var(--wash-paper)" };
  }
  function resolvedWash(el, v) {
    var cs = getComputedStyle(el), gv = function (n) { return cs.getPropertyValue(n).trim(); };
    var pool = gv("--wash-pool");
    var c = { 1: gv("--" + v + "-1"), 2: gv("--" + v + "-2"), 3: gv("--" + v + "-3"), 4: gv("--" + v + "-4"), k1: gv("--" + v + "-strong-1"), k2: gv("--" + v + "-strong-2"), paper: gv("--wash-paper") };
    c.pool = pool && pool !== "initial" ? pool : null;
    var ground = cs.backgroundColor;
    return { c: c, ground: ground, bloom: gv("--opacity-wash-bloom") || ".4", blend: gv("--wash-blend") || "multiply", body: gv("--opacity-wash") || ".62", halo: gv("--opacity-wash-halo") || ".4", rim: gv("--opacity-wash-edge") || ".22", granule: gv("--opacity-granule") || ".16" };
  }

  /* Pixelate any painted layer: draw it small, then quantise to the field's palette. */
  function usePixelCanvas(ref, cv, deps, draw) {
    React.useEffect(function () {
      var el = ref.current, c = cv.current; if (!el || !c) return;
      var alive = true;
      function run() { if (alive) draw(el, c); }
      run();
      var ro = new ResizeObserver(run); ro.observe(el);
      return function () { alive = false; ro.disconnect(); };
    }, deps);
  }
  function fieldPalette(el, v, ground) {
    var cs = getComputedStyle(el), gv = function (n) { return cs.getPropertyValue(n).trim(); };
    var pal = [gv("--" + v + "-1"), gv("--" + v + "-2"), gv("--" + v + "-3"), gv("--" + v + "-4")];
    if (ground) pal.push(ground);
    var pool = gv("--wash-pool");
    if (ground) pal.push(pool && pool !== "initial" ? pool : gv("--" + v + "-strong-1"));
    return pal.map(cssToRgb);
  }

  function texChild(kind, strength) { return kind && kind !== "none" ? h(Texture, { key: "tex", kind: kind, strength: strength || "medium" }) : null; }

  function Wash(p) {
    var id = useId("thwash"), ref = React.useRef(null), cv = React.useRef(null), tick = useThemeTick();
    var v = p.variant || "dawn", seed = p.seed || 7, cell = p.pixelate || 0;
    usePixelCanvas(ref, cv, [v, seed, cell, tick], function (el, c) {
      if (!cell) return;
      var w = el.clientWidth, ht = el.clientHeight; if (!w || !ht) return;
      var cols = Math.ceil(w / cell), rows = Math.ceil(ht / cell), r = resolvedWash(el, v);
      var svg = washSvg({ uid: id + "x", seed: seed, c: r.c, blend: r.blend, bloom: r.bloom, body: r.body, halo: r.halo, rim: r.rim, granule: r.granule, width: w, height: ht, ground: r.ground });
      var img = new Image();
      img.onload = function () {
        var big = document.createElement("canvas"); big.width = w; big.height = ht;
        big.getContext("2d").drawImage(img, 0, 0, w, ht);
        c.width = cols; c.height = rows; c.style.width = cols * cell + "px"; c.style.height = rows * cell + "px";
        var ctx = c.getContext("2d"); ctx.imageSmoothingQuality = "high"; ctx.drawImage(big, 0, 0, cols, rows);
        ctx.putImageData(ditherToPalette(ctx.getImageData(0, 0, cols, rows), cols, rows, fieldPalette(el, v, r.ground)), 0, 0);
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
    var rest = omit(p, ["variant", "seed", "paper", "texture", "pixelate", "flat", "className", "children", "as", "minHeight", "style"]);
    rest.className = cx("th-wash", p.className); rest.ref = ref;
    rest["data-variant"] = v; rest["data-seed"] = seed;
    if (cell) rest["data-pixel"] = "true";
    if (p.flat) rest["data-flat"] = "true";
    rest.style = Object.assign({}, p.style || {}, p.minHeight != null ? { minHeight: p.minHeight } : null);
    var tex = p.texture !== undefined ? p.texture : (p.paper === false || cell ? null : "paper");
    var art = cell
      ? h("canvas", { ref: cv, className: "th-pixel-art", "aria-hidden": "true" })
      : h("div", { className: "th-wash-art", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: washSvg({ uid: id, seed: seed, c: varColours(v), blend: "var(--wash-blend)", bloom: "var(--opacity-wash-bloom)", body: "var(--opacity-wash)", halo: "var(--opacity-wash-halo)", rim: "var(--opacity-wash-edge)", granule: "var(--opacity-granule)", ground: "color-mix(in oklch, var(--w2) var(--wash-tint), var(--wash-paper))" }) } });
    return h(p.as || "section", rest, art, texChild(tex), p.children);
  }

  /* ---------- PixelField: the mesh, pixelated (cells sampled along the mesh axis, Bayer-dithered) ---------- */
  function valueNoise(rand, gw, gh) {
    var g = []; for (var i = 0; i < (gw + 1) * (gh + 1); i++) g.push(rand());
    return function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var s = function (t) { return t * t * (3 - 2 * t); };
      var a = g[yi * (gw + 1) + xi], b = g[yi * (gw + 1) + xi + 1], c = g[(yi + 1) * (gw + 1) + xi], d = g[(yi + 1) * (gw + 1) + xi + 1];
      var u = s(xf), v = s(yf);
      return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
    };
  }
  function PixelField(p) {
    var ref = React.useRef(null), cv = React.useRef(null), tick = useThemeTick();
    var variant = p.variant || "canopy", cell = p.cell || p.pixelate || 16, seed = p.seed || 3;
    usePixelCanvas(ref, cv, [variant, cell, seed, tick], function (el, c) {
      var w = el.clientWidth, ht = el.clientHeight; if (!w || !ht) return;
      var cols = Math.ceil(w / cell), rows = Math.ceil(ht / cell);
      c.width = cols; c.height = rows; c.style.width = (cols * cell) + "px"; c.style.height = (rows * cell) + "px";
      var stops = fieldPalette(el, variant, null);
      var ctx = c.getContext("2d"), img = ctx.createImageData(cols, rows);
      var rand = rng(seed), noise = valueNoise(rand, 4, 4);
      var ang = 125 * Math.PI / 180, dx = Math.sin(ang), dy = -Math.cos(ang);
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
        var u = x / Math.max(1, cols - 1), v = y / Math.max(1, rows - 1);
        var t = ((u - 0.5) * dx + (v - 0.5) * dy) / 1.2 + 0.5;
        t += (noise(u * 3.99, v * 3.99) - 0.5) * 0.55;
        t = Math.max(0, Math.min(0.9999, t)) * 3;
        var i = Math.floor(t), f = t - i;
        var thr = (BAYER4[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
        var col = stops[f > thr ? i + 1 : i];
        var k = (y * cols + x) * 4; img.data[k] = col[0]; img.data[k + 1] = col[1]; img.data[k + 2] = col[2]; img.data[k + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    });
    var rest = omit(p, ["variant", "cell", "pixelate", "seed", "texture", "flat", "className", "children", "as", "minHeight", "style"]);
    rest.className = cx("th-pixel", p.className); rest.ref = ref;
    rest["data-variant"] = variant;
    if (p.flat) rest["data-flat"] = "true";
    rest.style = Object.assign({}, p.style || {}, p.minHeight != null ? { minHeight: p.minHeight } : null);
    return h(p.as || "section", rest, h("canvas", { ref: cv, className: "th-pixel-art", "aria-hidden": "true" }), texChild(p.texture, "low"), p.children);
  }

  /* ---------- DotGradient: a halftone dot field that fades from a corner (or along a line).
     One colour by default (ember); brightness and size fall off with distance; a little noise keeps it natural.
     Dots that would sit under text inside the same container are knocked back to a faint level. ---------- */
  function DotGradient(p) {
    var ref = React.useRef(null), st = React.useState(null), geo = st[0], setGeo = st[1];
    var shape = p.shape || "corner";
    var pitch = p.pitch || (shape === "rule" ? 10 : 36);
    React.useEffect(function () {
      var el = ref.current; if (!el) return;
      function measure() {
        var box = el.getBoundingClientRect(), w = el.clientWidth, ht = el.clientHeight;
        if (!w || !ht) return;
        var k = w / box.width, rects = [];
        if (p.protectText !== false && el.parentElement) {
          var tw = document.createTreeWalker(el.parentElement, NodeFilter.SHOW_TEXT), n;
          while ((n = tw.nextNode())) {
            if (!n.textContent.trim() || el.contains(n)) continue;
            var r = document.createRange(); r.selectNodeContents(n);
            var list = r.getClientRects();
            for (var i = 0; i < list.length; i++) { var q = list[i]; rects.push([(q.left - box.left) * k - 6, (q.top - box.top) * k - 6, (q.right - box.left) * k + 6, (q.bottom - box.top) * k + 6]); }
          }
        }
        setGeo({ w: w, h: ht, rects: rects });
      }
      measure();
      var ro = new ResizeObserver(measure); ro.observe(el);
      if (el.parentElement) ro.observe(el.parentElement);
      var t = setTimeout(measure, 120), alive = true;
      /* web fonts change line boxes after first paint: re-measure once they are in */
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (alive) measure(); });
      return function () { alive = false; ro.disconnect(); clearTimeout(t); };
    }, [p.protectText, shape]);
    var dots = [];
    if (geo) {
      var w = geo.w, ht = geo.h, rand = rng(p.seed || 11), noise = valueNoise(rand, 6, 6);
      var cols = Math.ceil(w / pitch), rows = Math.max(1, Math.ceil(ht / pitch));
      var rmax = p.size || pitch * 0.16, rmin = rmax * 0.45, gamma = p.gamma || 1.6, peak = p.strength || 1;
      var corners = shape === "corner" ? [].concat(p.corner || "top-right") : [];
      var tone = p.tone || "ember", fieldTone = tone === "field";
      var fill = { ember: "var(--ember)", action: "var(--action)", ink: "var(--ink)" }[tone] || "var(--ember)";
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
        var px = x * pitch + pitch / 2, py = y * pitch + pitch / 2, u = px / w, vv = py / ht, a = 0;
        if (shape === "corner") {
          corners.forEach(function (c, ci) {
            var cxp = c.indexOf("right") >= 0 ? w : 0, cyp = c.indexOf("bottom") >= 0 ? ht : 0;
            var reach = [].concat(p.reach || 0.75)[ci] || 0.5;
            var d = Math.sqrt((px - cxp) * (px - cxp) + (py - cyp) * (py - cyp)) / (w * reach);
            a = Math.max(a, d < 1 ? Math.pow(1 - d, gamma) : 0);
          });
        } else if (shape === "band") { a = Math.pow(1 - (p.fade === "up" ? 1 - vv : vv), gamma); }
        else if (shape === "fill") { a = Math.pow(1 - (u * 0.65 + vv * 0.35), gamma); }
        else { a = Math.pow(1 - (p.fade === "both" ? Math.abs(u - 0.5) * 2 : u), gamma * 0.7); }
        a *= 0.82 + 0.36 * noise(Math.min(5.999, u * 6), Math.min(5.999, vv * 6));
        a = Math.min(1, a * peak);
        if (geo.rects.length) for (var i = 0; i < geo.rects.length; i++) { var q = geo.rects[i]; if (px > q[0] && px < q[2] && py > q[1] && py < q[3]) { a = Math.min(a, 0.16); break; } }
        if (a < 0.05) continue;
        var r = rmin + (rmax - rmin) * Math.min(1, a * 1.15);
        var col = fill;
        if (fieldTone) { var thr = (BAYER4[(y % 4) * 4 + (x % 4)] + 0.5) / 16; col = "var(--" + (p.variant || "lagoon") + "-strong-" + (u > thr ? 2 : 1) + ")"; }
        dots.push(h("circle", { key: x + "-" + y, cx: px, cy: py, r: r.toFixed(2), style: { fill: col, fillOpacity: a.toFixed(3) } }));
      }
    }
    return h("div", { ref: ref, className: cx("th-dotgrad", p.className), "data-shape": shape, "aria-hidden": "true", style: p.style },
      geo ? h("svg", { width: geo.w, height: geo.h, viewBox: "0 0 " + geo.w + " " + geo.h }, dots) : null);
  }

  /* ---------- DotScale: a level shown as dots (e.g. tier 3 of 5) ---------- */
  function DotScale(p) {
    var max = p.max || 5, value = Math.max(0, Math.min(max, p.value || 0));
    return h(DotGrid, { total: max, elapsed: value, columns: max, today: false, size: p.size || "lg", label: p.label || (value + " of " + max), className: cx("th-dotscale", p.className) });
  }

  /* ---------- Contours: topographic lines, the quiet natural pattern ---------- */
  function Contours(p) {
    var id = useId("thcon");
    var rings = p.rings || 14, seed = p.seed || 5;
    var rand = rng(seed);
    var cx0 = 1200 + rand() * 300, cy0 = 300 + rand() * 300;
    var els = [];
    for (var i = 1; i <= rings; i++) els.push(h("ellipse", { key: i, cx: cx0, cy: cy0, rx: i * 85, ry: i * 62 }));
    return h("svg", { className: cx("th-contours", p.className), "data-tone": p.tone || "line", viewBox: "0 0 1600 1000", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" },
      h("defs", null, h("filter", { id: id, x: "-20%", y: "-20%", width: "140%", height: "140%" },
        h("feTurbulence", { type: "fractalNoise", baseFrequency: "0.0035", numOctaves: 2, seed: seed }),
        h("feDisplacementMap", { in: "SourceGraphic", scale: 220, xChannelSelector: "R", yChannelSelector: "B" }))),
      h("g", { filter: "url(#" + id + ")" }, els));
  }

  /* ---------- PixelSprite: 12x12 pixel marks drawn from tokens ---------- */
  var SPRITES = {
    pulse: ["............", "............", "............", "......#.....", ".....#.#....", ".....#.#....", "##..#..#..##", "..##...#.#..", ".......#.#..", "........#...", "............", "............"],
    heart: ["............", "..ee....ee..", ".eeee..eeee.", ".eeeeeeeeee.", ".eeeeeeeeee.", "..eeeeeeee..", "...eeeeee...", "....eeee....", ".....ee.....", "............", "............", "............"],
    robot: ["............", ".....aa.....", ".....##.....", "..########..", "..#......#..", "..#.e..e.#..", "..#......#..", "..#.####.#..", "..########..", "...#....#...", "..##....##..", "............"],
    leaf: ["............", "........gg..", "......gggg..", ".....ggg#g..", "....ggg#gg..", "...ggg#ggg..", "...gg#ggg...", "...g#ggg....", "..#gggg.....", ".#..........", "#...........", "............"],
    sun: ["............", ".....e......", ".e...e...e..", "..e.....e...", "....eeee....", "...eeeeee...", "eeeeeeeeee..", "...eeeeee...", "....eeee....", "..e.....e...", ".e...e...e..", ".....e......"],
    drop: ["............", ".....a......", ".....a......", "....aaa.....", "....aaa.....", "...aaaaa....", "..aaaaaaa...", "..aaaaa#a...", "..aaaaa#a...", "...aaaaa....", "....aaa.....", "............"],
    dots: ["............", ".#.#.#.#.#..", "............", ".#.#.#.#.#..", "............", ".#.#.e.-.-..", "............", ".-.-.-.-.-..", "............", "............", "............", "............"],
    box: ["............", "............", ".##########.", ".#aaaaaaaa#.", ".##########.", "..#......#..", "..#.####.#..", "..#......#..", "..#......#..", "..#......#..", "..########..", "............"],
    slides: ["............", ".##########.", ".#........#.", ".#.aaa....#.", ".#.aaaaa..#.", ".#.....e..#.", ".#........#.", ".##########.", ".....##.....", "....#..#....", "...#....#...", "............"]
  };
  var SPRITE_FILL = { "#": "var(--ink)", a: "var(--action)", e: "var(--ember)", g: "var(--canopy-strong-1)", "-": "var(--dot-future)" };
  function PixelSprite(p) {
    var map = SPRITES[p.name] || SPRITES.pulse, size = p.size || 48;
    var rects = [];
    map.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var ch = row[x]; if (SPRITE_FILL[ch]) rects.push(h("rect", { key: x + "-" + y, x: x, y: y, width: 1, height: 1, style: { fill: SPRITE_FILL[ch] } })); } });
    return h("svg", { className: cx("th-sprite", p.className), viewBox: "0 0 12 12", width: size, height: size, shapeRendering: "crispEdges", role: p.label ? "img" : undefined, "aria-label": p.label, "aria-hidden": p.label ? undefined : "true" }, rects);
  }
  PixelSprite.names = Object.keys(SPRITES);
  PixelSprite.maps = SPRITES;
  PixelSprite.fills = SPRITE_FILL;

  /* Export a rendered Wash as a standalone SVG string (colours resolved for its current theme). */
  function exportWashSVG(el, size) {
    var v = el.getAttribute("data-variant") || "dawn", seed = +(el.getAttribute("data-seed") || 7), r = resolvedWash(el, v);
    var w = (size && size.width) || 1600, ht = (size && size.height) || 1000;
    return washSvg({ uid: "wx" + seed, seed: seed, c: r.c, blend: r.blend, bloom: r.bloom, body: r.body, halo: r.halo, rim: r.rim, granule: r.granule, width: w, height: ht, ground: r.ground });
  }

  /* ---------- surfaceFor: field | accent | flat (rules in the "When to use a gradient" section) ---------- */
  var TYPE_MOMENTS = ["quote", "statement"];
  var MOMENTS = ["hero", "title", "section", "closing", "figure", "share", "og", "cover", "announcement"];
  var WORKSPACES = ["dashboard", "tool", "table", "form", "chart", "paper", "abstract", "evidence", "results", "error", "empty", "settings"];
  var FLAT_MEDIA = ["print-bw", "email", "form", "official", "scan"];
  var VARIANT_BY_SUBJECT = { writing: "dawn", nature: "canopy", game: "dusk", tool: "canopy", time: "lagoon", personal: "dawn", talk: "dawn", portfolio: "dawn", research: "lagoon", health: "lagoon", clinical: "lagoon", medicine: "lagoon", robotics: "canopy", biology: "canopy", making: "canopy", competition: "canopy", launch: "dusk", release: "dusk", announcement: "dusk" };
  var FINISH_BY_SUBJECT = { personal: "watercolor", writing: "watercolor", portfolio: "watercolor", biology: "watercolor", nature: "watercolor", robotics: "pixel", making: "pixel", competition: "pixel", game: "pixel", tool: "pixel", time: "pixel" };
  var SERIOUS = ["clinical", "medicine", "health"];
  var COMMS = ["announcement", "email", "newsletter", "poster", "share", "og", "social", "invite", "launch", "release"];
  var PAPER_SUBJECTS = ["personal", "writing", "portfolio", "biology", "nature"];
  function surfaceFor(o) {
    o = o || {};
    var role = o.role || "page";
    var variant = o.variant || VARIANT_BY_SUBJECT[o.subject] || "lagoon";
    var subj = o.subject;
    var serious = SERIOUS.indexOf(subj) >= 0;
    var finish = o.finish || FINISH_BY_SUBJECT[subj] || "mesh";
    var finishNote = "";
    if (serious && finish !== "mesh") { finishNote = " Clinical subject: mesh finish, not " + finish + "."; finish = "mesh"; }
    function out(surface, reason) {
      var isField = surface === "field";
      var texture = isField ? (o.pixelate || finish === "pixel" ? null : finish === "watercolor" ? "paper" : "grain")
        : (WORKSPACES.indexOf(role) < 0 && o.tone !== "sombre" && PAPER_SUBJECTS.indexOf(subj) >= 0 ? "paper" : null);
      var comms = o.communication || COMMS.indexOf(role) >= 0 || COMMS.indexOf(subj) >= 0;
      var accent = surface === "flat" ? null : (comms ? "dots" : (surface === "accent" ? "line" : null));
      if (o.texture !== undefined && surface !== "flat") texture = o.texture;
      return { surface: surface, variant: surface === "flat" ? null : variant, finish: isField ? finish : null, pixelate: isField && !serious && o.pixelate ? o.pixelate : null, texture: texture, accent: accent, reason: reason + (isField ? finishNote : "") };
    }
    if (o.tone === "sombre") return out("flat", "Sombre content: no gradient.");
    if (FLAT_MEDIA.indexOf(o.medium) >= 0) return out("flat", "Medium '" + o.medium + "' cannot carry a gradient.");
    if (WORKSPACES.indexOf(role) >= 0) {
      return o.partOfSet || o.headlineProgress ? out("accent", "Workspace or data surface: flat, with one gradient accent for continuity.") : out("flat", "Workspace or data surface: flat.");
    }
    if (TYPE_MOMENTS.indexOf(role) >= 0) return out(o.partOfSet ? "accent" : "flat", "Typographic moment: the words carry it, a field would compete." + (o.partOfSet ? " One rule for continuity." : ""));
    var isMoment = MOMENTS.indexOf(role) >= 0;
    var words = o.words == null ? 0 : o.words;
    if (isMoment && !o.hasData && words <= 25 && !o.fieldAlreadyInView) return out("field", "A moment with few large words and nothing to read precisely.");
    if (o.partOfSet || o.headlineProgress) return out("accent", isMoment ? "Moment fails the field test (" + (o.hasData ? "has data" : words > 25 ? "too many words" : "another field in view") + "): accent only." : "Flat page in a set that has a field elsewhere: one accent.");
    return out("flat", "No reason for a gradient.");
  }

  /* ---------- Canvas: fixed-size artboard scaled to fit ---------- */
  function Canvas(p) {
    var w = p.width, ht = p.height, s = p.scale || 1;
    return h("div", { className: "th-canvas-frame", style: { width: w * s, height: ht * s } },
      h("div", { className: cx("th-canvas", p.className), "data-theme": p.theme, style: { width: w, height: ht, transform: "scale(" + s + ")" } }, p.children));
  }
  function Field(p, children) {
    var common = { variant: p.variant, flat: true, className: "th-fill", seed: p.seed, texture: p.texture, pixelate: p.pixelate };
    var art = p.finish === "watercolor" ? h(Wash, common, children)
      : p.finish === "pixel" ? h(PixelField, Object.assign({}, common, { cell: p.cell || p.pixelate || 24 }), children)
      : h(GradientField, Object.assign({}, common, { grain: p.grain }), children);
    return art;
  }
  function cornerDots(p, w) {
    if (!p.dots) return null;
    var corners = p.dots === "both" ? ["top-right", "bottom-left"] : [p.dots === true ? "top-right" : p.dots];
    return h(DotGradient, { key: "dots", shape: "corner", corner: corners, reach: corners.length > 1 ? [0.8, 0.4] : [0.8], pitch: p.dotPitch || Math.round(w / 30), tone: p.dotTone || "ember", variant: p.variant, style: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 } });
  }
  /* A canvas ground: a field (mesh / watercolor / pixel) or the flat page ground. */
  function Ground(p, children) {
    if (p.surface === "flat") return h("div", { className: "th-fill th-flatground th-textured" }, p.texture && p.texture !== "none" ? h(Texture, { kind: p.texture, strength: "low" }) : null, children);
    return Field(p, children);
  }

  /* ---------- Slide (1920 x 1080) ---------- */
  var SLIDE_ROLE = { title: "title", section: "section", figure: "figure", closing: "closing", statement: "statement", quote: "quote", evidence: "evidence" };
  function Slide(p) {
    var kind = p.kind || "title";
    var decided = surfaceFor({ role: SLIDE_ROLE[kind], words: kind === "figure" ? 6 : 10, partOfSet: true, variant: p.variant, tone: p.tone });
    var surface = p.surface || decided.surface;
    var foot = h("div", { className: "th-slide-foot" },
      h(Wordmark, { size: "sm" }),
      h("span", { className: "th-slide-meta" }, p.footer || ""),
      p.page != null ? h("span", { className: "th-slide-meta" }, String(p.page).padStart(2, "0")) : null);
    var body;
    if (kind === "title" || kind === "closing") {
      body = h("div", { className: "th-slide-main th-slide-bottom" },
        p.eyebrow ? h("p", { className: "th-eyebrow th-on" }, p.eyebrow) : null,
        h("h1", { className: "th-slide-display" }, p.title),
        p.subtitle ? h("p", { className: "th-slide-lead" }, p.subtitle) : null);
    } else if (kind === "section") {
      body = h("div", { className: "th-slide-main th-slide-bottom" },
        h("p", { className: "th-slide-index" }, p.index || "01"),
        h("h2", { className: "th-slide-headline" }, p.title));
    } else if (kind === "figure") {
      body = h("div", { className: "th-slide-main th-slide-center" },
        p.eyebrow ? h("p", { className: "th-eyebrow th-on" }, p.eyebrow) : null,
        h(KeyFigure, { value: p.figure, unit: p.unit, label: p.label, note: p.note, estimate: p.estimate, className: "th-slide-figure" }));
    } else if (kind === "quote" || kind === "statement") {
      body = h("div", { className: "th-slide-main th-slide-center" },
        h(GradientRule, { variant: decided.variant || p.variant, weight: "bold", style: { width: 160 } }),
        h("blockquote", { className: kind === "quote" ? "th-slide-quote" : "th-slide-statement" }, p.title),
        p.subtitle ? h("p", { className: "th-slide-cite" }, p.subtitle) : null);
    } else {
      var rows = p.rows || [];
      body = h("div", { className: "th-slide-main" },
        h(GradientRule, { variant: decided.variant || p.variant, style: { width: 160 } }),
        p.eyebrow ? h("p", { className: "th-eyebrow", "data-tone": "action", style: { marginTop: 32 } }, p.eyebrow) : null,
        h("h2", { className: "th-slide-title" }, p.title),
        h("table", { className: "th-slide-table" },
          h("tbody", null, rows.map(function (r, i) {
            return h("tr", { key: i }, r.map(function (c, j) { return h(i === 0 ? "th" : "td", { key: j }, c); }));
          }))),
        p.note ? h("p", { className: "th-slide-source" }, p.note) : null);
    }
    var inner = [body, foot];
    var content = surface === "field"
      ? Field(p, h("div", { className: "th-slide-inner" }, cornerDots(p, 1920), inner))
      : h("div", { className: "th-slide-inner th-slide-flat" }, cornerDots(p, 1920), inner);
    return h(Canvas, { width: 1920, height: 1080, scale: p.scale, theme: p.theme, className: "th-slide" }, content);
  }

  /* ---------- ShareCard (1080 x 1350) ---------- */
  function ShareCard(p) {
    var foot = h("div", { className: "th-share-foot" }, h(Wordmark, { size: "md" }), h("span", { className: "th-slide-meta" }, p.url || "thanakorn.site"));
    var head = h("div", { className: "th-share-head" }, h(Wordmark, { size: "md" }), p.page ? h("span", { className: "th-slide-meta" }, p.page) : null);
    var body = p.children
      ? h("div", { className: "th-share-inner th-share-free" }, cornerDots(p, 1080), head, h("div", { className: "th-share-body" }, p.children))
      : h("div", { className: "th-share-inner" }, cornerDots(p, 1080),
        h("p", { className: "th-eyebrow th-on th-share-eyebrow" }, p.eyebrow || ""),
        h("h2", { className: "th-share-title" }, p.title),
        p.figure != null ? h(KeyFigure, { value: p.figure, unit: p.unit, label: p.label, note: p.note, estimate: p.estimate, size: "lg", className: "th-share-figure" }) : null,
        foot);
    return h(Canvas, { width: 1080, height: p.height || 1350, scale: p.scale, theme: p.theme, className: "th-share" }, Ground(p, body));
  }

  /* ---------- OgImage (1200 x 630) ---------- */
  function OgImage(p) {
    return h(Canvas, { width: 1200, height: 630, scale: p.scale, theme: p.theme, className: "th-og" },
      Ground(p, h("div", { className: "th-og-inner" }, cornerDots(p, 1200),
        h("p", { className: "th-eyebrow th-on" }, p.eyebrow || ""),
        h("h2", { className: "th-og-title" }, p.title),
        h("div", { className: "th-share-foot" }, h(Wordmark, { size: "md" }), h("span", { className: "th-slide-meta" }, p.url || "thanakorn.site")))));
  }

  /* ---------- Masthead (documents and pages: flat + accent rule, or a short field band) ---------- */
  function Masthead(p) {
    var rest = omit(p, ["eyebrow", "title", "dek", "meta", "variant", "band", "accent", "finish", "texture", "pixelate", "seed", "className"]);
    rest.className = cx("th-masthead", p.className);
    var text = [
      p.eyebrow ? h("p", { key: "e", className: "th-eyebrow", "data-tone": p.band ? undefined : "action" }, p.eyebrow) : null,
      h("h1", { key: "t", className: "th-masthead-title" }, p.title),
      p.dek ? h("p", { key: "d", className: "th-masthead-dek" }, p.dek) : null,
      p.meta ? h("p", { key: "m", className: "th-masthead-meta" }, p.meta) : null
    ];
    if (p.band) {
      var bp = { variant: p.variant, className: "th-masthead-band", texture: p.texture, pixelate: p.pixelate, seed: p.seed };
      return h("header", rest, p.finish === "watercolor" ? h(Wash, bp, text) : p.finish === "pixel" ? h(PixelField, bp, text) : h(GradientField, bp, text));
    }
    return h("header", rest, h("div", { className: "th-masthead-flat" }, text), h(GradientRule, { variant: p.variant || "lagoon", look: p.accent === "dots" ? "dots" : "line" }));
  }

  window.Thanakorn = {
    Wordmark: Wordmark, Button: Button, Badge: Badge, Card: Card,
    GradientField: GradientField, KeyFigure: KeyFigure, DotGrid: DotGrid,
    ProgressBar: ProgressBar, GradientRule: GradientRule,
    Slide: Slide, ShareCard: ShareCard, OgImage: OgImage, Masthead: Masthead,
    Wash: Wash, PixelField: PixelField, DotGradient: DotGradient, DotScale: DotScale, Texture: Texture, Contours: Contours, PixelSprite: PixelSprite,
    surfaceFor: surfaceFor, exportWashSVG: exportWashSVG
  };
})();
