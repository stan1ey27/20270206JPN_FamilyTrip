/* 地圖頁：全部景點／每天路線／備用景點 */
renderHeader("map");
/* 工具列要在導覽列下面 */
document.querySelector(".site-header").after(document.getElementById("mapTabs"));

const map = L.map("map", { zoomControl: true }).setView([35.69, 139.77], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const layer = L.layerGroup().addTo(map);
const BACKUP_IDS = [...new Set(BACKUP.flatMap(b => b.spots))].filter(id => !daysOfSpot(id).length);
const VIEWS = [
  { id: "all", label: "全部", color: "#24356B" },
  ...DAYS.map(d => ({ id: `day${d.day}`, label: `Day ${d.day} ${d.dateText}`, color: d.color, day: d })),
  { id: "backup", label: "備用景點", color: "#8A8797" },
];

document.getElementById("mapTabs").innerHTML = VIEWS.map(v =>
  `<button class="chip" style="--c:${v.color}" data-view="${v.id}">${v.label}</button>`).join("");

function pinIcon(color, text) {
  return L.divIcon({
    className: "", iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28],
    html: `<div class="pin" style="--c:${color}"><span>${text}</span></div>`,
  });
}

let markers = {};
function show(viewId, focusId) {
  const v = VIEWS.find(x => x.id === viewId) || VIEWS[0];
  document.querySelectorAll("#mapTabs .chip").forEach(c => c.classList.toggle("active", c.dataset.view === v.id));
  layer.clearLayers();
  markers = {};

  let list;
  if (v.day) {
    const ids = v.day.items.map(i => i.spot).filter(Boolean);
    list = ids.filter((id, i) => ids.indexOf(id) === i).map(getSpot);
  } else if (v.id === "backup") {
    list = BACKUP_IDS.map(getSpot);
  } else {
    list = SPOTS;
  }

  list.forEach((s, i) => {
    const days = daysOfSpot(s.id);
    const color = v.day ? v.color : (days[0]?.color || "#8A8797");
    const label = v.day ? i + 1 : catOf(s).icon;
    const m = L.marker([s.lat, s.lng], { icon: pinIcon(color, label) })
      .bindPopup(`<h4>${escapeHtml(s.name)}</h4><div class="muted">${days.map(d => "Day " + d.day).join("・") || "備用"}</div>
        <p>${escapeHtml(s.summary || "")}</p>
        <button class="linkish" onclick="openSpot('${s.id}')">看介紹</button>
        <a class="linkish" href="${gmapsDir(s)}" target="_blank" rel="noopener">Google 導航</a>`)
      .addTo(layer);
    markers[s.id] = m;
  });

  if (v.day && list.length > 1) {
    L.polyline(list.map(s => [s.lat, s.lng]), { color: v.color, weight: 4, opacity: .7, dashArray: "8 8" }).addTo(layer);
  }

  document.getElementById("sidebar").innerHTML = (v.day ? `<div class="item" style="cursor:default;display:block"><b>Day ${v.day.day}・${escapeHtml(v.day.title)}</b><p>${escapeHtml(v.day.intro)}</p></div>` : "") +
    list.map((s, i) => {
      const days = daysOfSpot(s.id);
      const color = v.day ? v.color : (days[0]?.color || "#8A8797");
      return `<div class="item" data-id="${s.id}" style="--c:${color}">
        <span class="num">${v.day ? i + 1 : catOf(s).icon}</span>
        <div><h4>${escapeHtml(s.name)}</h4><p>${days.map(d => "Day " + d.day).join("・") || "備用"}・${escapeHtml(s.summary || "")}</p></div>
      </div>`;
    }).join("");

  const bounds = L.latLngBounds(list.map(s => [s.lat, s.lng]));
  if (focusId && markers[focusId]) {
    map.setView(markers[focusId].getLatLng(), 15);
    markers[focusId].openPopup();
  } else if (list.length === 1) {
    map.setView(bounds.getCenter(), 14);
  } else if (list.length) {
    map.fitBounds(bounds, { padding: [30, 30] });
  }
}

document.getElementById("mapTabs").addEventListener("click", e => {
  const c = e.target.closest("[data-view]");
  if (c) { history.replaceState(null, "", "#" + c.dataset.view); show(c.dataset.view); }
});
document.getElementById("sidebar").addEventListener("click", e => {
  const it = e.target.closest(".item[data-id]");
  if (!it) return;
  document.querySelectorAll(".map-sidebar .item").forEach(x => x.classList.toggle("on", x === it));
  const m = markers[it.dataset.id];
  map.setView(m.getLatLng(), Math.max(map.getZoom(), 15));
  m.openPopup();
});

function fromHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (VIEWS.some(v => v.id === h)) return show(h);
  if (getSpot(h)) return show("all", h);
  show("all");
}
window.addEventListener("hashchange", fromHash);
fromHash();
