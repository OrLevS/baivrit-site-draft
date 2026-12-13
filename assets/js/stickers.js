/* Homepage hero: letters of the slogan turn into paper stickers.
   Adapted from MotionSites "sticker-type" (Second Brain/library/motionsites/sticker-type):
   sprite maths, loading ring + counter, fly-in hand-off, spring, lens mode, click-to-stick, idle ghost pointer.
   Sticker sheets generated with Higgsfield (gpt_image_2_6), 2026-11-25. */
(function () {
  "use strict";
  var hero = document.querySelector(".hs");
  if (!hero) return;

  var SHEET = 1024;
  var SHEETS = { A: "assets/img/stickers-a.webp", B: "assets/img/stickers-b.webp" };
  // [sheet, x, y, w, h, caption]
  var THINGS = [
    ["A", 13, 75, 349, 230, "קבוצות קריאה"],
    ["A", 39, 347, 272, 318, "שאלות פתוחות"],
    ["A", 719, 721, 274, 256, "מותר לשאול"],
    ["A", 31, 712, 255, 289, "חוקרים צעירים"],
    ["A", 411, 15, 224, 302, "אוריינות מדעית"],
    ["A", 746, 26, 230, 281, "ניסויים ושאלות"],
    ["A", 395, 370, 243, 302, "צומחים יחד"],
    ["A", 338, 726, 337, 250, "תיאטרון"],
    ["B", 35, 11, 264, 317, "כלבנות טיפולית"],
    ["B", 370, 30, 283, 282, "ספורט בלרנר"],
    ["B", 717, 12, 268, 319, "גלישת גלים"],
    ["B", 30, 359, 275, 296, "שער לרפואה"],
    ["B", 342, 368, 309, 289, "אומנות בקמפוס"],
    ["B", 695, 380, 322, 259, "נגרות"],
    ["B", 17, 697, 323, 293, "גינון"],
    ["B", 366, 706, 291, 283, "לאהוב אדם"],
    ["B", 695, 669, 307, 331, "הדפסה בתלת־ממד"]
  ];
  var N = THINGS.length;

  function sprite(el, i) {
    var t = THINGS[((i % N) + N) % N];
    var S = Math.max(t[3], t[4]) * 1.04, cx = t[1] + t[3] / 2, cy = t[2] + t[4] / 2;
    el.style.backgroundImage = "url(" + SHEETS[t[0]] + ")";
    el.style.backgroundSize = (SHEET / S * 100) + "% " + (SHEET / S * 100) + "%";
    el.style.backgroundPosition = ((cx - S / 2) / (SHEET - S) * 100) + "% " + ((cy - S / 2) / (SHEET - S) * 100) + "%";
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var h1 = hero.querySelector(".hs-name");
  var LINES = [["לאהוב", "דעת,"], ["לאהוב", "אדם"]];
  var slots = [];
  LINES.forEach(function (line) {
    var lineEl = document.createElement("span");
    lineEl.className = "hs-line";
    lineEl.setAttribute("aria-hidden", "true");
    line.forEach(function (word) {
      var w = document.createElement("span");
      w.className = "hs-word";
      Array.from(word).forEach(function (ch) {
        if (ch === ",") { var c = document.createElement("span"); c.className = "hs-comma"; c.textContent = ","; w.appendChild(c); return; }
        var s = document.createElement("span"); s.className = "hs-slot";
        var g = document.createElement("span"); g.className = "hs-glyph"; g.textContent = ch;
        var o = document.createElement("span"); o.className = "hs-obj";
        s.appendChild(g); s.appendChild(o); w.appendChild(s);
        slots.push({ el: s, g: g, o: o, home: slots.length, a: 0, v: 0, rot: 0, lift: 0, stuck: false, tilt: 0,
          cx: 0, cy: 0, fly: null, hidden: true, last: "", lastG: "" });
      });
      lineEl.appendChild(w);
    });
    h1.appendChild(lineEl);
  });
  slots.forEach(function (s) { sprite(s.o, s.home); });

  if (window.matchMedia("(hover: none)").matches) {
    var hint = hero.querySelector(".hs-hint");
    if (hint) hint.textContent = "געו באותיות · כל אות היא מדבקה";
  }
  var caption = hero.querySelector(".hs-caption");
  var loader = hero.querySelector(".hs-loader");
  var ring = hero.querySelector(".hs-ring");
  var countEl = hero.querySelector(".hs-count");
  var ringItems = [];
  function buildRing() {
    ring.innerHTML = ""; ringItems = [];
    for (var i = 0; i < N; i++) {
      var it = document.createElement("span"); it.className = "hs-ring-item";
      var inner = document.createElement("span"); inner.className = "hs-ring-inner";
      var st = document.createElement("span"); st.className = "hs-ring-sticker"; sprite(st, i);
      inner.appendChild(st); it.appendChild(inner); ring.appendChild(it);
      ringItems.push({ el: it, st: st, a: i / N * 360 });
    }
  }
  buildRing();

  /* ---------- layout ---------- */
  var fs = 100, stale = true;
  function measure() {
    h1.style.fontSize = "";
    var hr = hero.getBoundingClientRect();
    fs = parseFloat(getComputedStyle(h1).fontSize);
    var maxW = hero.clientWidth - 32, widest = 0;
    h1.querySelectorAll(".hs-line").forEach(function (l) { widest = Math.max(widest, l.getBoundingClientRect().width); });
    if (widest > maxW) { fs = Math.max(28, fs * maxW / widest); h1.style.fontSize = fs + "px"; }
    slots.forEach(function (s) {
      var r = s.el.getBoundingClientRect();
      s.cx = r.left - hr.left + r.width / 2;
      s.cy = r.top - hr.top + r.height * 0.52;
    });
    stale = false;
  }
  window.addEventListener("resize", function () { stale = true; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { stale = true; });

  /* ---------- pointer ---------- */
  var ptr = { x: -9999, y: -9999, t: 0, active: false };
  var lastInput = performance.now();
  hero.addEventListener("pointermove", function (e) {
    var hr = hero.getBoundingClientRect();
    ptr.x = e.clientX - hr.left; ptr.y = e.clientY - hr.top; ptr.t = performance.now(); ptr.active = true; lastInput = ptr.t;
  }, { passive: true });
  hero.addEventListener("pointerleave", function () { ptr.active = false; });
  hero.addEventListener("click", function (e) {
    if (e.target.closest("a, button")) return;
    var hr = hero.getBoundingClientRect(), x = e.clientX - hr.left, y = e.clientY - hr.top, best = null, bd = 1e9;
    slots.forEach(function (s) { var d = Math.hypot(x - s.cx, (y - s.cy) * 0.8); if (d < bd) { bd = d; best = s; } });
    lastInput = performance.now();
    if (best && bd < fs * 0.6) {
      best.stuck = !best.stuck; best.tilt = (Math.random() * 2 - 1) * 13; best.v += 6;
      best.el.classList.toggle("is-stuck", best.stuck);
    }
  });

  /* ---------- loading ---------- */
  var loaded = 0, count = 0, ready = false, started = false, holdUntil = 0;
  var firstVisit = true;
  try { firstVisit = !sessionStorage.getItem("baivrit-intro"); sessionStorage.setItem("baivrit-intro", "1"); } catch (e) {}
  var rate = reduce ? 1000 : (firstVisit ? 72 : 260);
  Object.keys(SHEETS).forEach(function (k) {
    var im = new Image(); im.src = SHEETS[k];
    var done = function () { loaded += THINGS.filter(function (t) { return t[0] === k; }).length; };
    (im.decode ? im.decode() : Promise.resolve()).then(done, done);
  });

  function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function easeIO(q) { return q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; }

  var prev = performance.now(), running = true, clock = 0;
  function frame(now) {
    if (!running) { prev = now; requestAnimationFrame(frame); return; }
    var dt = Math.min(0.05, (now - prev) / 1000); prev = now; clock += dt;
    if (stale) measure();

    // loader
    if (!ready) {
      var p0 = count;
      count = Math.min(loaded / N * 100, count + dt * rate);
      if (count !== p0) {
        countEl.textContent = Math.floor(count);
        var p = count / 100;
        ringItems.forEach(function (it, i) {
          it.el.style.transform = "rotate(" + it.a + "deg) translateY(calc(var(--r) * " + (-0.72 - 0.28 * p) + ")) rotate(" + (-it.a) + "deg)";
          if (count >= (i + 1) * 100 / N - 0.01) it.el.classList.add("in");
        });
      }
      if (count >= 100) {
        if (!holdUntil) holdUntil = now + (reduce || !firstVisit ? 0 : 420);
        if (now >= holdUntil) { ready = true; hero.classList.add("is-ready"); loader.classList.add("out"); }
      }
    }

    // hand-off
    if (ready && !started) {
      started = true; measure();
      var hr = hero.getBoundingClientRect();
      slots.forEach(function (s, o) {
        s.a = 0; s.v = 0;
        var it = ringItems[s.home % N];
        if (reduce) { s.hidden = false; return; }
        var r = it.st.getBoundingClientRect();
        s.fly = {
          fx: r.left - hr.left + r.width / 2 - s.cx, fy: r.top - hr.top + r.height / 2 - s.cy,
          s0: r.width / (0.94 * fs), dir: (r.left - hr.left + r.width / 2) > s.cx ? 1 : -1,
          start: clock + 0.05 + 0.045 * o
        };
        s.fly.end = s.fly.start + 0.8; s.fly.land = s.fly.end + 0.18 + 0.035 * o;
        it.el.style.visibility = "hidden";
      });
    }

    // idle ghost pointer
    var allLanded = started && slots.every(function (s) { return !s.fly; });
    var px = ptr.x, py = ptr.y, active = ptr.active && now - ptr.t < 6000;
    if (!active && allLanded && !reduce && now - lastInput > 2600) {
      var minX = Infinity, maxX = -Infinity, sy = 0;
      slots.forEach(function (s) { minX = Math.min(minX, s.cx); maxX = Math.max(maxX, s.cx); sy += s.cy; });
      var mid = (minX + maxX) / 2, half = (maxX - minX) / 2;
      px = mid + Math.sin(clock * 0.55) * half * 1.05;
      py = sy / slots.length + Math.sin(clock * 1.155) * fs * 0.7;
      active = true;
    }

    var best = null;
    slots.forEach(function (s) {
      var target = 0, rotT = 0, offX = 0, offY = 0, objScale, hiddenObj = false;
      if (s.fly) {
        var f = s.fly;
        if (clock < f.start) { s.hidden = true; }
        else if (clock < f.end) {
          s.hidden = false;
          var q = easeIO((clock - f.start) / (f.end - f.start));
          offX = f.fx * (1 - q); offY = f.fy * (1 - q) - Math.sin(q * Math.PI) * fs * 0.22;
          s.a = f.s0 + (0.78 - f.s0) * q; s.v = 0; s.rot = Math.sin(q * Math.PI) * 18 * f.dir;
          s.flyOff = [offX, offY];
        } else if (clock < f.land) { target = 0.78; s.flyOff = null; }
        else { s.fly = null; }
      }
      if (!s.fly || clock >= s.fly.end) {
        if (s.stuck) { target = 0.86; rotT = s.tilt; }
        else if (active && !s.fly) {
          var d = Math.hypot(px - s.cx, (py - s.cy) * 1.25);
          var i = Math.max(0, Math.min(1, 1 - d / (0.92 * fs)));
          target = 1.12 * smooth(i);
          rotT = -14 * Math.max(-1, Math.min(1, (px - s.cx) / fs)) * i;
        }
        if (!s.fly || clock >= s.fly.end) {
          s.v += ((target - s.a) * 240 - s.v * 19) * Math.min(dt, 0.033);
          s.a += s.v * Math.min(dt, 0.033);
          s.rot += (rotT - s.rot) * Math.min(1, 12 * dt);
        }
      }
      var flying = s.fly && clock >= s.fly.start && clock < s.fly.end;
      var g = s.hidden || flying ? 0 : Math.max(0, Math.min(1.3, 1 - s.a));
      var gs = "scale(" + g.toFixed(3) + ")";
      if (gs !== s.lastG) { s.g.style.transform = gs; s.g.style.opacity = Math.max(0, Math.min(1, g * 1.6)).toFixed(3); s.lastG = gs; }
      objScale = s.hidden ? 0 : Math.max(0, s.a);
      var ox = flying && s.flyOff ? s.flyOff[0] : 0, oy = flying && s.flyOff ? s.flyOff[1] : 0;
      var os = "translate3d(calc(-50% + " + ox.toFixed(1) + "px), calc(-50% + " + oy.toFixed(1) + "px), 0) rotate(" + s.rot.toFixed(2) + "deg) scale(" + objScale.toFixed(3) + ")";
      if (os !== s.last) { s.o.style.transform = os; s.el.style.zIndex = Math.round(20 * Math.max(0, s.a)); s.last = os; }
      if (!flying && objScale > 0.7 && !s.fly && (!best || s.a > best.a)) best = s;
    });

    // caption
    if (best) {
      caption.textContent = THINGS[best.home % N][5];
      caption.style.transform = "translate(" + (best.cx).toFixed(1) + "px," + (best.cy + 0.62 * fs).toFixed(1) + "px) translateX(-50%)";
      caption.dataset.on = "1";
    } else { delete caption.dataset.on; }

    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { running = en[0].isIntersecting; }).observe(hero);
  }
  requestAnimationFrame(frame);
})();
