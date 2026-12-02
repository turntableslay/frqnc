/* =========================================================
   FRQNC site script
   ---------------------------------------------------------
   UPDATE LINKS HERE. Leave a value as "" until it exists:
   the button stays on the page and shows "Coming soon".
   ========================================================= */
const CONFIG = {
  resy: "",        // Resy booking page, e.g. "https://resy.com/cities/dallas-tx/venues/frqnc"
  tripleseat: "",  // Tripleseat event request form, e.g. "https://<account>.tripleseat.com/dynamic_party_request/<id>"
  events: "",      // Where "See all events" and flyers go (ticket page or Instagram)
  instagram: "",   // e.g. "https://www.instagram.com/frqnc"
  tiktok: "",      // e.g. "https://www.tiktok.com/@frqnc"

  // Menu images shown in the popup. Add files to assets/img and list them here, e.g.
  // drinks: ["assets/img/menu-drinks-1.webp", "assets/img/menu-drinks-2.webp"]
  menus: {
    drinks: [],
    food: []
  }
};

const COMING_SOON = {
  resy: "Reservations open soon",
  tripleseat: "Event requests open soon",
  events: "Event details coming soon",
  instagram: "Instagram coming soon",
  tiktok: "TikTok coming soon"
};

document.documentElement.classList.add("js");

/* ---------- Frequency waveform (the logo's 9 bars) ---------- */
const WAVE_SHAPE = [0.15, 0.4, 0.7, 0.3, 1, 0.3, 0.7, 0.4, 0.15];
function buildWave(el) {
  if (el.dataset.built) return;
  el.innerHTML = WAVE_SHAPE.map((h, i) =>
    `<i style="--h:${h};--i:${i};--d:${Math.abs(i - 4)}"></i>`).join("");
  el.dataset.built = "1";
}
// a tiny wave inside buttons that tunes in on hover
document.querySelectorAll(".btn, .header-cta").forEach((b) => {
  const w = document.createElement("span");
  w.className = "wave btn-wave";
  w.setAttribute("data-wave", "");
  w.setAttribute("aria-hidden", "true");
  b.prepend(w);
});
// a wave above the mobile menu links
(function () {
  const nav = document.querySelector(".mobile-nav nav");
  if (!nav) return;
  const w = document.createElement("span");
  w.className = "wave mn-wave";
  w.setAttribute("data-wave", "");
  w.setAttribute("aria-hidden", "true");
  nav.before(w);
})();
document.querySelectorAll("[data-wave]").forEach(buildWave);
document.querySelectorAll(".freq-nav a").forEach((a, i) => {
  const bar = a.querySelector("i");
  bar.style.setProperty("--h", WAVE_SHAPE[i]);
  bar.style.setProperty("--i", i);
});

/* ---------- Intro ---------- */
const intro = document.getElementById("intro");
function endIntro() {
  if (!intro) return;
  try { sessionStorage.setItem("frqnc-intro", "1"); } catch (e) {}
  intro.remove();
}
if (intro && getComputedStyle(intro).display !== "none") {
  intro.addEventListener("animationend", (e) => { if (e.target === intro) endIntro(); });
  intro.addEventListener("click", endIntro);
  setTimeout(endIntro, 3600); // safety net
} else if (intro) {
  intro.remove();
}

/* ---------- Toast ---------- */
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ---------- External links from CONFIG ---------- */
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const url = CONFIG[key];
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    el.removeAttribute("target");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      toast(COMING_SOON[key] || "Coming soon");
    });
  }
});

/* ---------- Header state + active section ---------- */
const header = document.getElementById("siteHeader");
const mobileBar = document.getElementById("mobileBar");
const hero = document.getElementById("top");
function onScroll() {
  const y = window.scrollY;
  const past = y > hero.offsetHeight * 0.75;
  header.classList.toggle("scrolled", y > 40);
  mobileBar.classList.toggle("show", past);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Scroll energy: scroll speed drives the waveform's amplitude */
const rootStyle = document.documentElement.style;
let lastY = window.scrollY, energy = 0, energyRaf = null;
function energyLoop() {
  const y = window.scrollY;
  const v = Math.min(Math.abs(y - lastY) / 32, 1);
  lastY = y;
  energy = Math.max(v, energy * 0.9);
  rootStyle.setProperty("--energy", energy.toFixed(3));
  if (energy > 0.01) energyRaf = requestAnimationFrame(energyLoop);
  else { rootStyle.setProperty("--energy", "0"); energyRaf = null; }
}
window.addEventListener("scroll", () => { if (!energyRaf) energyRaf = requestAnimationFrame(energyLoop); }, { passive: true });

const navLinks = [...document.querySelectorAll(".main-nav a, .freq-nav a")];
const wideNav = window.matchMedia("(min-width: 1500px)"); // room for labels beside the content
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      // briefly show the section name on the frequency nav when it changes
      if (on && wideNav.matches && !a.classList.contains("active") && a.closest(".freq-nav")) {
        a.classList.add("flash");
        clearTimeout(a._flash);
        a._flash = setTimeout(() => a.classList.remove("flash"), 1600);
      }
      a.classList.toggle("active", on);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((a) => {
  const sec = document.querySelector(a.getAttribute("href"));
  if (sec) sectionObserver.observe(sec);
});
// The hero and concept have no top-nav link, so the top nav clears there (the frequency nav lights Home and Concept)

/* ---------- Mobile menu ---------- */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");
function setMenu(open) {
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileNav.classList.toggle("open", open);
  mobileNav.setAttribute("aria-hidden", !open);
  document.body.classList.toggle("menu-open", open);
}
navToggle.addEventListener("click", () => setMenu(navToggle.getAttribute("aria-expanded") !== "true"));
mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- Hero video ---------- */
const video = document.getElementById("heroVideo");
(function loadVideo() {
  const small = window.matchMedia("(max-width: 900px)").matches;
  const src = small ? video.dataset.srcSmall : video.dataset.srcLarge;
  const source = document.createElement("source");
  source.src = src;
  source.type = "video/mp4";
  video.appendChild(source);
  video.load();
  const p = video.play();
  if (p && p.catch) p.catch(() => {});
})();

// Pause the video when the hero is off screen (saves battery)
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) video.play().catch(() => {});
  else video.pause();
}, { threshold: 0.05 }).observe(hero);

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  // small stagger for items that sit side by side
  const siblings = el.parentElement.querySelectorAll(":scope > .reveal");
  const idx = [...siblings].indexOf(el);
  if (idx > 0) el.style.transitionDelay = Math.min(idx * 0.08, 0.4) + "s";
  revealObserver.observe(el);
});

/* ---------- Gallery rail ---------- */
const rail = document.getElementById("galleryRail");
const prevBtn = document.querySelector(".rail-prev");
const nextBtn = document.querySelector(".rail-next");
function railStep() {
  const item = rail.querySelector(".g-item");
  return item ? item.getBoundingClientRect().width + 14 : 400;
}
function updateRail() {
  prevBtn.disabled = rail.scrollLeft < 8;
  nextBtn.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
}
prevBtn.addEventListener("click", () => rail.scrollBy({ left: -railStep(), behavior: "smooth" }));
nextBtn.addEventListener("click", () => rail.scrollBy({ left: railStep(), behavior: "smooth" }));
rail.addEventListener("scroll", updateRail, { passive: true });
window.addEventListener("resize", updateRail);
updateRail();

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const shots = [...document.querySelectorAll(".g-open")];
let lbIndex = 0;
let lastFocus = null;
function showShot(i) {
  lbIndex = (i + shots.length) % shots.length;
  const img = shots[lbIndex].querySelector("img");
  lbImg.src = shots[lbIndex].dataset.full;
  lbImg.alt = img.alt;
}
function openLb(i) {
  lastFocus = document.activeElement;
  showShot(i);
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  document.body.classList.add("locked");
  lb.querySelector(".lb-close").focus();
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = "";
  document.body.classList.remove("locked");
  if (lastFocus) lastFocus.focus();
}
shots.forEach((b, i) => b.addEventListener("click", () => openLb(i)));
lb.addEventListener("click", (e) => {
  const act = e.target.closest("[data-lb]");
  if (act) {
    const a = act.dataset.lb;
    if (a === "close") closeLb();
    if (a === "prev") showShot(lbIndex - 1);
    if (a === "next") showShot(lbIndex + 1);
  } else if (e.target === lb) closeLb();
});
let touchX = null;
lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) showShot(lbIndex + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ---------- Menu popup ---------- */
const modal = document.getElementById("menuModal");
const menuBody = document.getElementById("menuBody");
const tabs = [...modal.querySelectorAll(".tab")];
const WAVE = '<span class="wave" aria-hidden="true">' +
  WAVE_SHAPE.map((h, i) => `<i style="--h:${h};--i:${i};--d:${Math.abs(i - 4)}"></i>`).join("") + "</span>";

function renderMenu(which) {
  tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === which));
  const imgs = CONFIG.menus[which] || [];
  const label = which === "food" ? "Food" : "Drink";
  if (imgs.length) {
    menuBody.innerHTML = '<div class="menu-images">' +
      imgs.map((src, i) => `<img src="${src}" alt="${label} menu page ${i + 1}">`).join("") +
      "</div>";
    const wrap = menuBody.querySelector(".menu-images");
    wrap.addEventListener("click", () => wrap.classList.toggle("zoomed"));
  } else {
    menuBody.innerHTML = `<div class="menu-soon">${WAVE}
      <h3>${label} Menu</h3>
      <p>Our ${label.toLowerCase()} menu is being finalized. Check back soon.</p>
      <span class="coming"><span class="wave coming-wave" aria-hidden="true">${WAVE_SHAPE.map((h, i) => `<i style="--h:${h};--i:${i}"></i>`).join("")}</span>Coming soon</span></div>`;
  }
  menuBody.scrollTop = 0;
}
function openMenu(which) {
  lastFocus = document.activeElement;
  renderMenu(which);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.body.classList.add("locked");
  modal.querySelector(".modal-close").focus();
}
function closeMenu() {
  modal.hidden = true;
  document.body.style.overflow = "";
  document.body.classList.remove("locked");
  if (lastFocus) lastFocus.focus();
}
document.querySelectorAll("[data-menu]").forEach((b) => b.addEventListener("click", () => openMenu(b.dataset.menu)));
tabs.forEach((t) => t.addEventListener("click", () => renderMenu(t.dataset.tab)));
modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeMenu));

/* ---------- Keyboard ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lb.hidden) closeLb();
    else if (!modal.hidden) closeMenu();
    else if (mobileNav.classList.contains("open")) setMenu(false);
  }
  if (!lb.hidden && e.key === "ArrowRight") showShot(lbIndex + 1);
  if (!lb.hidden && e.key === "ArrowLeft") showShot(lbIndex - 1);
});

/* ---------- Hours: highlight today (Dallas time) ---------- */
(function markToday() {
  const day = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "America/Chicago" }).format(new Date());
  document.querySelectorAll(".hours-list li").forEach((li) => {
    if (li.firstElementChild.textContent.trim() === day) li.classList.add("today");
  });
})();

/* ---------- Gentle parallax on the reservation background ---------- */
const reserveBg = document.querySelector(".reserve-bg");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reserveBg && !reduce) {
  const sec = reserveBg.parentElement;
  const tick = () => {
    const r = sec.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight) {
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      reserveBg.style.transform = `translate3d(0, ${p * -6}%, 0)`;
    }
  };
  window.addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
  tick();
}

document.getElementById("year").textContent = new Date().getFullYear();
