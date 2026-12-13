/* בעברית · shared header, footer, icons, reveal and review mode.
   Footer structure adapted from MotionSites "heritage-grove" (Second Brain/library/motionsites/heritage-grove). */
(function () {
  "use strict";

  /* ---------- Contact details: one place to edit ---------- */
  var SITE = {
    phone: "02-000-0000",           // DRAFT: phone number of the school office
    phoneHref: "tel:+97220000000",
    email: "office@baivrit.example", // DRAFT: office email
    hours: "א׳–ה׳ · 8:00–14:00",      // DRAFT: office hours
    address: "בר כוכבא 99, הגבעה הצרפתית, ירושלים",
    whatsapp: "https://chat.whatsapp.com/FNHup8IuR7q47e3Kn6qcgv",
    instagram: "https://www.instagram.com/baivrit.uni",
    facebook: "https://www.facebook.com/", // DRAFT: exact Facebook page link
    booklet: "https://baivrit-uni.github.io"
  };
  window.SITE = SITE;

  var ICONS = {
    book: '<path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5V5.5Z"/><path d="M12 6v13.5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><path d="M16 5.2a3 3 0 0 1 0 5.6M17.5 14.6c1.9.6 3.1 2.2 3.5 4.9"/>',
    seed: '<path d="M12 21v-9"/><path d="M12 12c0-4 2.5-6.5 7-6.5 0 4.5-2.5 6.5-7 6.5Z"/><path d="M12 14.5c0-3.3-2-5.5-6.5-5.5 0 3.7 2 5.5 6.5 5.5Z"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    phone: '<path d="M6.6 3.5h2.6l1.5 4-2 1.3a10.5 10.5 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6c0 1.2-1 2.1-2.2 2A16.6 16.6 0 0 1 4.6 5.7c-.1-1.2.8-2.2 2-2.2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    arrow: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
    chat: '<path d="M4 5.5h16v10H9l-5 4v-14Z"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3.5Z"/>',
    school: '<path d="M3 9.5 12 4l9 5.5-9 5.5-9-5.5Z"/><path d="M6.5 11.7V16c1.6 1.6 3.4 2.4 5.5 2.4s3.9-.8 5.5-2.4v-4.3M21 9.5V15"/>',
    bus: '<rect x="5" y="3.5" width="14" height="14" rx="3"/><path d="M5 11h14M8 17.5V20M16 17.5V20"/><circle cx="8.5" cy="14.3" r=".6"/><circle cx="15.5" cy="14.3" r=".6"/>',
    train: '<rect x="6" y="3" width="12" height="13" rx="3"/><path d="M6 10h12M9 16l-2.5 4.5M15 16l2.5 4.5M8 20h8"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-6.5L14 17v4M11.5 14.5 12.7 9l3.3 3.5 3 .8M12.7 9 9.5 10.3 8 13.5"/>',
    access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5c4.5 1.2 9.5 1.2 14 0M12 9.5V14m0 0-3 7m3-7 3 7"/>',
    whatsapp: '<path d="M4 20l1.2-3.8A8.3 8.3 0 1 1 8 19l-4 1Z"/><path d="M9 8.5c0 3.4 2.9 6.5 6.4 6.5l1-1.6-2-1-1 .9c-1.4-.6-2.5-1.7-3.1-3.1l.9-1-1-2-1.2.3Z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8"/>',
    facebook: '<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.6A20 20 0 0 0 14.7 4.5c-2.3 0-3.7 1.4-3.7 3.9v2.1H8.5v3H11V21"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    doc: '<path d="M6 3.5h8l4 4v13H6v-17Z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/>',
    flask: '<path d="M9.5 3.5h5M10.5 3.5v5.5L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5.5-10V3.5"/><path d="M7.5 15h9"/>',
    dog: '<path d="M6 9.5 4 6.5l3.5-1L10 8h4l2.5-2.5L20 6.5l-2 3V15a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9.5Z"/><circle cx="10" cy="12" r=".7"/><circle cx="14" cy="12" r=".7"/><path d="M11 15.5h2"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    sparkle: '<path d="M12 3.5c.6 4.3 2.6 6.3 6.5 7-3.9.7-5.9 2.7-6.5 7-.6-4.3-2.6-6.3-6.5-7 3.9-.7 5.9-2.7 6.5-7Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  window.icon = icon;

  var NAV = [
    { href: "index.html", label: "בית" },
    { label: "על בית הספר", items: [
      { href: "about.html", label: "מי אנחנו" },
      { href: "team.html", label: "הכירו את הצוות" },
      { href: "teachers.html", label: "הכשרה למורים" }
    ] },
    { label: "איך לומדים", items: [
      { href: "learning.html", label: "איך לומדים אצלנו" },
      { href: "week.html", label: "שבוע אצלנו: מערכת וחופשות" },
      { href: "campus.html", label: "יום בקמפוס" },
      { href: "research.html", label: "חוקרים צעירים" },
      { href: "majors.html", label: "התיכון והמגמות" }
    ] },
    { href: "programs.html", label: "המרחב השלם" },
    { href: "support.html", label: "מענה לפרט" },
    { href: "faq.html", label: "שאלות נפוצות" },
    { href: "contact.html", label: "צרו קשר" }
  ];

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function buildHeader() {
    var h = document.querySelector("[data-header]");
    if (!h) return;
    var links = NAV.map(function (n) {
      if (n.items) {
        var cur = n.items.some(function (i) { return i.href === here; });
        return '<div class="nav-group"><button type="button" aria-expanded="false"' + (cur ? ' style="color:var(--burgundy)"' : "") + ">" + n.label + '</button><div class="nav-menu">' +
          n.items.map(function (i) { return '<a href="' + i.href + '"' + (i.href === here ? ' aria-current="page"' : "") + ">" + i.label + "</a>"; }).join("") + "</div></div>";
      }
      return '<a href="' + n.href + '"' + (n.href === here ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
    }).join("");
    h.outerHTML =
      '<a class="skip" href="#main">דלגו לתוכן</a>' +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand-link" href="index.html" aria-label="בעברית · תיכון אוניברסיטאי · לדף הבית"><img src="assets/img/logo.png" alt="בעברית · תיכון אוניברסיטאי" width="148" height="40"></a>' +
      '<nav class="nav" id="site-nav" aria-label="ראשי">' + links +
      '<a class="btn btn--small" href="admissions.html"' + (here === "admissions.html" ? ' aria-current="page"' : "") + ">הרשמה לז׳</a></nav>" +
      '<button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="תפריט">' + icon("menu") + "</button>" +
      "</div></header>";
  }

  var FOOTER_ART =
    '<svg class="footer-art" viewBox="0 0 1440 230" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" preserveAspectRatio="xMidYMax slice">' +
    // far hills
    '<path class="draw" pathLength="1" style="--d:.1s" stroke-opacity=".45" d="M0 150 C120 120 210 128 300 112 S470 96 560 118 S720 92 820 104 S990 128 1090 108 S1280 96 1440 122"/>' +
    // near hills
    '<path class="draw" pathLength="1" style="--d:.3s" d="M0 190 C140 168 260 176 380 160 S600 150 700 170 S880 182 1000 160 S1220 150 1440 176"/>' +
    // Mount Scopus tower (simplified, on the hill)
    '<path class="draw" pathLength="1" style="--d:.6s" d="M1032 160 V58 h22 V160 M1028 58 h30 M1036 52 h14 v6 M1040 52 v-14 M1036 72 h14 M1036 88 h14 M1036 104 h14 M1036 120 h14 M1036 136 h14"/>' +
    '<path class="draw" pathLength="1" style="--d:.7s" d="M980 162 v-26 h46 v24 M1060 160 v-30 h54 v28 M990 146 h26 M1070 142 h34"/>' +
    // pines left
    '<path class="draw" pathLength="1" style="--d:.8s" d="M120 176 V128 M120 128 l-16 20 h10 l-14 18 h40 l-14 -18 h10 Z"/>' +
    '<path class="draw" pathLength="1" style="--d:.9s" d="M162 174 V140 M162 140 l-12 15 h8 l-10 13 h28 l-10 -13 h8 Z"/>' +
    // olive tree
    '<path class="draw" pathLength="1" style="--d:1s" d="M380 162 c0-12 4-22 -2-34 M378 128 c-26 2 -40 -10 -36 -24 c10 -14 28 -6 34 -16 c10 -12 32 -10 38 4 c16 -2 26 12 18 24 c-6 12 -24 14 -52 12"/>' +
    // school building (lower, French Hill)
    '<path class="draw" pathLength="1" style="--d:1.1s" d="M640 172 V128 h120 V172 M630 128 h140 M656 140 h16 v12 h-16Z M692 140 h16 v12 h-16Z M728 140 h16 v12 h-16Z M692 172 v-14 h16 v14"/>' +
    // pines right
    '<path class="draw" pathLength="1" style="--d:1.2s" d="M1290 172 V126 M1290 126 l-16 20 h10 l-14 18 h40 l-14 -18 h10 Z"/>' +
    '<path class="draw" pathLength="1" style="--d:1.3s" d="M1330 174 V146 M1330 146 l-11 14 h7 l-9 12 h26 l-9 -12 h7 Z"/>' +
    // ground
    '<path class="draw" pathLength="1" style="--d:.2s" d="M0 214 H1440"/>' +
    // birds
    '<g class="bird"><path d="M1300 60 q8 -8 16 0 q8 -8 16 0" /></g>' +
    '<g class="bird b2"><path d="M1340 40 q6 -6 12 0 q6 -6 12 0" /></g>' +
    "</svg>";

  function buildFooter() {
    var f = document.querySelector("[data-footer]");
    if (!f) return;
    f.outerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><img src="assets/img/logo-full.png" alt="בעברית · תיכון אוניברסיטאי · לאהוב דעת, לאהוב אדם" width="190" height="72">' +
      '<p class="footer-blurb">בית ספר ציבורי־אוניברסיטאי בירושלים, בשותפות עם האוניברסיטה העברית, עיריית ירושלים ומשרד החינוך.</p>' +
      '<ul class="contact-list">' +
      "<li>" + icon("phone") + '<span><a href="' + SITE.phoneHref + '"><span class="draft">מזכירות: ' + SITE.phone + "</span></a></span></li>" +
      "<li>" + icon("mail") + '<a href="mailto:' + SITE.email + '"><span class="draft">' + SITE.email + "</span></a></li>" +
      "<li>" + icon("clock") + '<span class="draft">' + SITE.hours + "</span></li>" +
      "<li>" + icon("pin") + "<span>" + SITE.address + "</span></li>" +
      "</ul></div>" +
      '<nav aria-label="על בית הספר"><h2 class="col-title">על בית הספר</h2><ul class="link-list">' +
      '<li><a href="about.html">מי אנחנו</a></li><li><a href="team.html">הכירו את הצוות</a></li><li><a href="teachers.html">הכשרה למורים</a></li><li><a href="programs.html">המרחב השלם</a></li></ul></nav>' +
      '<nav aria-label="איך לומדים"><h2 class="col-title">איך לומדים</h2><ul class="link-list">' +
      '<li><a href="learning.html">מעגלים, נחת ולהט</a></li><li><a href="week.html">מערכת וחופשות</a></li><li><a href="campus.html">יום בקמפוס</a></li><li><a href="research.html">חוקרים צעירים</a></li><li><a href="majors.html">המגמות</a></li></ul></nav>' +
      '<nav aria-label="להורים"><h2 class="col-title">להורים</h2><ul class="link-list">' +
      '<li><a href="admissions.html">הרשמה וימים פתוחים</a></li><li><a href="faq.html">שאלות נפוצות</a></li><li><a href="support.html">מענה לפרט</a></li><li><a href="contact.html">איך מגיעים</a></li><li><a href="' + SITE.booklet + '" target="_blank" rel="noopener">חוברת ההיכרות</a></li></ul></nav>' +
      '<div class="footer-join"><h2 class="col-title">הצטרפו אלינו</h2>' +
      "<p>כל ההרשמות והקישורים לימים הפתוחים ולמפגשי הזום נמצאים בקבוצת הווטסאפ.</p>" +
      '<a class="join-btn" href="' + SITE.whatsapp + '" target="_blank" rel="noopener"><span>לקבוצת הווטסאפ</span>' + icon("whatsapp") + "</a></div>" +
      "</div>" +
      '<div class="footer-bottom"><div class="socials">' +
      '<a href="' + SITE.instagram + '" target="_blank" rel="noopener" aria-label="אינסטגרם">' + icon("instagram") + "</a>" +
      '<a href="' + SITE.facebook + '" target="_blank" rel="noopener" aria-label="פייסבוק">' + icon("facebook") + "</a>" +
      '<a href="' + SITE.whatsapp + '" target="_blank" rel="noopener" aria-label="ווטסאפ">' + icon("whatsapp") + "</a></div>" +
      '<nav class="legal" aria-label="מידע משפטי"><a href="accessibility.html">הצהרת נגישות</a><a href="#" class="draft">מדיניות פרטיות</a><span>© בעברית · תיכון אוניברסיטאי</span></nav></div>' +
      "</div>" + FOOTER_ART + "</footer>" +
      '<button class="review-toggle" type="button" aria-pressed="false">סימון מה להשלים</button>';
  }

  function initMenu() {
    var t = document.querySelector(".menu-toggle");
    if (t) t.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      t.setAttribute("aria-expanded", open);
      t.innerHTML = icon(open ? "close" : "menu");
    });
    document.querySelectorAll(".nav-group > button").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = b.parentElement, open = !g.classList.contains("open");
        document.querySelectorAll(".nav-group.open").forEach(function (o) { o.classList.remove("open"); o.firstChild.setAttribute("aria-expanded", "false"); });
        g.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.body.classList.remove("menu-open");
        document.querySelectorAll(".nav-group.open").forEach(function (o) { o.classList.remove("open"); });
      }
    });
  }

  function initReveal() {
    var els = document.querySelectorAll("[data-reveal], .site-footer, .footer-art");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  function initReview() {
    var b = document.querySelector(".review-toggle");
    if (!b) return;
    var on = false;
    try { on = localStorage.getItem("baivrit-review") === "1" || /[?&]review=1/.test(location.search); } catch (e) {}
    function set(v) {
      on = v; document.body.classList.toggle("review", v); b.setAttribute("aria-pressed", v);
      b.textContent = v ? "הסתרת הסימון" : "סימון מה להשלים";
      try { localStorage.setItem("baivrit-review", v ? "1" : "0"); } catch (e) {}
    }
    set(on);
    b.addEventListener("click", function () { set(!on); });
  }

  function fillIcons() {
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });
  }

  /* In RTL text, "8:00–8:45" or "4.4–18.4" are shown reversed by the bidi algorithm.
     Wrap every number range in an LTR isolate so it reads in the right order. */
  function fixRanges(root) {
    var re = /\d{1,2}[:.]\d{1,2}(?:\.\d{2,4})?\s*[–-]\s*\d{1,2}[:.]\d{1,2}(?:\.\d{2,4})?/g;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !/\d\s*[–-]\s*\d/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode && n.parentNode.nodeName;
        return p === "SCRIPT" || p === "STYLE" || p === "BDI" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var s = n.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var b = document.createElement("bdi"); b.dir = "ltr"; b.textContent = m[0]; frag.appendChild(b);
        last = m.index + m[0].length;
      }
      if (!last) return;
      frag.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  window.fixRanges = fixRanges;

  buildHeader();
  buildFooter();
  fixRanges(document.body);
  fillIcons();
  initMenu();
  initReveal();
  initReview();
})();
