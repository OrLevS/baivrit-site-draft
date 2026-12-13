/* Majors slider. Adapted from MotionSites "lena-varga-hero"
   (Second Brain/library/motionsites/lena-varga-hero): a full-bleed colour stage per slide,
   a huge two-line title whose letters flip out and in, a counter, and a spinning round badge.
   Here the video is replaced by school photos (luminosity blend) and paper stickers. */
(function () {
  "use strict";
  var root = document.querySelector(".mj");
  if (!root) return;
  var SHEET = 1024, SHEETS = { A: "assets/img/stickers-a.webp", B: "assets/img/stickers-b.webp" };
  var slides = Array.from(root.querySelectorAll("[data-slide]")).map(function (el) {
    return {
      title: el.dataset.title.split("/"), kind: el.dataset.kind, desc: el.innerHTML, color: el.dataset.color,
      photo: el.dataset.photo, sticker: el.dataset.sticker.split(",").map(function (v, i) { return i ? +v : v; }),
      draft: el.hasAttribute("data-draft")
    };
  });
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var titleEl = root.querySelector(".mj-title"), descEl = root.querySelector(".mj-desc"),
      kindEl = root.querySelector(".mj-kind"), countEl = root.querySelector(".mj-count"),
      stickerEl = root.querySelector(".mj-sticker"), photoWrap = root.querySelector(".mj-photo"),
      dotsEl = root.querySelector(".mj-dots");
  var cur = 0, busy = false, timer = null;

  var imgs = slides.map(function (s, i) {
    var im = document.createElement("img"); im.src = s.photo; im.alt = ""; im.loading = i ? "lazy" : "eager";
    photoWrap.appendChild(im); return im;
  });
  slides.forEach(function (s, i) {
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", s.title.join(" "));
    b.addEventListener("click", function () { go(i); }); dotsEl.appendChild(b);
  });

  function sprite(el, t) {
    var S = Math.max(t[3], t[4]) * 1.04, cx = t[1] + t[3] / 2, cy = t[2] + t[4] / 2;
    el.style.backgroundImage = "url(" + SHEETS[t[0]] + ")";
    el.style.backgroundSize = (SHEET / S * 100) + "% " + (SHEET / S * 100) + "%";
    el.style.backgroundPosition = ((cx - S / 2) / (SHEET - S) * 100) + "% " + ((cy - S / 2) / (SHEET - S) * 100) + "%";
  }
  function setTitle(s) {
    titleEl.innerHTML = "";
    titleEl.setAttribute("aria-label", s.title.join(" "));
    s.title.forEach(function (line) {
      var ln = document.createElement("span"); ln.className = "ln"; ln.setAttribute("aria-hidden", "true");
      Array.from(line).forEach(function (c) { var ch = document.createElement("span"); ch.className = "ch"; ch.textContent = c; ln.appendChild(ch); });
      titleEl.appendChild(ln);
    });
  }
  function apply(i) {
    var s = slides[i];
    root.style.setProperty("--c", s.color);
    kindEl.textContent = s.kind;
    descEl.innerHTML = s.desc;
    descEl.classList.toggle("draft", s.draft);
    countEl.textContent = String(i + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    imgs.forEach(function (im, k) { im.classList.toggle("on", k === i); });
    Array.from(dotsEl.children).forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
    sprite(stickerEl, s.sticker);
  }
  function lettersOut() {
    var lines = titleEl.querySelectorAll(".ln"), anims = [];
    lines.forEach(function (ln, li) {
      ln.querySelectorAll(".ch").forEach(function (ch, k) {
        anims.push(ch.animate([
          { transform: "none", opacity: 1, filter: "blur(0)" },
          { transform: "translate(.34em,-.3em) perspective(5em) rotateY(70deg) rotate(6deg) skewX(8deg)", opacity: 0, filter: "blur(.06em)" }
        ], { duration: 340, delay: li * 220 + k * 45, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished);
      });
    });
    return Promise.all(anims);
  }
  function lettersIn() {
    titleEl.querySelectorAll(".ln").forEach(function (ln, li) {
      ln.querySelectorAll(".ch").forEach(function (ch, k) {
        ch.style.transformOrigin = "100% 50%";
        ch.animate([
          { transform: "translate(-.28em,.16em) perspective(5em) rotateY(-72deg) rotateX(18deg) skewX(14deg)", opacity: 0, filter: "blur(.06em)" },
          { transform: "none", opacity: 1, filter: "blur(0)" }
        ], { duration: 420, delay: li * 220 + k * 45, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
      });
    });
  }
  function go(i) {
    i = (i + slides.length) % slides.length;
    if (i === cur || busy) return;
    busy = true; restart();
    if (reduce) { cur = i; apply(i); setTitle(slides[i]); busy = false; return; }
    stickerEl.classList.add("swap");
    lettersOut().then(function () {
      cur = i; apply(i); setTitle(slides[i]); lettersIn();
      requestAnimationFrame(function () { stickerEl.classList.remove("swap"); });
      setTimeout(function () { busy = false; }, 500);
    });
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(cur + 1); }, 6500); }

  root.querySelector(".mj-btn.next").addEventListener("click", function () { go(cur + 1); });
  root.querySelector(".mj-btn.prev").addEventListener("click", function () { go(cur - 1); });
  root.querySelector(".mj-badge").addEventListener("click", function () { go(cur + 1); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") go(cur + 1);
    if (e.key === "ArrowRight") go(cur - 1);
  });
  var sx = null;
  root.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });
  root.addEventListener("mouseenter", function () { clearInterval(timer); });
  root.addEventListener("mouseleave", restart);

  apply(0); setTitle(slides[0]); restart();
})();
