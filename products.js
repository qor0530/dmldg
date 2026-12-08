// Product catalogue, in the order of the Figma list frame (Desktop - 7),
// plus the cart helpers every page shares.
const DESC = {
  hoodie: "This hoodie was made to celebrate Dongmen 2.0. A little something to mark the occasion.",
  nugigo: "Do you know Yu-Gi-Oh! cards? Well, let's play a little differently. Ni *Nu-Gi-Go?*",
  ninjago: "Alright, everyone, listen up while I'm still being nice. 3, 2, 1... NINJA GO~",
  couch: "Have you ever lounged on a red couch? Then you know exactly how it feels. Lets couch Dongmen",
};

// gallery: detail-page pictures in Figma design px (x, y, w, h on the 1440 frame; frames 8–16).
// "main" marks the product shot; flip mirrors it; shadow is the Figma drop shadow x offset.
const W = "assets/web/";
const PIN = (x, y, r, w = 112, h = 88) => ({ src: W + "pin.webp", x, y, w, h, rot: r, deco: true });
const G = {
  hoodie: [
    // DMLDG Web / Product — Desktop (4:114), client layout of 12/08 (y + 77 = the 549-based gallery coords)
    { src: W + "hoodie-back.webp", x: 112, y: 549, w: 400, h: 350, alt: "뒷면" },
    { src: W + "product-1448.webp", x: 439, y: 559, w: 400, h: 331, main: true },
    { src: W + "hoodie-side.webp", x: 112, y: 905, w: 400, h: 450, alt: "옆면" },
    { src: W + "photo-2766.webp", x: 494, y: 976, w: 300, h: 213, cover: true, alt: "착용 사진" },
    PIN(464, 935, 0, 60, 88), PIN(760.64, 935.17, 37.62, 60, 88), PIN(464.38, 1144.95, -40.5, 60, 88), PIN(763.81, 1144.64, -63.16, 60, 88),
  ],
  nugigoB: [
    { src: W + "product-1452.webp", x: 438, y: 549, w: 450, h: 450, main: true },
    { src: W + "nugigo-b-back.webp", x: 22, y: 549, w: 450, h: 450, alt: "뒷면" },
    { src: W + "nugigo-b-sleeve1.webp", x: -38, y: 1025, w: 450, h: 450, alt: "소매" },
    { src: W + "nugigo-b-sleeve2.webp", x: 187, y: 1025, w: 450, h: 450, flip: true, alt: "반대쪽 소매" },
    { src: W + "nugigo-b-cutout.webp", x: 500, y: 1022, w: 480, h: 680, shadow: -12, alt: "착용 사진" },
  ],
  nugigoW: [
    { src: W + "nugigo-w-back.webp", x: 22, y: 549, w: 450, h: 450, alt: "뒷면" },
    { src: W + "product-1451.webp", x: 438, y: 549, w: 450, h: 450, main: true },
    { src: W + "nugigo-w-sleeve2.webp", x: 187, y: 1025, w: 450, h: 450, flip: true, alt: "반대쪽 소매" },
    { src: W + "nugigo-w-sleeve1.webp", x: -38, y: 1025, w: 450, h: 450, alt: "소매" },
    { src: W + "nugigo-w-cutout.webp", x: 438, y: 993, w: 680, h: 650, shadow: -13, alt: "착용 사진" },
  ],
  // frames 12–16 (DMLDG Web 53:461–53:851): product shot + one cut-out, some with a drop shadow, extras on top
  one: (img, cut, box, alt, x = 121, extra = []) => [
    { src: img, x, y: 553, w: 600, h: 600, main: true },
    { src: W + cut, ...box, alt },
    ...extra,
  ],
};

window.PRODUCTS = [
  { id: "dongmen-hoodie", name: "*DONGMEN* Hoodie", title: "*DONGMEN*HOODIE", price: 59000,
    img: W + "product-1448.webp", desc: DESC.hoodie, gallery: G.hoodie },
  { id: "nugigo-ls-black", name: "*Nu-Gi-Go* Long Sleeve (B)", price: 52000, img: W + "product-1452.webp", desc: DESC.nugigo, gallery: G.nugigoB },
  { id: "nugigo-ls-white", name: "*Nu-Gi-Go* Long Sleeve (W)", price: 52000, img: W + "product-1451.webp", desc: DESC.nugigo, gallery: G.nugigoW },
  { id: "ninjago-lloyd", name: "*Ninjago* Lloyd T-shirt", price: 35000, img: W + "product-1450.webp", desc: DESC.ninjago,
    gallery: G.one(W + "product-1450.webp", "cut-lloyd.webp", { x: 497, y: 1085, w: 400, h: 533, shadow: 16 }, "착용 사진") },
  { id: "ninjago-kai", name: "*Ninjago* Kai T-shirt", price: 35000, img: W + "product-1453.webp", desc: DESC.ninjago,
    gallery: G.one(W + "product-1453.webp", "cut-kai.webp", { x: 277, y: 1001, w: 1050, h: 564, shadow: 15 }, "착용 사진") },
  { id: "moudewman", name: "*MouDewMan* T-shirt", price: 35000, img: W + "product-1454.webp", desc: DESC.hoodie, // Figma Desktop - 14 uses this line
    gallery: G.one(W + "product-1454.webp", "cut-moudewman.webp", { x: -76, y: 1135, w: 1200, h: 575, shadow: 11 }, "착용 사진") },
  { id: "couchdm", name: "*CouchDM* T-shirt", price: 35000, img: W + "product-1457.webp", desc: DESC.couch,
    gallery: G.one(W + "product-1457.webp", "cut-couch.webp", { x: 17, y: 1183, w: 950, h: 513 }, "빨간 소파에 누운 사진", 120,
      [{ src: W + "cut-couch2.webp", x: 314.02, y: 1279.24, w: 449.38, h: 313.43, tilt: -2.36, alt: "소파 사진" }]) }, // second photo (cut-out), tilted 2.36°
  { id: "alcohol-drugs", name: "*Alcohol&Drugs* T-shirt", price: 35000, img: W + "product-1456.webp", desc: DESC.hoodie, // Figma Desktop - 16 uses this line
    gallery: G.one(W + "product-1456.webp", "cut-alcohol.webp", { x: 67, y: 1165, w: 850, h: 483 }, "셋이 입은 사진", 120) },
];
window.SIZES = ["small", "medium", "large", "extra large", "2extra large"];
window.formatKRW = (n) => "₩" + n.toLocaleString("en-US") + "  KRW";

// Cart lives in this visitor's browser only (no server yet). Every access is guarded:
// private windows or blocked storage just give an empty cart.
window.Cart = {
  KEY: "dmldg-cart",
  read() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; } catch { return []; }
  },
  write(items) {
    try { localStorage.setItem(this.KEY, JSON.stringify(items)); } catch {}
    document.dispatchEvent(new CustomEvent("cart:change"));
  },
  add(id, size) {
    const items = this.read();
    const hit = items.find((i) => i.id === id && i.size === size);
    if (hit) hit.qty += 1; else items.push({ id, size, qty: 1 });
    this.write(items);
  },
  count() { return this.read().reduce((n, i) => n + i.qty, 0); },
};

// Small number badge on the header crate, on every page that has one.
function paintCrateBadge() {
  for (const crate of document.querySelectorAll(".crate")) {
    let b = crate.querySelector(".badge");
    if (!b) { b = document.createElement("span"); b.className = "badge"; crate.append(b); }
    const n = Cart.count();
    b.textContent = n;
    b.hidden = n === 0;
    crate.setAttribute("aria-label", n ? `장바구니 (${n}개)` : "장바구니");
  }
}
document.addEventListener("cart:change", paintCrateBadge);

// Bolts turn with the window: narrowing the window screws them in (clockwise),
// widening unscrews them. 1 degree per pixel: 100px narrower = 100 degrees, 1920px to a phone = 4+ turns.
(function screwBolts() {
  let queued = false;
  const set = () => {
    queued = false;
    document.documentElement.style.setProperty("--screw", (1920 - window.innerWidth) * 1 + "deg");
  };
  set();
  window.addEventListener("resize", () => { if (!queued) { queued = true; requestAnimationFrame(set); } });
})();
document.addEventListener("DOMContentLoaded", paintCrateBadge);

// ---------- loading screen ----------
// Figma "loading" frame: the clip in the middle, the "LOADING... CHILL OUT." line under it,
// company details at the bottom. LOADING_VIDEO: drop the clip into assets/web and name it here;
// until then the clip's first frame (loading-poster.webp) stands in, with the faces cut out as a round
// disc that spins like a record, stops, spins again (the clip does the same).
const LOADING_VIDEO = null; // e.g. "assets/web/loading.mp4"
(function loadingScreen() {
  const root = document.documentElement;
  if (!root.classList.contains("is-loading")) return;
  const el = document.createElement("div");
  el.className = "loader";
  el.setAttribute("role", "status");
  el.setAttribute("aria-label", "Loading");
  const media = LOADING_VIDEO
    ? `<video class="loader-media" src="${LOADING_VIDEO}" poster="assets/web/loading-poster.webp" autoplay muted loop playsinline></video>`
    : `<div class="loader-media loader-record" aria-hidden="true"><img class="disc" src="assets/web/loading-heads.webp" alt=""></div>`;
  el.innerHTML = `
    <div class="loader-mid">
      ${media}
      <img class="loader-text" src="assets/web/loading-text.webp" alt="Loading... chill out. Haste makes waste.">
    </div>
    <div class="loader-foot">
      <p>동맨앤릴동규비즈니스</p>
      <p>5F, Kanna Music Studio, 1693 Deogyeong-daero, Yeongtong-gu,<br>Suwon-si, Gyeonggi-do, Republic of Korea</p>
      <p>Business man1 / Dongmen / 010-9099-3037<br>Business man2 / lil dongu / 010-7476-0585</p>
      <p>tel / 010-9099-3037 email / dongmenandlildongu@gmail.com</p>
      <p class="legal"><span>대표자: 조동민,곽동규</span><span>사업장주소: 경기도 수원시 영통구 덕영대로 1693 칸나 뮤직스튜디오 5층</span><span>연락처: 01090993037</span><span>이메일: dongmenandlildongu@gmail.com</span></p>
    </div>`;
  document.body.appendChild(el);
  // the square is a negative window onto the page background: line its doodles up with the ones around it
  const rec = el.querySelector(".loader-record");
  const alignDoodles = () => {
    if (!rec) return;
    const r = rec.getBoundingClientRect(), bgW = Math.min(innerWidth * 1.225, 1764);
    const small = innerWidth < 900, w = small ? 900 : bgW;
    rec.style.backgroundSize = w + "px auto";
    rec.style.backgroundPosition = `${(innerWidth - w) / 2 - r.left}px ${(small ? 0 : -39) - r.top}px`;
  };
  alignDoodles();
  addEventListener("resize", alignDoodles);
  const started = performance.now();
  const finish = () => {
    const wait = Math.max(0, 1800 - (performance.now() - started));
    setTimeout(() => {
      root.classList.remove("is-loading");
      try { sessionStorage.setItem("dmldg-loaded", "1"); } catch (e) {}
      el.classList.add("out");
      setTimeout(() => el.remove(), 450);
    }, wait);
  };
  if (document.readyState === "complete") finish(); else addEventListener("load", finish, { once: true });
  setTimeout(finish, 8000); // never keep people waiting on a slow image
})();

