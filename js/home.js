/* 首頁 */
renderHeader("home");

/* 出發倒數 */
function tickCountdown() {
  const el = document.getElementById("countdown");
  const label = document.getElementById("countdownLabel");
  let t = timeLeft(TRIP.start);
  if (t) {
    label.textContent = "距離 JL802 起飛（2/6 10:40 台灣時間）";
  } else if ((t = timeLeft(TRIP.end))) {
    el.innerHTML = `<div class="unit"><span class="num">旅行中 🎉</span></div>`;
    label.textContent = "";
    return;
  } else {
    el.innerHTML = `<div class="unit"><span class="num">平安回家 🏠</span></div>`;
    label.textContent = "";
    return;
  }
  el.innerHTML = [["d", "天"], ["h", "時"], ["m", "分"], ["s", "秒"]]
    .map(([k, l]) => `<div class="unit"><span class="num">${String(t[k]).padStart(k === "d" ? 1 : 2, "0")}</span><span class="lbl">${l}</span></div>`).join("");
}

function renderDeadlines() {
  document.getElementById("deadlines").innerHTML = DEADLINES.map(d => {
    const past = !timeLeft(d.when);
    return `<div class="card deadline ${past ? "past" : ""}">
      <div class="label">⏰ ${escapeHtml(d.title)}</div>
      <div class="when">${escapeHtml(d.whenText)}</div>
      <span class="left" data-when="${d.when}">${leftText(d.when)}</span>
      <p>${escapeHtml(d.text)}</p>
      <a class="btn sm" href="${d.link}" target="_blank" rel="noopener">${escapeHtml(d.linkText)} ↗</a>
    </div>`;
  }).join("");
}
function tickDeadlines() {
  document.querySelectorAll(".deadline .left").forEach(el => { el.textContent = leftText(el.dataset.when); });
}

document.getElementById("changes").innerHTML = CHANGES.map(c =>
  `<tr><td>${escapeHtml(c.what)}</td><td class="before">${escapeHtml(c.before)}</td><td class="after">${escapeHtml(c.after)}</td></tr>`).join("");

document.getElementById("flights").innerHTML = FLIGHTS.map((f, i) => `
  <div class="card flight ${i ? "back" : ""}">
    <div class="dir">${f.dir}</div>
    <div class="muted">${f.dateText}</div>
    <h3 style="margin:0">${f.no}<span class="muted" style="font-size:.85rem">・${escapeHtml(f.airline)}</span></h3>
    <div class="route">
      <div class="pt"><div class="time">${f.from.time}</div><div class="code">${f.from.code}</div><div class="nm">${f.from.name} ${f.from.term}</div></div>
      <div class="line"><span>✈︎ ${escapeHtml(f.duration)}</span></div>
      <div class="pt"><div class="time">${f.to.time}</div><div class="code">${f.to.code}</div><div class="nm">${f.to.name} ${f.to.term}</div></div>
    </div>
    <div class="muted small">🍱 ${escapeHtml(f.meal)}・時間皆為當地時間</div>
    <div class="seats">${f.seats.map(s => `<div><span>${escapeHtml(s.name)}</span><b>${s.seat}</b></div>`).join("")}</div>
  </div>`).join("");
document.getElementById("baggage").textContent = "🧳 " + BAGGAGE_NOTE;

const est = HOTEL_ESTIMATE.rooms.reduce((a, b) => a + b, 0) * HOTEL_ESTIMATE.nights;
document.getElementById("hotels").innerHTML = HOTELS.map(h => `
  <div class="card hotel">
    <span class="tag ${h.status === "ok" ? "ok" : "todo"}">${escapeHtml(h.statusText)}</span>
    <span class="tag">${escapeHtml(h.nights)}</span>
    <h3>${escapeHtml(h.name)}</h3>
    <div class="en">${escapeHtml(h.en)}<br>📍 ${escapeHtml(h.address)}</div>
    <ul>${h.details.map(d => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
    ${h.id === "monday-asakusabashi" ? `<p class="muted small">💰 8 人分 3 間（3＋3＋2）依 Emma 報價估算：每晚約 NT$${(est / HOTEL_ESTIMATE.nights).toLocaleString()}，3 晚約 <b>NT$${est.toLocaleString()}</b>（不含城市稅，實際金額以訂房確認信為準）</p>` : ""}
    ${h.link ? `<a class="btn sm" href="${h.link}" target="_blank" rel="noopener">飯店官網 ↗</a>` : ""}
    <a class="btn sm ghost" href="${h.map}" target="_blank" rel="noopener">Google 地圖 ↗</a>
  </div>`).join("");

document.getElementById("transfers").innerHTML = `<tr><th>日期</th><th>時間</th><th>路線</th></tr>` + TRANSFERS.map(t => `
  <tr><td style="white-space:nowrap">${escapeHtml(t.date)}</td><td>${escapeHtml(t.time)}</td>
  <td>${escapeHtml(t.from)} → <b>${escapeHtml(t.to)}</b><div class="muted small">${escapeHtml(t.note)}</div></td></tr>`).join("");
document.getElementById("transferNote").textContent = "🚐 " + TRANSFER_NOTE;

document.getElementById("dayMini").innerHTML = DAYS.map(d => `
  <a class="card day-mini" style="--c:${d.color}" href="itinerary.html#day${d.day}">
    <div class="d">DAY ${d.day}・${d.dateText}・${d.lunar}</div>
    <h3>${escapeHtml(d.title)}</h3>
    <p>${d.items.filter(i => i.spot).map(i => escapeHtml(getSpot(i.spot).name.replace(/（.*?）/g, ""))).filter((v, i, a) => a.indexOf(v) === i).join("・")}</p>
  </a>`).join("");

/* 待辦 */
function renderTodos() {
  const done = store.get("todos", {});
  const n = TODOS.filter(t => done[t.id]).length;
  document.getElementById("todoCount").textContent = `已完成 ${n} / ${TODOS.length}`;
  document.getElementById("todoBar").style.width = `${n / TODOS.length * 100}%`;
  document.getElementById("todos").innerHTML = TODOS.map(t => `
    <li class="${done[t.id] ? "done" : ""}">
      <input type="checkbox" id="${t.id}" ${done[t.id] ? "checked" : ""}>
      <label for="${t.id}">${escapeHtml(t.text)}</label>
      <span class="due">${escapeHtml(t.due)}</span>
    </li>`).join("");
}
document.getElementById("todos").addEventListener("change", e => {
  const done = store.get("todos", {});
  if (e.target.checked) done[e.target.id] = true; else delete done[e.target.id];
  store.set("todos", done);
  renderTodos();
});

renderDeadlines();
renderTodos();
tickCountdown();
setInterval(() => { tickCountdown(); tickDeadlines(); }, 1000);
renderFooter();
