/* 共用：導覽列、頁尾、本機儲存、倒數、景點詳細視窗、照片 */

const MODE_ICONS = { train: "🚆", subway: "🚇", bus: "🚌", monorail: "🚝", walk: "🚶", taxi: "🚕", plane: "✈️", ferry: "⛴️" };
const PAGES = [
  { id: "home", href: "index.html", icon: "🏠", label: "總覽" },
  { id: "plan", href: "itinerary.html", icon: "🗓️", label: "行程" },
  { id: "map", href: "map.html", icon: "🗺️", label: "地圖" },
  { id: "spots", href: "spots.html", icon: "⛩️", label: "景點" },
  { id: "tds", href: "disneysea.html", icon: "🌋", label: "海洋攻略" },
  { id: "guide", href: "guide.html", icon: "🎒", label: "實用" },
];

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 無痕模式 */ } },
};

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderHeader(active) {
  const links = PAGES.map(p => `<a href="${p.href}" class="${p.id === active ? "active" : ""}"><span class="ico">${p.icon}</span>${p.label}</a>`).join("");
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="container header-inner">
      <a class="brand" href="index.html"><span class="brand-mark">東</span><span>東京甩尾 <small>2027.2.6–2.10</small></span></a>
      <nav class="nav">${links}</nav>
    </div>`;
  document.body.prepend(header);
  const tab = document.createElement("nav");
  tab.className = "tabbar";
  tab.innerHTML = links;
  document.body.append(tab);
}

function renderFooter() {
  const f = document.createElement("footer");
  f.className = "site-footer";
  f.innerHTML = `<div class="bye">🌸 いってきます！祝大家玩得開心 🗼</div>
    開放時間、票價、交通資訊僅供參考，請以各官網與當天公告為準。<br>
    地圖 © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 貢獻者・照片來自 Wikimedia Commons（作者與授權見景點詳細）・字型 jf open 粉圓`;
  document.body.append(f);
}

/* ---------- 倒數 ---------- */
function timeLeft(iso) {
  const ms = new Date(iso) - new Date();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
}
function leftText(iso) {
  const t = timeLeft(iso);
  if (!t) return "已開賣";
  if (t.d > 0) return `還有 ${t.d} 天 ${t.h} 小時`;
  return `還有 ${t.h} 小時 ${t.m} 分 ${t.s} 秒`;
}

/* ---------- 景點 ---------- */
function getSpot(id) { return SPOTS.find(s => s.id === id); }
function daysOfSpot(id) { return DAYS.filter(d => d.items.some(i => i.spot === id)); }
function catOf(s) { return CATEGORIES[s.cat] || { name: "", icon: "📍" }; }
function gmapsDir(s) {
  return `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}&travelmode=transit`;
}

function photoDiv(s, extra = "", pill = "") {
  const url = s.wiki ? `images/${s.id}.jpg` : "";
  return `<div class="photo ${extra}" ${url ? `data-photo="${url}"` : ""} role="img" aria-label="${escapeHtml(s.name)}">
      <span class="pi">${catOf(s).icon}</span>${pill}</div>`;
}
function loadImages(root = document) {
  root.querySelectorAll("[data-photo]:not(.has-photo)").forEach(el => {
    const url = el.dataset.photo;
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url("${url}")`; el.classList.add("has-photo"); };
    img.src = url;
  });
}
function photoCredit(s) {
  const c = typeof PHOTO_CREDITS !== "undefined" && PHOTO_CREDITS[s.id];
  if (!c) return "";
  return `📷 <a href="${escapeHtml(c.url)}" target="_blank" rel="noopener">${escapeHtml(c.author)}</a>・${escapeHtml(c.license)}・Wikimedia Commons`;
}

/* 景點詳細：用 <dialog> 彈出 */
function openSpot(id) {
  const s = getSpot(id);
  if (!s) return;
  let dlg = document.getElementById("spotDialog");
  if (!dlg) {
    dlg = document.createElement("dialog");
    dlg.id = "spotDialog";
    dlg.className = "sheet";
    document.body.append(dlg);
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  }
  const days = daysOfSpot(id);
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : "";
  dlg.innerHTML = `
    <button class="close" aria-label="關閉" onclick="this.closest('dialog').close()">✕</button>
    ${photoDiv(s)}
    <div class="inner">
      <div>${days.map(d => `<span class="tag" style="background:${d.color};color:#fff">Day ${d.day}・${d.dateText}</span>`).join("")}<span class="tag">${catOf(s).icon} ${catOf(s).name}</span></div>
      <h2 style="margin:6px 0 0">${escapeHtml(s.name)}</h2>
      <div class="muted">${escapeHtml(s.en || "")}</div>
      <p><b>${escapeHtml(s.summary || "")}</b></p>
      <p>${escapeHtml(s.description || "")}</p>
      <dl>
        ${row("開放時間", escapeHtml(s.hours))}
        ${row("門票", escapeHtml(s.ticket))}
        ${s.transport ? `<dt>交通</dt><dd><ul class="tr">${s.transport.map(t => `<li><span>${MODE_ICONS[t.mode] || "•"}</span><span>${escapeHtml(t.text)}</span></li>`).join("")}</ul></dd>` : ""}
      </dl>
      ${s.tips ? `<div class="tip">💡 ${escapeHtml(s.tips)}</div>` : ""}
      <div>
        <a class="btn" href="${gmapsDir(s)}" target="_blank" rel="noopener">🧭 Google 導航</a>
        <a class="btn ghost" href="map.html#${s.id}">🗺️ 在地圖上看</a>
        ${s.website ? `<a class="btn ghost" href="${s.website}" target="_blank" rel="noopener">🔗 官網</a>` : ""}
        ${s.guide ? `<a class="btn shu" href="${s.guide}">🌋 看攻略</a>` : ""}
      </div>
      <div class="credit">${photoCredit(s)}</div>
    </div>`;
  loadImages(dlg);
  dlg.showModal();
  dlg.scrollTop = 0;
}
