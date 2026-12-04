/* 迪士尼海洋攻略頁 */
renderHeader("tds");

const tdsDeadline = DEADLINES.find(d => d.id === "tds-ticket");
const tick = () => { document.getElementById("tdsLeft").textContent = timeLeft(tdsDeadline.when) ? "12/7 13:00・" + leftText(tdsDeadline.when) : "已開賣，快搶！"; };
tick(); setInterval(tick, 1000);

/* ---------- 示意圖 ---------- */
const LAYOUT = {
  med: { x: 400, y: 488, rx: 150, ry: 62 },
  mi:  { x: 400, y: 292, rx: 84, ry: 72 },
  awf: { x: 650, y: 440, rx: 112, ry: 80 },
  pd:  { x: 676, y: 254, rx: 96, ry: 74 },
  lrd: { x: 500, y: 128, rx: 124, ry: 66 },
  fs:  { x: 246, y: 98, rx: 128, ry: 64 },
  ac:  { x: 150, y: 262, rx: 100, ry: 78 },
  ml:  { x: 160, y: 420, rx: 92, ry: 62 },
};
const svg = document.getElementById("tdsSvg");
let html = `
  <defs><pattern id="wv" width="24" height="12" patternUnits="userSpaceOnUse"><path d="M0 10 Q6 4 12 10 T24 10" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/></pattern></defs>
  <rect x="0" y="0" width="800" height="640" rx="20" fill="#D5ECF7"/>
  <rect x="0" y="0" width="800" height="640" rx="20" fill="url(#wv)"/>
  <path d="M400 560 C 250 560 120 500 120 380 C 120 220 220 120 400 120 C 580 120 700 220 700 380 C 700 500 550 560 400 560 Z" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".9"/>
  <path d="M400 560 C 250 560 120 500 120 380 C 120 220 220 120 400 120 C 580 120 700 220 700 380 C 700 500 550 560 400 560 Z" fill="none" stroke="#E6D9BF" stroke-width="10" stroke-dasharray="2 14" stroke-linecap="round"/>
  <path d="M330 160 Q 300 140 270 140" stroke="#E6D9BF" stroke-width="10" fill="none" stroke-linecap="round"/>`;
TDS_PORTS.forEach(p => {
  const l = LAYOUT[p.id];
  const extra = p.id === "mi"
    ? `<path d="M${l.x - 60} ${l.y + 34} L${l.x - 12} ${l.y - 50} Q${l.x} ${l.y - 60} ${l.x + 12} ${l.y - 50} L${l.x + 60} ${l.y + 34} Z" fill="#8C6B5A"/><path d="M${l.x - 14} ${l.y - 48} Q${l.x} ${l.y - 76} ${l.x + 18} ${l.y - 62}" stroke="#E9573F" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : p.id === "med" ? `<ellipse cx="${l.x}" cy="${l.y - 10}" rx="${l.rx - 50}" ry="${l.ry - 34}" fill="#9FD0EA"/>` : "";
  html += `<g class="port" data-port="${p.id}" tabindex="0" role="button" aria-label="${p.name}">
    <ellipse class="blob" cx="${l.x}" cy="${l.y}" rx="${l.rx}" ry="${l.ry}" fill="${p.color}" fill-opacity=".85" stroke="#fff" stroke-width="3"/>
    ${extra}
    <text x="${l.x}" y="${l.y + (p.id === "mi" ? 58 : 6)}" text-anchor="middle" font-size="22" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width="3" paint-order="stroke">${p.name}</text>
    <text x="${l.x}" y="${l.y + (p.id === "mi" ? 76 : 26)}" text-anchor="middle" font-size="12" fill="#fff" stroke="rgba(0,0,0,.3)" stroke-width="2" paint-order="stroke">${p.rides.length} 項設施</text>
  </g>`;
});
html += `<g><rect x="330" y="574" width="140" height="40" rx="12" fill="#24356B"/><text x="400" y="600" text-anchor="middle" font-size="17" fill="#fff" font-family="Huninn, sans-serif">🚪 入口</text></g>
  <text x="560" y="610" font-size="12" fill="#5B7A8C" font-family="Huninn, sans-serif">↑ 米拉柯斯塔飯店就在入口</text>
  <text x="20" y="30" font-size="13" fill="#5B7A8C" font-family="Huninn, sans-serif">示意圖・非實際比例</text>`;
svg.innerHTML = html;

const stars = n => "🔥".repeat(n);
function showPort(id) {
  const p = TDS_PORTS.find(x => x.id === id);
  svg.querySelectorAll(".port").forEach(g => g.classList.toggle("on", g.dataset.port === id));
  document.getElementById("portPanel").innerHTML = `
    <h3><span class="dot" style="background:${p.color}"></span>${p.name}<span class="muted" style="font-size:.8rem">${p.en}</span></h3>
    <p class="muted" style="margin-top:0">${escapeHtml(p.intro)}</p>
    ${p.rides.map(r => `<div class="ride">
      <div class="nm"><b>${escapeHtml(r.name)}${r.pay ? `<span class="pay ${r.pay}">${r.pay}</span>` : ""}</b><span class="thrill">${stars(r.thrill)}</span></div>
      <div class="en">${escapeHtml(r.en)}</div>
      ${r.note ? `<p>${escapeHtml(r.note)}</p>` : ""}
    </div>`).join("")}
    ${p.shows.map(s => `<div class="ride"><div class="nm"><b>🎆 ${escapeHtml(s.name)}</b></div><p>${escapeHtml(s.note)}</p></div>`).join("")}
    ${p.food ? `<p class="small" style="margin-bottom:0">🍴 ${escapeHtml(p.food)}</p>` : ""}`;
}
svg.addEventListener("click", e => { const g = e.target.closest(".port"); if (g) showPort(g.dataset.port); });
svg.addEventListener("keydown", e => { if (e.key === "Enter") { const g = e.target.closest(".port"); if (g) showPort(g.dataset.port); } });
showPort("med");

/* ---------- 路線 ---------- */
document.getElementById("plan").innerHTML = TDS_PLAN.map(p => `<li><span class="t">${p.time}</span><span>${escapeHtml(p.text)}</span></li>`).join("");

/* ---------- 排行 ---------- */
const all = TDS_PORTS.flatMap(p => p.rides.map(r => ({ ...r, port: p })));
const order = { DPA: 0, PP: 1 };
all.sort((a, b) => b.thrill - a.thrill || (order[a.pay] ?? 2) - (order[b.pay] ?? 2));
document.getElementById("rank").innerHTML = `<thead><tr><th>設施</th><th>區域</th><th>刺激度</th><th>通關</th></tr></thead><tbody>` +
  all.filter(r => r.thrill >= 2 || r.pay).map(r => `<tr>
    <td>${escapeHtml(r.name)}<div class="muted small">${escapeHtml(r.note)}</div></td>
    <td style="white-space:nowrap"><span class="dot" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${r.port.color}"></span> ${r.port.name}</td>
    <td class="thrill">${stars(r.thrill)}</td>
    <td>${r.pay ? `<span class="pay ${r.pay}">${r.pay}</span>` : "—"}</td>
  </tr>`).join("") + "</tbody>";

document.getElementById("appSteps").innerHTML = TDS_APP_STEPS.map(s => `<li>${escapeHtml(s)}</li>`).join("");
document.getElementById("tips").innerHTML = TDS_TIPS.map(t => `<div class="card tip-card"><div class="ic">${t.icon}</div><h3>${escapeHtml(t.title)}</h3><p>${escapeHtml(t.text)}</p></div>`).join("");

renderFooter();
