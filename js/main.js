/* אחוזת דוד, חצור הגלילית | אתר לדוגמה
   הטקסטים וחוות הדעת מהמודעה של הווילה ב-Weekend; התמונות מאותה מודעה; המיקום מגוגל מפות */

const photo = (k) => `img/photos/${k}.jpg`;
const thumb = (k) => `img/thumbs/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "050-764-3611",          // הטלפון והוואטסאפ במודעה ב-Weekend וב-Vilala
  wa: "972507643611",
  name: "אחוזת דוד",
  lat: 32.980106, lng: 35.548718, // הנקודה בגוגל מפות
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "pool": [1352, 900, "הבריכה, צמחי הדקל ושמשיית הקש"],
  "pool-long": [1352, 900, "הבריכה לאורך הבית"],
  "pool-poufs": [1352, 900, "הבריכה והפופים"],
  "pool-house": [1352, 900, "הבריכה והבית"],
  "pool-ledge": [1352, 900, "הבריכה והמקלחת בחצר"],
  "pool-leaves": [1352, 900, "הבריכה מבעד לעלים"],
  "pool-umbrella": [1352, 900, "הבריכה מתחת לשמשיית הקש"],
  "covered": [1200, 900, "הבריכה המקורה"],
  "covered-side": [1200, 900, "הבריכה המקורה"],
  "covered-long": [1200, 900, "הבריכה המקורה לאורך הקיר"],
  "covered-end": [1200, 900, "הבריכה המקורה מהצד השני"],
  "covered-tv": [1200, 900, "טלוויזיה ומיטות שיזוף ליד הבריכה המקורה"],
  "covered-jacuzzi": [1200, 900, "הג'קוזי והבריכה המקורה"],
  "jacuzzi": [1352, 900, "הג'קוזי"],
  "jacuzzi-2": [1352, 900, "הג'קוזי מתחת לגג"],
  "jacuzzi-pool": [1352, 900, "הג'קוזי והבריכה מאחוריו"],
  "loungers": [1352, 900, "מיטות שיזוף על שפת הבריכה"],
  "sunbeds": [1352, 900, "מיטות שיזוף והמטבח בחוץ"],
  "lawn": [1352, 900, "פינת הישיבה על הדשא"],
  "yard-kitchen": [1352, 900, "הבר והמטבח בחוץ"],
  "yard-kitchen-2": [1352, 900, "הבר והמטבח בחוץ"],
  "grill": [1352, 900, "המנגל והמקרר בחוץ"],
  "snooker": [1352, 900, "שולחן הסנוקר"],
  "foosball": [1352, 900, "כדורגל שולחן ושולחן הסנוקר"],
  "pingpong": [1352, 900, "שולחן הפינג פונג"],
  "basketball": [1352, 900, "מתקן הכדורסל"],
  "living": [1352, 900, "הסלון, המדרגות והחלון העגול"],
  "living-long": [1352, 900, "הסלון לכל אורכו"],
  "above": [1352, 900, "הסלון ופינת האוכל מלמעלה"],
  "above-2": [1352, 900, "הסלון ופינת האוכל מלמעלה"],
  "stairs": [1352, 900, "גרם המדרגות מלמעלה"],
  "dining": [1352, 900, "פינת האוכל והמדרגות"],
  "dining-pool": [1352, 900, "פינת האוכל והבריכה מבעד לחלון"],
  "dining-stairs": [1352, 900, "שולחן האוכל, המדרגות והחלון העגול"],
  "kitchen": [1352, 900, "המטבח והאי"],
  "kitchen-island": [1352, 900, "האי במטבח"],
  "kitchen-marble": [1352, 900, "משטח העבודה והברז"],
  "kitchen-wall": [1352, 900, "משטח העבודה ופינת הקפה"],
  "bed-light": [1352, 900, "חדר שינה עם חלון גדול"],
  "bed-stone": [1352, 900, "חדר שינה עם קיר אבן"],
  "bed-stone-2": [1352, 900, "חדר שינה עם קיר אבן"],
  "bed-mirror": [1352, 900, "חדר שינה עם מראה עגולה מוארת"],
  "bed-mirror-2": [1352, 900, "חדר שינה עם מראה עגולה מוארת"],
  "bed-robes": [1352, 900, "חדר שינה עם טלוויזיה וחלוקים"],
  "bed-rose": [1352, 900, "חדר שינה"],
  "bath-double": [1352, 900, "חדר רחצה עם שני כיורים"],
  "bath-stone": [1352, 900, "חדר רחצה עם מקלחת"],
};

// הבית: [שם, מה יש בו לפי המודעה, תמונות]
const ROOMS = [
  ["הסלון", "ספה, שולחן סלון וטלוויזיה עם 85 אינץ'", ["living-long", "living", "above", "above-2"]],
  ["פינת האוכל", "שולחן גדול ל-14 אנשים ופינת אוכל קטנה", ["dining", "dining-stairs", "dining-pool"]],
  ["המטבח", "מכונת אספרסו, מקרר, פינת קפה, כיריים, תנור, מיקרוגל, מדיח כלים, בר מים וכלי אוכל ובישול", ["kitchen", "kitchen-island", "kitchen-marble", "kitchen-wall"]],
  ["חדרי השינה", "5 חדרי שינה: מיטה זוגית, טלוויזיה חכמה, ארון בגדים, מראה, שידות וספה", ["bed-mirror", "bed-light", "bed-stone", "bed-rose", "bed-mirror-2", "bed-robes", "bed-stone-2"]],
  ["חדרי הרחצה", "2 חדרי רחצה ו-3 חדרי שירותים עם מגבות ותחליבים", ["bath-double", "bath-stone"]],
];

// הקומות: [שם, מה יש, תמונות]. במודעה לא כתוב באיזו קומה כל חדר שינה, ולכן הם לא כאן
const FLOORS = {
  up: ["קומה עליונה", "גלריה שמשקיפה אל הסלון, ומרפסת מעל הבריכה.", ["above-2", "living-long", "stairs", "pool-house", "above"]],
  in: ["קומת הכניסה", "סלון עם טלוויזיה של 85 אינץ', שולחן גדול ל-14 אנשים, ומטבח עם מכונת אספרסו, כיריים, תנור ומדיח כלים.", ["dining-pool", "living", "dining-stairs", "kitchen", "kitchen-island"]],
  yard: ["החצר", "בריכה גדולה מחוממת שמקורה בחורף, ג'קוזי, מטבח חוץ, מנגל, פינות ישיבה ומיטות שיזוף.", ["pool-long", "jacuzzi-pool", "loungers", "yard-kitchen", "lawn", "covered-long"]],
};

// החצר: [כיתוב, תמונות, מרכז העיגול בתמונה]
const PORTS = [
  ["ג'קוזי זרמים", ["jacuzzi", "jacuzzi-pool", "jacuzzi-2", "covered-jacuzzi"], "42% 60%"],
  ["מטבח חוץ ובר", ["yard-kitchen", "yard-kitchen-2"], "38% 60%"],
  ["מנגל ומקרר", ["grill", "yard-kitchen-2"], "48% 60%"],
  ["פינת ישיבה", ["lawn"], "40% 60%"],
  ["סנוקר", ["snooker", "foosball"], "60% 70%"],
  ["מיטות שיזוף", ["loungers", "sunbeds"], "52% 60%"],
  ["פינג פונג", ["pingpong"], "46% 70%"],
  ["כדורסל", ["basketball"], "34% 50%"],
];

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["pool-long", "pool"], ["dining-stairs", "in"], ["bed-mirror", "room"], ["yard-kitchen", "yard"], ["kitchen", "in"], ["jacuzzi-pool", "yard"],
  ["bath-double", "bath"], ["pool", "pool"], ["above", "in"], ["lawn", "yard"], ["bed-light", "room"], ["covered-long", "pool"],
  ["living", "in"], ["pool-umbrella", "pool"], ["snooker", "yard"], ["bed-stone", "room"], ["kitchen-wall", "in"], ["loungers", "yard"],
  ["dining-pool", "in"], ["pool-leaves", "pool"], ["bath-stone", "bath"], ["grill", "yard"], ["bed-rose", "room"], ["stairs", "in"],
  ["covered", "pool"], ["living-long", "in"], ["jacuzzi", "yard"], ["bed-mirror-2", "room"], ["pool-house", "pool"], ["kitchen-island", "in"],
  ["pingpong", "yard"], ["covered-side", "pool"], ["dining", "in"], ["sunbeds", "yard"], ["bed-robes", "room"], ["pool-poufs", "pool"],
  ["above-2", "in"], ["basketball", "yard"], ["covered-end", "pool"], ["kitchen-marble", "in"], ["foosball", "yard"], ["bed-stone-2", "room"],
  ["pool-ledge", "pool"], ["jacuzzi-2", "yard"], ["covered-tv", "pool"], ["yard-kitchen-2", "yard"], ["covered-jacuzzi", "pool"],
];
const GAL_TABS = [["all", "הכל"], ["pool", "הבריכה"], ["yard", "החצר"], ["in", "סלון ומטבח"], ["room", "חדרי שינה"], ["bath", "חדרי רחצה"]];

// חוות דעת מ-Weekend, מילה במילה: [שם, תאריך, כותרת, טקסט]
const REVIEWS = [
  ["דנה פ.", "דצמבר 2026", "מקום מדהיםםםםם", "התארחנו כל המשפחה המורחבת בוילה דוד והחוויה הייתה פשוט יוצאת מן הכלל. הכל היה מדויק, נקי, עם עיצוב מדהים ומפנק. מורגש שחשבו על כל פרט. החצר היא גולת הכותרת – בריכה מחוממת, גריל, טלוויזיה והכל בסטייל. המטבח מאובזר ברמה גבוהה, ולמרות המרחבים הגדולים נשמרה אווירה נעימה וחמימה. מעל הכל, משה הבעלים הכי נחמד ושירותי שיש – ממליצים מכל הלב!"],
  ["אוראל א.", "יולי 2026", "ווואווו חלום אחד גדול", "וואו, פשוט וילה מטורפת! היינו בה והיינו כל כך מרוצים, מהרגע הראשון ועד האחרון. רואים שהשקיעו וחשבו באמת על כל הפרטים הקטנים – הכול היה מפנק, נוח, נקי ומוקפד, והתחושה היא שפשוט אפשר להגיע ולהרגיש בבית. והכי חשוב – מה שרואים בתמונות, זה בדיוק מה שמקבלים במציאות, ואפילו יותר! הווילה מהממת, מפנקת ומאובזרת ברמה גבוהה, ופשוט היה לנו כיף להתארח בה. ממליצה בחום לכל מי שמחפש מקום ברמה גבוהה לחופשה מושלמת"],
  ["אביטל א.", "יולי 2026", "מקום מושלם,מדהים עיצוב עכשיו,יותר יפה במציאות.", "נקי,מסודר בריכה וג'קוזי חוץ חדשים, יוקרתיים ונקיים. מטבח חוץ מהמם,מטבח פנים מאובזר ברמה גבוהה עם פינוקים. חדרים נקיים ומעוצבים ברמה גבוהה, משה איש הקשר זמין ומאיר פנים תמיד.הגיע ביום השני והביא לנו פינוקים. חוויה בלתי נשכחת,מרוב שנהננו לא יצאנו מהוילה.פרט לתפילות ולקניות והכל קרוב לוילה. ב\"ה היה מושלם והשאיר טעם של עוד... ממליצה בחום על אחוזת דוד בחצור הגלילית."],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => imgs.forEach((im, i) => { im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); });
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- liquid glass ----------
// The light on a glass button follows the mouse.
addEventListener("pointermove", (e) => {
  const g = e.pointerType === "mouse" && e.target.closest && e.target.closest(".btn,.glass,.drop");
  if (!g) return;
  const r = g.getBoundingClientRect();
  g.style.setProperty("--mx", e.clientX - r.left + "px"); g.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });
// Chrome on a computer can also bend the picture behind the glass, near its edge, like a real lens. Elsewhere the glass stays frosted.
(() => {
  const chromium = navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === "Chromium");
  if (!chromium || !matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-transparency:reduce)").matches) return;
  const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", 0); svg.setAttribute("height", 0); svg.setAttribute("aria-hidden", "true"); svg.style.position = "absolute";
  document.body.append(svg);
  const map = (w, h, rad, bezel) => {          // red and green say how far, and which way, each point is pushed
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"), im = x.createImageData(w, h), d = im.data, R = Math.min(rad, w / 2, h / 2);
    for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
      const px = k + 0.5 - w / 2, py = j + 0.5 - h / 2, qx = Math.abs(px) - (w / 2 - R), qy = Math.abs(py) - (h / 2 - R);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy), dist = R - len - Math.min(Math.max(qx, qy), 0);
      let nx = 0, ny = 0;
      if (len > 0) { nx = (ox / len) * Math.sign(px); ny = (oy / len) * Math.sign(py); } else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
      const m = dist < bezel ? Math.pow(1 - Math.max(dist, 0) / bezel, 2.2) : 0;
      d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return c.toDataURL();
  };
  $$("[data-lens]").forEach((el, n) => {
    let last = "";
    const make = () => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight), key = w + "x" + h;
      if (!w || !h || key === last) return;
      last = key;
      const cs = getComputedStyle(el), rad = parseFloat(cs.borderTopLeftRadius) || 0, big = h > 120;
      let f = $("#lens" + n, svg);
      if (!f) { f = document.createElementNS(NS, "filter"); f.id = "lens" + n; svg.append(f); }
      for (const [a, v] of [["filterUnits", "userSpaceOnUse"], ["x", 0], ["y", 0], ["width", w], ["height", h], ["color-interpolation-filters", "sRGB"]]) f.setAttribute(a, v);
      f.innerHTML = `<feImage href="${map(w, h, rad, big ? 34 : h * 0.42)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${big ? 9 : 2.5}" result="b"/><feDisplacementMap in="b" in2="m" scale="${big ? 70 : 46}" xChannelSelector="R" yChannelSelector="G"/>`;
      el.style.setProperty("--lens", `url(#lens${n})`);
      el.classList.add("lens");
    };
    new ResizeObserver(make).observe(el);
  });
})();

// ---------- the house: rods that open into rooms ----------
(() => {
  const box = $(".slats");
  box.innerHTML = ROOMS.map(([n, t, ph], i) => `<article class="slat${i ? "" : " open"}" data-n="${i}">
    ${ph.map((k, j) => `<img data-k="${k}" ${j ? `data-src="${photo(k)}"` : `src="${photo(k)}" loading="lazy" class="on"`} width="1352" height="900" alt="${esc(PHOTOS[k][2])}">`).join("")}
    <button type="button" class="slat-tab" aria-expanded="${!i}" aria-controls="room${i}"><span>${esc(n)}</span></button>
    <div class="slat-in" id="room${i}">
      <button type="button" class="slat-zoom" aria-label="הגדלת התמונות: ${esc(n)}"></button>
      ${ph.length > 1 ? `<div class="slat-nav"><button type="button" class="drop" data-d="-1" aria-label="התמונה הקודמת"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button><button type="button" class="drop" data-d="1" aria-label="התמונה הבאה"><svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg></button></div>` : ""}
      <div class="slat-txt glass"><h3>${esc(n)}</h3><p>${esc(t)}</p></div>
    </div></article>`).join("");
  const slats = $$(".slat", box);
  const show = (s, d) => { const im = $$("img", s), at = im.findIndex((x) => x.classList.contains("on")), n = (at + d + im.length) % im.length, el = im[n]; if (el.dataset.src) { el.src = el.dataset.src; delete el.dataset.src; } const sw = () => { im.forEach((x) => x.classList.toggle("on", x === el)); }; el.decode ? el.decode().then(sw, sw) : sw(); };
  box.addEventListener("click", (e) => {
    const s = e.target.closest(".slat"); if (!s) return;
    const d = e.target.closest("[data-d]"), tab = e.target.closest(".slat-tab");
    if (d) return show(s, +d.dataset.d);
    if (tab) { slats.forEach((x) => { const on = x === s; x.classList.toggle("open", on); $(".slat-tab", x).setAttribute("aria-expanded", on); }); return; }
    const z = e.target.closest(".slat-zoom");
    if (z) { const list = ROOMS[+s.dataset.n][2]; openLb(list, list.indexOf($("img.on", s).dataset.k), z); }
  });
})();
$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- the floors: a part of the drawing, and its photos ----------
(() => {
  const box = $(".fl-pic"), cap = $(".fl-cap"), txt = $(".fl-txt"), tabs = $(".fl-tabs"), parts = $$(".cut .lv");
  tabs.innerHTML = Object.keys(FLOORS).map((k) => `<button type="button" data-lv="${k}">${esc(FLOORS[k][0])}</button>`).join("");
  let lv = "in", at = 0, z = 0;
  const show = async (n) => {
    const list = FLOORS[lv][2], me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    cap.innerHTML = `${esc(c)} <span dir="ltr">${at + 1} / ${list.length}</span>`;
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" }).finished;
    old.forEach((o) => o.remove());
  };
  const pick = (k) => {
    lv = k; txt.textContent = FLOORS[k][1];
    parts.forEach((g) => g.classList.toggle("on", g.dataset.lv === k));
    $$("button", tabs).forEach((b) => b.setAttribute("aria-pressed", b.dataset.lv === k));
    show(0);
  };
  parts.forEach((g) => g.addEventListener("click", () => pick(g.dataset.lv)));
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pick(b.dataset.lv); });
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".slat-zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(FLOORS[lv][2], at, zoom);
  });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); pick(lv); } }, { rootMargin: "700px" }).observe(box);
})();

// ---------- the pool, open and covered: drag the roof over it ----------
(() => {
  const fig = $(".roof"), rng = $("input", fig), btns = $$("[data-roof]"), sw = $(".roof-sw");
  let v = 0, raf = 0;
  const set = (n) => { v = Math.max(0, Math.min(100, n)); fig.style.setProperty("--cut", v + "%"); rng.value = Math.round(v); const c = v >= 50; sw.classList.toggle("closed", c); btns.forEach((b) => b.setAttribute("aria-pressed", (b.dataset.roof === "closed") === c)); };
  const glide = (to) => {
    cancelAnimationFrame(raf); if (reduce) return set(to);
    const from = v, t0 = performance.now(), ms = 1100;
    const f = (now) => { const t = Math.min(1, (now - t0) / ms); set(from + (to - from) * (1 - Math.pow(1 - t, 3))); if (t < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
  };
  btns.forEach((b) => (b.onclick = () => glide(b.dataset.roof === "closed" ? 100 : 0)));
  rng.addEventListener("input", () => { cancelAnimationFrame(raf); set(+rng.value); });
  let drag = false;
  const at = (e) => { const r = fig.getBoundingClientRect(); set(((r.right - e.clientX) / r.width) * 100); };
  fig.addEventListener("pointerdown", (e) => { if (e.button) return; cancelAnimationFrame(raf); drag = { x: e.clientX, y: e.clientY, on: e.pointerType === "mouse" || !!e.target.closest(".roof-line") }; if (drag.on) { fig.setPointerCapture(e.pointerId); if (e.pointerType === "mouse") at(e); } });
  fig.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (!drag.on) { const dx = Math.abs(e.clientX - drag.x); if (dx < 8 || dx < Math.abs(e.clientY - drag.y)) return; drag.on = true; fig.setPointerCapture(e.pointerId); }
    at(e);
  });
  ["pointerup", "pointercancel"].forEach((n) => fig.addEventListener(n, () => (drag = false)));
  // a first look: the roof peeks in once, so it is clear that it moves
  const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (v === 0) glide(38); }, { threshold: 0.55 });
  io.observe(fig);
})();

// ---------- round windows of the yard ----------
(() => {
  const rail = $(".ports"), [prev, next] = $$(".ports-head .rail-nav button");
  rail.innerHTML = PORTS.map(([t, ph, pos], i) => `<button type="button" data-i="${i}" aria-label="הגדלה: ${esc(t)}"><span class="disc"><img src="${thumb(ph[0])}" width="680" height="453" alt="${esc(PHOTOS[ph[0]][2])}" style="object-position:${pos}" loading="lazy"></span><span>${esc(t)}</span></button>`).join("");
  const go = (d) => rail.scrollBy({ left: -d * rail.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });   // RTL: forward is negative
  prev.onclick = () => go(-1); next.onclick = () => go(1);
  const state = () => { const x = Math.abs(rail.scrollLeft), max = rail.scrollWidth - rail.clientWidth; prev.disabled = x < 4; next.disabled = x > max - 4; prev.parentElement.hidden = max < 4; };
  rail.addEventListener("scroll", state, { passive: true }); addEventListener("resize", state); state();
  rail.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(PORTS[+b.dataset.i][1], 0, b); });
})();

// ---------- reviews ----------
$(".revs").innerHTML = REVIEWS.map(([n, d, h, t]) => `<article><h3>${esc(h)}</h3><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></article>`).join("");
$$(".revs article").forEach((a) => {          // on phones a long review opens in full with a tap
  const p = $("p", a);
  document.fonts.ready.then(() => {
    if (p.scrollHeight <= p.clientHeight + 4) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "rd"; b.textContent = "להמשך קריאה";
    b.onclick = () => { a.classList.add("open"); b.remove(); };
    p.after(b);
  });
});

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = innerWidth <= 760 ? 8 : 12, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b> · בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b> · עזיבה: <b>${heDate(cout)}</b> · ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "ahuzat-david-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

