/* 每日行程頁 */
renderHeader("plan");

const tabs = document.getElementById("dayTabs");
tabs.innerHTML = DAYS.map(d => `<a href="#day${d.day}" style="--c:${d.color}" data-day="${d.day}">Day ${d.day}<small>${d.dateText}</small></a>`).join("");

document.getElementById("days").innerHTML = DAYS.map(d => `
  <article class="day" id="day${d.day}" style="--c:${d.color}">
    <div class="day-head">
      <div class="no">DAY ${d.day}・${d.dateText}・農曆${d.lunar}</div>
      <h2>${escapeHtml(d.title)}</h2>
      <span class="badge">${escapeHtml(d.badge)}</span>
    </div>
    <div class="day-body">
      <p class="intro">${escapeHtml(d.intro)}</p>
      ${d.weather ? `<div class="weather">🌡️ ${escapeHtml(d.weather)}</div>` : ""}
      <ol class="timeline">
        ${d.items.map(i => {
          const s = i.spot && getSpot(i.spot);
          return `<li>
            <div class="t">${escapeHtml(i.time)}</div>
            <div>
              <h4>${escapeHtml(i.title)}</h4>
              ${i.sub ? `<div class="s">${escapeHtml(i.sub)}</div>` : ""}
              ${i.text ? `<p>${escapeHtml(i.text)}</p>` : ""}
              <div>${(i.tags || []).map(t => `<span class="tag ${t}">${t}</span>`).join("")}</div>
              ${s ? `<div class="actions"><button class="linkish" data-spot="${s.id}">📍 ${escapeHtml(s.name)} 介紹</button><a class="linkish" href="${gmapsDir(s)}" target="_blank" rel="noopener">🧭 導航</a></div>` : ""}
            </div>
          </li>`;
        }).join("")}
      </ol>
      ${d.day === 2 ? `<p><a class="btn shu" href="disneysea.html">🌋 迪士尼海洋完整攻略＋園區地圖</a></p>` : ""}
      <p><a class="btn ghost sm" href="map.html#day${d.day}">🗺️ 看 Day ${d.day} 路線地圖</a></p>
    </div>
  </article>`).join("");

document.getElementById("backup").innerHTML = BACKUP.map(b => `
  <div class="card">
    <h3>${escapeHtml(b.title)}</h3>
    <p>${escapeHtml(b.text)}</p>
    ${b.spots.map(id => `<button class="linkish" data-spot="${id}">📍 ${escapeHtml(getSpot(id).name)}</button>`).join("")}
  </div>`).join("");

document.addEventListener("click", e => {
  const b = e.target.closest("[data-spot]");
  if (b) openSpot(b.dataset.spot);
});

/* 捲動時標示目前是哪一天 */
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const n = en.target.id.replace("day", "");
    tabs.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.dataset.day === n));
    tabs.querySelector(`[data-day="${n}"]`)?.scrollIntoView({ inline: "center", block: "nearest" });
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll(".day").forEach(el => obs.observe(el));
tabs.querySelector("a").classList.add("active");

renderFooter();
