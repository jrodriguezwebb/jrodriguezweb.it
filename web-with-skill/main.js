(function () {
  "use strict";

  var data = (window.__BRAND__ || {});
  var contact = data.contact || {};
  var web3forms = data.web3forms || {};
  var analytics = data.analytics || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Analytics + Web3Forms helpers ──────────────────────── */
  function track(event, params) {
    var payload = Object.assign({ event: event }, params || {});
    try { (window.dataLayer = window.dataLayer || []).push(payload); } catch (_) {}
    if (typeof window.gtag === "function") window.gtag("event", event, params || {});
  }
  function web3formsReady() {
    return !!(web3forms.accessKey && String(web3forms.accessKey).length > 10);
  }
  function sendToWeb3Forms(fields) {
    var body = Object.assign({
      access_key: web3forms.accessKey,
      subject: web3forms.subject || "Nuevo pedido desde la web",
      from_name: "Alimentos Totuma · Web",
      botcheck: false
    }, fields || {});
    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().then(function (j) { return { ok: !!(r.ok && j && j.success), data: j }; });
    }).catch(function () { return { ok: false }; });
  }
  function initAnalytics() {
    if (window.__analyticsLoaded) return;
    var gtm = analytics.gtmId, ga4 = analytics.ga4Id;
    if (gtm) {
      window.__analyticsLoaded = true;
      (function (w, d, s, l, i) {
        w[l] = w[l] || []; w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
        var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l !== "dataLayer" ? "&l=" + l : "";
        j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, "script", "dataLayer", gtm);
    } else if (ga4) {
      window.__analyticsLoaded = true;
      var s = document.createElement("script");
      s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ga4;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", ga4);
    }
  }

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var escHTML = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  };
  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "] failed:", e); }
  }

  /* ── Sticky nav ─────────────────────────────────────────── */
  function initNav() {
    var nav = $("[data-nav]");
    if (!nav) return;
    var hero = $(".hero");
    var threshold = 80;
    var compute = function () {
      threshold = hero ? Math.max(80, hero.offsetHeight - 90) : 80;
    };
    var on = function () {
      if (window.scrollY > threshold) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    };
    compute();
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", function () { compute(); on(); });
  }

  /* ── Mobile menu ────────────────────────────────────────── */
  function initMobileNav() {
    var toggle = $("[data-nav-toggle]");
    var menu = $("[data-nav-mobile]");
    if (!toggle || !menu) return;
    var setOpen = function (open) {
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    };
    toggle.addEventListener("click", function () {
      setOpen(menu.getAttribute("aria-hidden") === "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ── Reveals on scroll ──────────────────────────────────── */
  function initReveals() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-revealed"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-revealed");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });
    els.forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      $$("[data-reveal]:not(.is-revealed)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-revealed");
      });
    }, 6000);
  }

  /* ── Split text (signature) ─────────────────────────────── */
  function splitWords(el) {
    el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
    var wrapWords = function (text) {
      return text.split(/(\s+)/).map(function (w) {
        return /^\s+$/.test(w) ? w : '<span class="split-word" aria-hidden="true">' + escHTML(w) + "</span>";
      }).join("");
    };
    var html = Array.prototype.slice.call(el.childNodes).map(function (node) {
      if (node.nodeType === 3) return wrapWords(node.textContent);
      if (node.nodeName === "BR") return "<br>";
      if (node.nodeType === 1) {
        var tag = node.tagName.toLowerCase();
        return "<" + tag + ">" + wrapWords(node.textContent) + "</" + tag + ">";
      }
      return "";
    }).join("");
    el.innerHTML = html;
    return el.querySelectorAll(".split-word");
  }

  function initSplitText() {
    var targets = $$("[data-split]");
    if (!targets.length) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    targets.forEach(function (el) {
      var parts = splitWords(el);
      gsap.set(parts, { y: 26, opacity: 0 });
      gsap.to(parts, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.045, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });
  }

  /* ── Vídeo del hero ─────────────────────────────────────── */
  /* Sólo se reproduce mientras el hero está en pantalla y la pestaña visible:
     así no decodifica vídeo mientras se lee el catálogo. */
  function initHeroVideo() {
    var v = $(".hero-bg video");
    if (!v) return;
    /* Con movimiento reducido se queda el póster, sin vídeo en marcha. */
    if (reduced) { v.removeAttribute("autoplay"); v.pause(); return; }
    v.muted = true;
    var inView = true;
    function sync() {
      if (inView && !document.hidden) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else if (!v.paused) {
        v.pause();
      }
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.01 }).observe(v);
    }
    document.addEventListener("visibilitychange", sync);
    v.addEventListener("canplay", sync);
    sync();
  }

  /* ── Hero parallax ──────────────────────────────────────── */
  function initHeroParallax() {
    if (reduced || !window.gsap || !window.ScrollTrigger) return;
    var bg = $(".hero-bg");
    if (!bg) return;
    gsap.to(bg, {
      yPercent: 18, scale: 1.12, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ── Marquee ────────────────────────────────────────────── */
  function initMarquee() {
    if (!window.gsap) return;
    $$("[data-marquee]").forEach(function (track) {
      var setHTML = track.innerHTML;
      var guard = 0;
      // repeat the list until one pass is at least as wide as the viewport,
      // so the loop never shows two copies side by side
      while (track.scrollWidth < window.innerWidth && guard < 10) {
        track.innerHTML += setHTML;
        guard++;
      }
      var clone = track.cloneNode(true);
      clone.removeAttribute("data-marquee");
      track.parentNode.appendChild(clone);
      var distance = track.scrollWidth;
      if (distance <= 0) return;
      var speed = 70;
      gsap.to([track, clone], {
        x: -distance, duration: distance / speed, ease: "none", repeat: -1,
        modifiers: { x: gsap.utils.unitize(function (x) { return parseFloat(x) % distance; }) }
      });
    });
  }

  /* ── Card tilt + halo ───────────────────────────────────── */
  function initTilt() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    $$("[data-tilt]").forEach(function (card) {
      var MAX = 6;
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        tx = -py * MAX; ty = px * MAX;
        card.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
        if (!raf) raf = requestAnimationFrame(loop);
      });
      card.addEventListener("mouseleave", function () {
        tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop);
      });
      function loop() {
        cx += (tx - cx) * 0.15; cy += (ty - cy) * 0.15;
        var fig = card.querySelector(".cat-figure");
        if (fig) fig.style.transform = "perspective(900px) rotateX(" + cx.toFixed(2) + "deg) rotateY(" + cy.toFixed(2) + "deg)";
        raf = (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) ? requestAnimationFrame(loop) : null;
      }
    });
  }

  /* ── Smooth anchors (native) ────────────────────────────── */
  function initSmoothAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: reduced ? "auto" : "smooth"
      });
    });
  }

  /* ── Back to top ────────────────────────────────────────── */
  function initToTop() {
    var btn = $("[data-to-top]");
    var fab = $("[data-wa-fab]");
    if (!btn && !fab) return;
    var els = [btn, fab].filter(Boolean);
    var on = function () {
      var show = window.scrollY > window.innerHeight * 0.8;
      els.forEach(function (el) { el.classList.toggle("is-visible", show); });
    };
    if (btn) btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    on();
  }

  /* ── Smoke / vapor de horno ───────────────────────────────
     Vapor de verdad, no burbujas. Cada voluta viaja dentro de un campo de
     velocidades sin divergencia (curl de un ruido) que la arremolina, la
     flotación se apaga según se enfría el vapor y la columna se ensancha y
     se disuelve al subir. Contra fondos oscuros el vapor se ilumina (blanco
     aditivo); contra fondos claros queda una bruma cálida muy tenue, que es
     justo lo que hace la luz al atravesar vapor real.
     Se dibuja a media resolución y se escala por CSS: suave y barato. */
  function initSmoke() {
    if (reduced) return;
    var canvas = document.createElement("canvas");
    canvas.className = "smoke-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) { canvas.parentNode.removeChild(canvas); return; }
    /* La densidad se pinta en un lienzo pequeño y luego se estira: al
       interpolar, las volutas se funden en vapor continuo en vez de verse
       como bolitas sueltas (y cuesta bastante menos rellenar píxeles). */
    var buf = document.createElement("canvas");
    var bctx = buf.getContext("2d");
    if (!bctx) { canvas.parentNode.removeChild(canvas); return; }

    /* ── Ruido de valor 3D (barato y determinista) ── */
    function hash3(i, j, k) {
      var n = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 1274126177);
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      n ^= n >>> 16;
      return (n >>> 0) / 4294967296;
    }
    function smoothstep(e0, e1, x) {
      var t = (x - e0) / (e1 - e0);
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      return t * t * (3 - 2 * t);
    }
    function noise3(x, y, z) {
      var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
      var u = smoothstep(0, 1, x - xi), v = smoothstep(0, 1, y - yi), w = smoothstep(0, 1, z - zi);
      var c000 = hash3(xi, yi, zi), c100 = hash3(xi + 1, yi, zi);
      var c010 = hash3(xi, yi + 1, zi), c110 = hash3(xi + 1, yi + 1, zi);
      var c001 = hash3(xi, yi, zi + 1), c101 = hash3(xi + 1, yi, zi + 1);
      var c011 = hash3(xi, yi + 1, zi + 1), c111 = hash3(xi + 1, yi + 1, zi + 1);
      var x00 = c000 + (c100 - c000) * u, x10 = c010 + (c110 - c010) * u;
      var x01 = c001 + (c101 - c001) * u, x11 = c011 + (c111 - c011) * u;
      var y0 = x00 + (x10 - x00) * v, y1 = x01 + (x11 - x01) * v;
      return y0 + (y1 - y0) * w;
    }
    function fbm(x, y, z, oct) {
      var s = 0, amp = 0.5, f = 1, norm = 0, n;
      for (n = 0; n < oct; n++) {
        s += amp * noise3(x * f, y * f, z * f);
        norm += amp; amp *= 0.5; f *= 2.03;
      }
      return s / norm;
    }

    /* ── Voluta: una masa blanda de contorno irregular. La forma compleja
       no la pone cada voluta (se verían bolitas), la pone el conjunto: muchas
       masas simples solapadas y arremolinadas. ── */
    var SPR = 128, NSPR = 6;
    function makeSprite(idx, rgb) {
      var c = document.createElement("canvas");
      c.width = SPR; c.height = SPR;
      var g = c.getContext("2d");
      if (!g) return c;
      var rnd = function (k) { return hash3(idx * 17 + 3, k * 91 + 7, 5); };
      var ang = rnd(1) * 6.283, dist = 0.1 + rnd(2) * 0.16;
      var bx = Math.cos(ang) * dist, by = Math.sin(ang) * dist;
      var br = 0.34 + rnd(3) * 0.22, bw = 0.28 + rnd(4) * 0.3;
      var s1 = idx * 3.7, s2 = idx * 5.3;
      var img = g.createImageData(SPR, SPR);
      var d = img.data, half = SPR / 2;
      for (var y = 0; y < SPR; y++) {
        for (var x = 0; x < SPR; x++) {
          var nx = (x - half) / half, ny = (y - half) / half;
          var o = (y * SPR + x) * 4;
          var r = Math.sqrt(nx * nx + ny * ny);
          if (r > 1.3) { d[o + 3] = 0; continue; }
          /* masa principal: el contorno lo ondula un ruido suave */
          var e1 = 0.76 * (0.74 + 0.42 * fbm(nx * 1.5 + s1, ny * 1.5 + s1, s1, 2)
            + 0.14 * fbm(nx * 2.6 + s1 * 3, ny * 2.6 + s1 * 2, s1 + 4.4, 2));
          var q1 = r / e1;
          var a = Math.exp(-q1 * q1 * 1.15) * (1 - smoothstep(0.55, 1.05, q1));
          /* bulto secundario pegado al centro, sólo para romper la simetría */
          var dx = nx - bx, dy = ny - by;
          var rr = Math.sqrt(dx * dx + dy * dy);
          var e2 = br * (0.8 + 0.4 * fbm(dx * 2 + s2, dy * 2 + s2, s2, 2));
          var q2 = rr / e2;
          var b2 = Math.exp(-q2 * q2 * 1.3) * (1 - smoothstep(0.5, 1.05, q2)) * bw;
          a = 1 - (1 - a) * (1 - b2);
          /* densidad interior muy suave: los pliegues salen del solape */
          a *= 0.8 + 0.32 * fbm(nx * 0.9 + s1 * 2, ny * 0.9 + s1 * 3, 1.7, 2);
          if (a > 1) a = 1;
          if (a < 0.004) a = 0;
          d[o] = rgb[0]; d[o + 1] = rgb[1]; d[o + 2] = rgb[2];
          d[o + 3] = (a * 255) | 0;
        }
      }
      g.putImageData(img, 0, 0);
      return c;
    }
    var spritesDark = [], spritesLight = [], i;
    for (i = 0; i < NSPR; i++) {
      spritesDark.push(makeSprite(i + 1, [255, 251, 244]));
      spritesLight.push(makeSprite(i + 1, [146, 133, 114]));
    }

    /* ── Constantes de la simulación ── */
    var RS = 0;           /* resolución del lienzo (se fija en resize) */
    var BS = 0.34;        /* resolución del búfer de densidad */
    var FLOW = 620;       /* fuerza del campo de velocidades */
    var FMAX = 130;       /* tope del campo (evita latigazos) */
    var BUOY = 165;       /* empuje del vapor caliente */
    var AIRX = 0;         /* deriva del aire: la bruma viaja de lado */
    var DRAG = 1.2;       /* rozamiento con el aire */
    var W = 1, H = 1;

    /* ── Campo de velocidades: curl de un ruido → remolinos de verdad ── */
    var GW = 44, GH = 30, ROWP = GW + 2;
    var pot = new Float32Array(ROWP * (GH + 2));
    var flow = new Float32Array(GW * GH * 2);
    var flowTmp = [0, 0];
    function buildFlow(z) {
      var ii, jj, p, o;
      for (jj = 0; jj <= GH + 1; jj++) {
        for (ii = 0; ii <= GW + 1; ii++) {
          pot[jj * ROWP + ii] = fbm(ii / GW * 15, jj / GH * 12, z, 3);
        }
      }
      for (jj = 0; jj < GH; jj++) {
        for (ii = 0; ii < GW; ii++) {
          p = (jj + 1) * ROWP + (ii + 1);
          var dx = (pot[p + 1] - pot[p - 1]) * 0.5 * FLOW;
          var dy = (pot[p + ROWP] - pot[p - ROWP]) * 0.5 * FLOW;
          if (dx > FMAX) dx = FMAX; else if (dx < -FMAX) dx = -FMAX;
          if (dy > FMAX) dy = FMAX; else if (dy < -FMAX) dy = -FMAX;
          o = (jj * GW + ii) * 2;
          flow[o] = dy;
          flow[o + 1] = -dx;
        }
      }
    }
    function sampleFlow(x, y, out) {
      var gx = x / W * GW - 0.5, gy = y / H * GH - 0.5;
      if (gx < 0) gx = 0; else if (gx > GW - 1.001) gx = GW - 1.001;
      if (gy < 0) gy = 0; else if (gy > GH - 1.001) gy = GH - 1.001;
      var i0 = gx | 0, j0 = gy | 0, fx = gx - i0, fy = gy - j0;
      var o00 = (j0 * GW + i0) * 2, o10 = o00 + 2;
      var o01 = o00 + GW * 2, o11 = o01 + 2;
      var a = flow[o00] + (flow[o10] - flow[o00]) * fx;
      var b = flow[o01] + (flow[o11] - flow[o01]) * fx;
      out[0] = a + (b - a) * fy;
      a = flow[o00 + 1] + (flow[o10 + 1] - flow[o00 + 1]) * fx;
      b = flow[o01 + 1] + (flow[o11 + 1] - flow[o01 + 1]) * fx;
      out[1] = a + (b - a) * fy;
    }

    /* ── Fondo: el vapor se ve contra lo oscuro y casi nada contra lo claro ── */
    var ROWS = 28;
    var rowDark = new Float32Array(ROWS);
    var darkEls = $$(".hero, .band--dark, .foot");
    var backdropDirty = true;
    function updateBackdrop() {
      if (!backdropDirty) return;
      backdropDirty = false;
      var n, e, mid, i0, i1;
      for (n = 0; n < ROWS; n++) rowDark[n] = 0;
      for (e = 0; e < darkEls.length; e++) {
        var rc = darkEls[e].getBoundingClientRect();
        if (rc.bottom <= 0 || rc.top >= H) continue;
        i0 = Math.max(0, Math.floor(rc.top / H * ROWS));
        i1 = Math.min(ROWS - 1, Math.ceil(rc.bottom / H * ROWS) - 1);
        for (n = i0; n <= i1; n++) rowDark[n] = 1;
      }
      /* transición suave: el cambio de sección no debe ser un escalón */
      for (n = 1; n < ROWS; n++) {
        mid = rowDark[n];
        rowDark[n] = mid * 0.8 + rowDark[n - 1] * 0.2;
      }
      for (n = ROWS - 2; n >= 0; n--) {
        rowDark[n] = rowDark[n] * 0.8 + rowDark[n + 1] * 0.2;
      }
    }
    function darkAt(y) {
      var f = y / H * ROWS - 0.5;
      if (f <= 0) return rowDark[0];
      if (f >= ROWS - 1) return rowDark[ROWS - 1];
      var i0 = f | 0;
      return rowDark[i0] + (rowDark[i0 + 1] - rowDark[i0]) * (f - i0);
    }

    function resize() {
      W = Math.max(1, window.innerWidth);
      if (!RS) {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        RS = W < 780 ? Math.min(1, 0.8 * dpr) : 0.62;
      }
      H = Math.max(1, window.innerHeight);
      buf.width = Math.max(1, Math.round(W * BS));
      buf.height = Math.max(1, Math.round(H * BS));
      canvas.width = Math.max(1, Math.round(W * RS));
      canvas.height = Math.max(1, Math.round(H * RS));
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(RS, 0, 0, RS, 0, 0);
      backdropDirty = true;
    }
    resize();

    /* ── Focos: el vapor sale de abajo, como de un horno fuera de plano ── */
    var SMALL = W < 780;
    var MAXP = SMALL ? 1000 : 1700;
    var NEM = SMALL ? 7 : 8;      /* turnos de humo: nunca todos a la vez */
    var NVELO = SMALL ? 3 : 3;    /* velo de fondo, siempre encendido */
    /* En pantallas pequeñas el humo se percibe menos (pantalla física diminuta,
       mucha luz ambiente): se le da algo más de cuerpo sólo ahí. */
    var GAIN = SMALL ? 1.2 : 1;
    var emitters = [], puffs = [];
    var density = 1;      /* el ajuste automático la baja si el equipo va justo */
    /* Cada foco se planta en un sitio irregular y con su propia marcha. */
    function placeEmitter(em) {
      em.x0 = Math.random() * W;
      em.x = em.x0;
      /* Repartidos por toda la altura: al scrollear, cualquier banda recibe
         vapor nuevo y ninguna se queda vacía ni se apelotona arriba. */
      em.y = H * (0.55 + Math.random() * 0.4);
      em.vx = (Math.random() - 0.5) * (em.veil ? 8 : 12);
      em.lean = (Math.random() - 0.5) * 26;
      em.phase = Math.random() * 6.283;
      em.wf = 0.06 + Math.random() * 0.16;
      em.wob = W * (0.02 + Math.random() * 0.07);
      em.rate = em.veil ? 0.5 + Math.random() * 0.4 : 0.17 + Math.random() * 0.12;
      em.power = em.veil ? 0.45 + Math.random() * 0.55 : 0.4 + Math.random() * 1.15;
      em.heat = em.veil ? 0.3 + Math.random() * 0.3 : 0.55 + Math.random() * 0.8;
      em.acc = Math.random() * 0.06;
      em.life = 0;
    }
    /* Turnos: el velo nunca se apaga; los jirones salen de uno en uno. */
    function newTurn(em, first) {
      em.on = 10 + Math.random() * 8;                /* segundos soltando vapor */
      em.off = 5 + Math.random() * 5;                /* segundos callado */
      em.life = 0;
      /* Al cargar la página entran en secuencia, uno detrás de otro. */
      em.wait = first ? em.slotPhase * (em.on + em.off)
        : em.off * (0.75 + Math.random() * 0.5);
      placeEmitter(em);
    }
    function spawnEmitter(veil, phase) {
      var em = { veil: !!veil, on: 1e9, off: 0, wait: 0, life: 0, slotPhase: phase || 0 };
      if (veil) placeEmitter(em); else newTurn(em, true);
      return em;
    }
    for (i = 0; i < NEM; i++) emitters.push(spawnEmitter(false, (i + Math.random() * 0.6) / NEM));
    for (i = 0; i < NVELO; i++) emitters.push(spawnEmitter(true));

    function emit(e, env) {
      if (puffs.length >= MAXP) return;
      var heat = e.heat * (0.55 + Math.random() * 1.05);
      var veil = e.veil;
      puffs.push({
        x: e.x + (Math.random() - 0.5) * (veil ? 150 : 76),
        y: e.y + (Math.random() - 0.5) * (veil ? 80 : 26),
        srcX: e.x,
        vx: e.lean * 0.4 + (Math.random() - 0.5) * (veil ? 14 : 30),
        vy: -(veil ? 5 : 14) - Math.random() * (veil ? 14 : 30) * heat,
        age: 0,
        max: veil ? 9.5 + Math.random() * 6 : 6 + Math.random() * 4.2,
        heat: heat,
        r0: veil ? 56 + Math.random() * 56 : 56 + Math.random() * 54,
        grow: veil ? 0.4 + Math.random() * 0.6 : 0.5 + Math.random() * 0.7,
        sx: 0.62 + Math.random() * 0.38,
        sy: 1 + Math.random() * 0.5,
        rot: Math.random() * 6.283,
        spin: (Math.random() - 0.5) * 0.4,
        spr: (Math.random() * NSPR) | 0,
        diff: veil ? 0.06 + Math.random() * 0.12 : 0.14 + Math.random() * 0.3,
        a0: (veil ? 0.01 + Math.random() * 0.014 : 0.042 + Math.random() * 0.05) * env * e.power * GAIN,
        dark: 1, alpha: 0, rx: 0, ry: 0, dead: false
      });
    }

    function stepPuff(u, dt, boost) {
      u.age += dt;
      var life = u.age / u.max;
      sampleFlow(u.x, u.y, flowTmp);
      u.vx += flowTmp[0] * dt;
      u.vy += flowTmp[1] * 0.6 * dt;
      /* flotación: fuerte al salir del horno, se apaga según se enfría */
      u.vy -= (BUOY * Math.exp(-u.age / 2.4) + 36) * u.heat * dt;
      /* difusión turbulenta: la columna se abre y se deshilacha al subir */
      u.vx += (u.x - u.srcX) * u.diff * life * 4 * dt + AIRX * dt;
      var k = Math.exp(-DRAG * dt);
      u.vx *= k; u.vy *= k;
      u.x += u.vx * dt;
      u.y += (u.vy - boost) * dt;

      var fade = u.age < 0.18 ? u.age / 0.18 : 1;
      var env = fade * Math.pow(1 - life, 1.2);
      var r = u.r0 * (1 + u.grow * life);
      var d = darkAt(u.y);
      u.dark = d;
      u.alpha = u.a0 * env * (0.8 + 0.13 * d);
      var smear = 1 + boost * 0.0011;
      u.rx = r * u.sx / (1 + (smear - 1) * 0.35);
      u.ry = r * u.sy * smear;
      u.alpha /= (1 + (smear - 1) * 0.5);
      if (u.age >= u.max || u.y < -u.ry * 1.6 || u.x < -u.rx * 2 ||
        u.x > W + u.rx * 2 ||
        /* sólo se descarta por tenue cuando ya ha terminado de aparecer */
        (u.age > 0.6 && u.alpha < 0.0012)) u.dead = true;
    }

    function simulate(dt, boost, now) {
      var e, u, env;
      AIRX = Math.sin(now * 0.055) * 15 + Math.sin(now * 0.019 + 2.1) * 9;
      /* Al scrollear el aire arrastra más vapor: se emite más, para que siga
         subiendo en vez de quedarse todo pegado arriba. */
      var draft = density * (1 + Math.min(boost, 520) * 0.0065);
      for (e = 0; e < emitters.length; e++) {
        var em = emitters[e];
        if (em.wait > 0) { em.wait -= dt; continue; }
        em.life += dt;
        em.x0 += em.vx * dt;
        if (em.x0 < -80) em.x0 = W + 70; else if (em.x0 > W + 80) em.x0 = -70;
        em.x = em.x0 + Math.sin(em.life * em.wf * 6.283 + em.phase) * em.wob;
        env = Math.min(1, em.life / 2.2, (em.on - em.life) / 3.5);
        if (env > 0) {
          em.acc += dt;
          var step = em.rate / draft;
          while (em.acc >= step) { em.acc -= step; emit(em, env); }
        }
        if (em.life >= em.on) newTurn(em, false);
      }
      for (i = puffs.length - 1; i >= 0; i--) {
        u = puffs[i];
        stepPuff(u, dt, boost);
        if (u.dead) {
          puffs[i] = puffs[puffs.length - 1];
          puffs.pop();
        }
      }
    }

    /* ── Soplido al pulsar ────────────────────────────────────
       El vapor sale del punto exacto donde el usuario hace clic o tap, como
       si destapara algo caliente ahí. Son volutas normales metidas en la
       misma simulación: heredan la turbulencia, el fondo, el scroll y la
       deriva del aire, así que se funden con el resto. ── */
    function burst(x, y) {
      var n = 18, q, ang, spd, heat;
      for (q = 0; q < n; q++) {
        if (puffs.length >= MAXP) return;
        ang = Math.random() * 6.283;
        /* las primeras salen más juntas y las demás se abren en abanico */
        spd = (q < 5 ? 12 : 22 + Math.random() * 62);
        heat = 0.8 + Math.random() * 0.6;
        puffs.push({
          x: x + (Math.random() - 0.5) * 38,
          y: y + (Math.random() - 0.5) * 30,
          srcX: x,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd * 0.62 - (24 + Math.random() * 30),
          age: 0,
          max: 2.6 + Math.random() * 2.6,
          heat: heat,
          r0: 32 + Math.random() * 44,
          grow: 0.8 + Math.random() * 1,
          sx: 0.62 + Math.random() * 0.38,
          sy: 1 + Math.random() * 0.5,
          rot: Math.random() * 6.283,
          spin: (Math.random() - 0.5) * 0.5,
          spr: (Math.random() * NSPR) | 0,
          /* se abre rápido desde el punto: es un golpe de vapor, no una columna */
          diff: 0.5 + Math.random() * 0.8,
          a0: 0.046 + Math.random() * 0.04,
          dark: 1, alpha: 0, rx: 0, ry: 0, dead: false
        });
      }
    }

    function drawPuff(u, spr) {
      var cos = Math.cos(u.rot) * BS, sin = Math.sin(u.rot) * BS;
      bctx.setTransform(cos * u.rx, sin * u.rx, -sin * u.ry, cos * u.ry, u.x * BS, u.y * BS);
      bctx.globalAlpha = u.alpha;
      bctx.drawImage(spr, -1, -1, 2, 2);
    }
    function draw() {
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.clearRect(0, 0, buf.width, buf.height);
      var n, u;
      /* dos pasadas: la bruma sobre fondo claro resta luz, el vapor sobre
         fondo oscuro la suma. Así el humo responde al fondo que tiene detrás */
      bctx.globalCompositeOperation = "source-over";
      for (n = 0; n < puffs.length; n++) {
        u = puffs[n];
        if (u.dark < 0.5) drawPuff(u, spritesLight[u.spr]);
      }
      bctx.globalCompositeOperation = "lighter";
      for (n = 0; n < puffs.length; n++) {
        u = puffs[n];
        if (u.dark >= 0.5) drawPuff(u, spritesDark[u.spr]);
      }
      bctx.globalAlpha = 1;
      bctx.globalCompositeOperation = "source-over";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.imageSmoothingEnabled = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(buf, 0, 0, canvas.width, canvas.height);
    }

    /* ── Arranque en caliente: al cargar la página el humo ya está subiendo ── */
    var t = 0, pre = 0;
    buildFlow(0);
    for (pre = 0; pre < 320; pre++) {
      t += 1 / 60;
      if (pre % 90 === 0) buildFlow(t * 0.09);
      simulate(1 / 60, 0, t);
      updateBackdrop();
    }

    var raf = null, last = performance.now(), lastScroll = window.scrollY;
    var running = true, airflow = 0, flowTick = 0;
    var qTime = 0, qCount = 0, qSteps = 0;
    function frame(now) {
      if (!running) return;
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      t += dt;

      /* el scroll empuja el vapor: entra de golpe y se suelta poco a poco */
      var sy = window.scrollY, dScroll = sy - lastScroll; lastScroll = sy;
      var vel = Math.min(Math.abs(dScroll) / Math.max(dt, 0.001), 4000);
      var target = Math.min(vel * 0.17, 520);
      var k = vel > 15 ? Math.min(1, dt * 16) : Math.min(1, dt * 2.6);
      airflow += (target - airflow) * k;

      /* si el equipo va justo, se baja la calidad en vez de ir a tirones */
      qTime += dt; qCount++;
      if (qCount >= (qSteps ? 150 : 260)) {
        if (qTime / qCount > 0.028 && qSteps < 6) {
          qSteps++;
          RS = Math.max(0.4, RS * 0.85);
          density = Math.max(0.32, density * 0.72);
          MAXP = Math.max(120, Math.round(MAXP * 0.85));
          resize();
        }
        qTime = 0; qCount = 0;
      }

      if (++flowTick % 3 === 0) buildFlow(t * 0.28);
      updateBackdrop();
      simulate(dt, airflow, t);
      draw();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    window.addEventListener("resize", resize, { passive: true });
    /* Clic o tap: sale vapor de ese punto. Se usa "click" (no pointerdown)
       para que un arrastre o un scroll táctil no disparen nada. */
    var lastBurst = 0;
    window.addEventListener("click", function (ev) {
      if (ev.button) return;
      var now = performance.now();
      /* 80 ms de separación: de sobra para una persona, y evita que una
         ráfaga de clics llene la pantalla de golpe */
      if (now - lastBurst < 80) return;
      lastBurst = now;
      burst(ev.clientX, ev.clientY);
    }, { passive: true });
    window.addEventListener("scroll", function () { backdropDirty = true; }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) {
        last = performance.now();
        lastScroll = window.scrollY;
        raf = requestAnimationFrame(frame);
      } else if (raf) cancelAnimationFrame(raf);
    });
  }

  /* ── Contact CTAs ───────────────────────────────────────── */
  function initContact() {
    $$("[data-wa]").forEach(function (a) {
      if (contact.whatsapp) {
        a.href = "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(contact.waMessage || "Hola");
        a.removeAttribute("aria-disabled");
      } else {
        a.setAttribute("aria-disabled", "true");
        a.title = "Configura el número de WhatsApp";
      }
      a.addEventListener("click", function () { track("whatsapp_click", { source: "cta" }); });
    });
    $$("[data-tel]").forEach(function (a) {
      if (contact.phone) { a.href = "tel:" + contact.phone; a.removeAttribute("aria-disabled"); }
      else { a.setAttribute("aria-disabled", "true"); a.title = "Configura el teléfono"; }
      a.addEventListener("click", function () { track("phone_click", { source: "cta" }); });
    });
  }

  /* ── Lead form helpers ──────────────────────────────────── */
  function buildLeadMessage(o) {
    var lines = ["Hola Robert, quiero hacer un pedido."];
    if (o.name) lines.push("Nombre: " + o.name);
    if (o.contact) lines.push("Contacto: " + o.contact);
    if (o.when) lines.push("Para: " + o.when);
    if (o.msg) lines.push("Pedido: " + o.msg);
    return lines.join("\n");
  }
  function openWhatsApp(text) {
    if (!contact.whatsapp) return false;
    var url = "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(text);
    var win = null;
    /* Sin "noopener" en las opciones a propósito: con esa opción window.open
       devuelve siempre null y no se puede saber si el navegador la bloqueó. */
    try { win = window.open(url, "_blank"); } catch (_) {}
    if (win) { try { win.opener = null; } catch (_) {} }
    /* Si la bloqueó (pasa cuando la llamada no es síncrona con el clic),
       navegamos: el pedido tiene que salir sí o sí. */
    else window.location.href = url;
    return true;
  }
  /* La API puede tardar o quedarse colgada: nunca más de 9 s esperando. */
  function withTimeout(promise, ms) {
    return new Promise(function (resolve) {
      var settled = false;
      var timer = setTimeout(function () { if (!settled) { settled = true; resolve({ ok: false }); } }, ms);
      promise.then(function (v) {
        if (!settled) { settled = true; clearTimeout(timer); resolve(v); }
      }, function () {
        if (!settled) { settled = true; clearTimeout(timer); resolve({ ok: false }); }
      });
    });
  }
  function openMail(text) {
    var url = "mailto:" + (contact.email || "") +
      "?subject=" + encodeURIComponent("Pedido desde la web") +
      "&body=" + encodeURIComponent(text);
    window.location.href = url;
    return true;
  }

  function initLeadForm() {
    var form = $("[data-lead-form]");
    if (!form) return;
    var note = $("[data-lead-note]");
    function collect() {
      var f = form.elements;
      return {
        name: (f.name && f.name.value || "").trim(),
        contact: (f.contact && f.contact.value || "").trim(),
        when: (f.when && f.when.value || "").trim(),
        msg: (f.msg && f.msg.value || "").trim()
      };
    }
    function deliver(kind) {
      if (!form.reportValidity()) return;
      var o = collect();
      var text = buildLeadMessage(o);
      if (kind === "email") {
        openMail(text);
        if (note) { note.textContent = "Abriendo tu correo con el pedido…"; note.classList.add("is-ok"); }
        return;
      }
      if (web3formsReady()) {
        form.classList.add("is-sending");
        if (note) { note.textContent = "Enviando tu pedido…"; note.classList.remove("is-ok"); }
        withTimeout(sendToWeb3Forms({ name: o.name, contact: o.contact, when: o.when, message: o.msg, form: "contacto" }), 3500)
          .then(function (res) {
            form.classList.remove("is-sending");
            if (res && res.ok) {
              track("lead_submit", { form: "contacto", via: "web3forms" });
              if (note) { note.textContent = "Gracias. Tu pedido llegó a Totuma y te contactamos para confirmarlo. Enviar no confirma precio ni fecha."; note.classList.add("is-ok"); }
              form.reset();
              return;
            }
            /* Si la web no puede enviarlo (red, CORS, clave caducada), el pedido
               no se pierde: se abre WhatsApp con todo ya escrito. */
            if (openWhatsApp(text)) {
              if (note) { note.textContent = "No hemos podido enviarlo desde la web, así que te abrimos WhatsApp con el pedido ya escrito. Sólo tienes que darle a enviar."; note.classList.add("is-ok"); }
            } else {
              openMail(text);
              if (note) { note.textContent = "Te abrimos el correo con el pedido ya escrito para que lo envíes."; note.classList.add("is-ok"); }
            }
          });
        return;
      }
      if (openWhatsApp(text)) {
        form.classList.add("is-sending");
        if (note) { note.textContent = "Abriendo WhatsApp con tu pedido…"; note.classList.add("is-ok"); }
      } else {
        openMail(text);
        if (note) note.textContent = "Te abrimos el correo para enviar el pedido.";
      }
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); deliver("wa"); });
    var emailBtn = $("[data-lead-email]", form);
    if (emailBtn) emailBtn.addEventListener("click", function () { deliver("email"); });
  }

  /* ── Scroll popup ───────────────────────────────────────── */
  function initPopup() {
    var popup = $("[data-popup]");
    if (!popup) return;
    var KEY = "totuma_popup_v3";
    var stage = 0;
    try { stage = parseInt(sessionStorage.getItem(KEY) || "0", 10) || 0; } catch (_) {}
    if (stage >= 2) return;

    var isOpen = false, lastFocus = null;
    var form = $("[data-popup-form]", popup);
    function setStage(n) {
      if (n > stage) stage = n;
      try { sessionStorage.setItem(KEY, String(stage)); } catch (_) {}
    }

    function open() {
      if (isOpen) return;
      isOpen = true;
      lastFocus = document.activeElement;
      popup.hidden = false;
      document.body.classList.add("no-scroll");
      requestAnimationFrame(function () { popup.classList.add("is-open"); });
      var first = popup.querySelector("input");
      if (first) first.focus();
      track("popup_view", { form: "popup", stage: stage });
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      popup.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      setTimeout(function () { popup.hidden = true; }, 450);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    popup.addEventListener("click", function (e) {
      if (e.target.closest("[data-popup-close]")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) close();
    });
    popup.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || !isOpen) return;
      var f = popup.querySelectorAll("input, button, a[href]");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    function check() {
      if (isOpen) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      var y = window.scrollY;
      if (stage < 1 && y >= max * 0.5) { setStage(1); open(); }
      else if (stage < 2 && y >= max * 0.9) { setStage(2); open(); }
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    setTimeout(check, 500);

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        var name = (form.elements.name.value || "").trim();
        var phone = (form.elements.contact.value || "").trim();
        var text = "Hola Robert, quiero reservar el pan de mañana." +
          (name ? "\nNombre: " + name : "") + (phone ? "\nTeléfono: " + phone : "");
        if (web3formsReady()) {
          withTimeout(sendToWeb3Forms({ name: name, contact: phone, form: "popup", message: "Reserva de pan" }), 3500)
            .then(function (res) {
              if (res && res.ok) { track("lead_submit", { form: "popup", via: "web3forms" }); return; }
              if (!openWhatsApp(text)) openMail(text);
            });
        } else if (!openWhatsApp(text)) {
          openMail(text);
        }
        setStage(2);
        close();
      });
    }
  }

  /* ── Boot ───────────────────────────────────────────────── */
  function boot() {
    safe(initAnalytics, "initAnalytics");
    safe(initNav, "initNav");
    safe(initMobileNav, "initMobileNav");
    safe(initReveals, "initReveals");
    safe(initContact, "initContact");
    safe(initSmoothAnchors, "initSmoothAnchors");
    safe(initLeadForm, "initLeadForm");
    safe(initPopup, "initPopup");
    safe(initToTop, "initToTop");
    safe(initHeroVideo, "initHeroVideo");
    safe(initSmoke, "initSmoke");

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
      safe(initSplitText, "initSplitText");
      safe(initHeroParallax, "initHeroParallax");
      safe(initMarquee, "initMarquee");
    }
    safe(initTilt, "initTilt");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
