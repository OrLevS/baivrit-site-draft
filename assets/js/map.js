/* "How to get here" map. Adapted from MotionSites "halden-stories"
   (Second Brain/library/motionsites/halden-stories): ink-line vector map drawn from real data,
   pulsing dots, a zone list with a sliding marker on a ruler, a spinning text ring on the active spot,
   and coordinates of the active place. Here: OpenStreetMap streets around French Hill and Mount Scopus,
   and walking routes (shortest path over OSM footways and streets) to the school. */
(function () {
  "use strict";
  var host = document.querySelector(".mapx");
  if (!host || !window.MAP_DATA) return;
  var D = window.MAP_DATA, NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PLACES = {
    school: { name: "בית הספר", icon: "school", title: "בעברית · תיכון אוניברסיטאי", text: "בר כוכבא 99, הגבעה הצרפתית, ירושלים.", meta: "כאן לומדים" },
    bus77: { name: "תחנת קו 77", icon: "bus", title: "בר כוכבא / הנח״ל · קו 77", text: "התחנה הקרובה, כדקת הליכה. לכיוון מרכז העיר ומלחה.", meta: "כדקת הליכה" },
    center: { name: "מרכז מסחרי", icon: "bus", title: "מרכז מסחרי / ההגנה", text: "תחנה עם הרבה קווים: 42, 53, 61, 68, 77, 120 ועוד.", meta: "כ־3 דקות הליכה" },
    rail: { name: "הרכבת הקלה", icon: "train", title: "מהרכבת הקלה", text: "כ־10 דקות ברגל, או קו 77 כ־5 דקות ואז דקת הליכה.", meta: "תחנת גבעת המבתר", draftMeta: true },
    campus: { name: "קמפוס הר הצופים", icon: "walk", title: "לאוניברסיטה", text: "הכניסה הראשית להולכי רגל לקמפוס הר הצופים.", meta: "כ־14 דקות הליכה" }
  };
  var ORDER = ["school", "bus77", "center", "rail", "campus"];

  // view window (crop of the generated 1000 × 1074 frame)
  var VX = 196, VY = 186, VW = 604, VH = 664;
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", VX + " " + VY + " " + VW + " " + VH);
  svg.setAttribute("class", "mapx-svg");
  svg.setAttribute("direction", "ltr");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "מפת הגבעה הצרפתית והר הצופים, עם בית הספר, התחנות הקרובות והדרך לקמפוס");

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e); return e;
  }
  var gBase = el("g", {});
  D.campus.forEach(function (d) { el("path", { d: d, class: "campus" }, gBase); });
  var delay = 0;
  ["minor", "mid", "major"].forEach(function (k) {
    D.roads[k].forEach(function (d) {
      var p = el("path", { d: d, class: "rd " + k + (reduce ? "" : " draw-in"), pathLength: 1 }, gBase);
      if (!reduce) p.style.animationDelay = (k === "major" ? 0 : k === "mid" ? .25 : .5) + "s";
    });
  });
  D.rail.forEach(function (d) { el("path", { d: d, class: "rail" }, gBase); });
  var routes = {};
  Object.keys(D.routes).forEach(function (k) {
    routes[k] = el("path", { d: D.routes[k].d, class: "route", pathLength: 1 });
  });

  var spots = {};
  ORDER.forEach(function (k) {
    var p = D.spots[k];
    var g = el("g", { class: "spot " + k, tabindex: "-1", "data-k": k });
    el("circle", { cx: p[0], cy: p[1], r: 13, class: "halo" }, g);
    el("circle", { cx: p[0], cy: p[1], r: k === "school" ? 11 : 8, class: "core" }, g);
    var t = el("text", { x: p[0], y: p[1] - 22, "text-anchor": "middle", class: "lbl" }, g);
    t.textContent = PLACES[k].name;
    if (k === "school") { t.setAttribute("x", p[0] + 18); t.setAttribute("y", p[1] + 8); t.setAttribute("text-anchor", "start"); }
    if (k === "campus") { t.setAttribute("y", p[1] + 38); }
    spots[k] = g;
  });

  // active ring
  var ring = el("g", { class: "ringg" });
  el("circle", { cx: 0, cy: 0, r: 27, class: "disc" }, ring);
  var spin = el("g", { class: "spin" }, ring);
  var defs = el("defs", {});
  el("path", { id: "mapRingPath", d: "M -20 0 a 20 20 0 1 1 40 0 a 20 20 0 1 1 -40 0" }, defs);
  var tx = el("text", { class: "rtxt" }, spin);
  var tp = el("textPath", { href: "#mapRingPath", textLength: 122 }, tx);
  tp.textContent = "איך מגיעים · איך מגיעים · ";
  el("path", { d: "M -5 0 H 5 M 0 -5 V 5", stroke: "var(--burgundy)", "stroke-width": 2.5, "stroke-linecap": "round" }, ring);

  var wrap = host.querySelector(".mapx-svgwrap");
  wrap.insertBefore(svg, wrap.firstChild);

  // zone list
  var zones = host.querySelector(".mapx-zones");
  var marker = document.createElement("span"); marker.className = "mapx-marker"; zones.appendChild(marker);
  var buttons = {};
  ORDER.forEach(function (k) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = PLACES[k].name; b.setAttribute("aria-pressed", "false");
    b.addEventListener("mouseenter", function () { set(k); });
    b.addEventListener("focus", function () { set(k); });
    b.addEventListener("click", function () { set(k); });
    zones.appendChild(b); buttons[k] = b;
  });
  ORDER.forEach(function (k) {
    spots[k].addEventListener("mouseenter", function () { set(k); });
    spots[k].addEventListener("click", function () { set(k); });
  });

  var card = host.querySelector(".mapx-card"), coords = host.querySelector(".mapx-coords");
  var active = null;
  function set(k) {
    if (k === active) return; active = k;
    ORDER.forEach(function (o) { buttons[o].setAttribute("aria-pressed", o === k ? "true" : "false"); spots[o].classList.toggle("active", o === k); });
    var b = buttons[k];
    marker.style.top = (b.offsetTop + b.offsetHeight / 2 - 5.5) + "px";
    if (window.matchMedia("(max-width: 1000px)").matches) b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
    Object.keys(routes).forEach(function (r) {
      var on = r === k;
      routes[r].classList.remove("on");
      if (on) { void routes[r].getBoundingClientRect(); routes[r].classList.add("on"); }
    });
    var p = D.spots[k];
    ring.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")");
    ring.classList.remove("on"); void ring.getBoundingClientRect(); ring.classList.add("on");
    var P = PLACES[k], m = D.routes[k] ? D.routes[k].m : 0;
    card.innerHTML = "<h3>" + window.icon(P.icon) + P.title + "</h3><p>" + P.text + "</p>" +
      '<p class="meta"><span' + (P.draftMeta ? ' class="draft"' : "") + ">" + P.meta + "</span>" + (m ? " · כ־" + m + " מטר עד בית הספר" : "") + "</p>";
    var ll = D.latlng[k];
    coords.textContent = ll[0].toFixed(5) + "° N · " + ll[1].toFixed(5) + "° E";
  }
  set("school");
})();
