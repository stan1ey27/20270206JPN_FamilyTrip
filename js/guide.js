/* 實用資訊頁：行李清單、日語小抄 */
renderHeader("guide");

const PACKING = [
  { group: "📄 證件與錢", items: ["護照（效期 6 個月以上）", "護照影本＋大頭照", "機票／電子機票", "信用卡（開好海外刷卡）", "日幣現金", "台幣（回程用）", "Visit Japan Web QR Code 截圖", "迪士尼門票（綁進 App）"] },
  { group: "📱 電子產品", items: ["手機＋充電線", "充電頭", "行動電源（放隨身行李）", "eSIM／網卡", "耳機", "相機（選）"] },
  { group: "🧥 衣物", items: ["發熱衣褲", "羽絨外套", "毛衣／帽T", "圍巾、手套、毛帽", "好走的運動鞋", "襪子（多帶）", "睡衣", "輕便雨衣／摺疊傘"] },
  { group: "🧴 盥洗與藥品", items: ["牙刷牙膏（很多飯店不提供）", "保養品、乳液、護唇膏", "個人常備藥", "腸胃藥、感冒藥、止痛藥", "OK 繃", "口罩"] },
  { group: "🎒 其他", items: ["暖暖包", "摺疊購物袋", "小毛巾、面紙、濕紙巾", "原子筆（填單用）", "空的行李空間（帶伴手禮回家）"] },
];
const PHRASES = [
  ["你好／謝謝", "こんにちは／ありがとうございます", "konnichiwa / arigatō gozaimasu"],
  ["不好意思（叫店員、借過）", "すみません", "sumimasen"],
  ["我們 8 個人", "8人です", "hachi-nin desu"],
  ["有位子嗎？", "席は空いていますか？", "seki wa aite imasu ka"],
  ["請給我這個", "これをください", "kore o kudasai"],
  ["多少錢？", "いくらですか？", "ikura desu ka"],
  ["可以刷卡嗎？", "カードで払えますか？", "kādo de haraemasu ka"],
  ["可以免稅／退稅嗎？", "免税できますか？", "menzei dekimasu ka"],
  ["分開結帳", "別々でお願いします", "betsubetsu de onegaishimasu"],
  ["廁所在哪裡？", "トイレはどこですか？", "toire wa doko desu ka"],
  ["○○站在哪裡？", "○○駅はどこですか？", "○○ eki wa doko desu ka"],
  ["請到這個地址（計程車）", "この住所までお願いします", "kono jūsho made onegaishimasu"],
  ["可以寄放行李嗎？", "荷物を預かってもらえますか？", "nimotsu o azukatte moraemasu ka"],
  ["幫我們拍照好嗎？", "写真を撮ってもらえますか？", "shashin o totte moraemasu ka"],
  ["救命／請幫幫我", "助けてください", "tasukete kudasai"],
];

function renderPacking() {
  const done = store.get("packing", {});
  const total = PACKING.reduce((n, g) => n + g.items.length, 0);
  const n = Object.keys(done).length;
  document.getElementById("packCount").textContent = `已準備 ${n} / ${total}`;
  document.getElementById("packBar").style.width = `${n / total * 100}%`;
  document.getElementById("packing-list").innerHTML = PACKING.map((g, gi) => `
    <div class="check-group"><h3>${g.group}</h3><ul class="todo-list">
      ${g.items.map((it, ii) => { const id = `p${gi}-${ii}`; return `<li class="${done[id] ? "done" : ""}"><input type="checkbox" id="${id}" ${done[id] ? "checked" : ""}><label for="${id}">${escapeHtml(it)}</label></li>`; }).join("")}
    </ul></div>`).join("");
}
document.getElementById("packing-list").addEventListener("change", e => {
  const done = store.get("packing", {});
  if (e.target.checked) done[e.target.id] = true; else delete done[e.target.id];
  store.set("packing", done);
  renderPacking();
});
document.getElementById("packReset").addEventListener("click", () => {
  if (confirm("確定要全部取消勾選？")) { store.set("packing", {}); renderPacking(); }
});

document.getElementById("phraseList").innerHTML = PHRASES.map(([zh, jp, ro]) =>
  `<div>${escapeHtml(zh)}</div><div><span class="jp">${escapeHtml(jp)}</span><span class="ro">${escapeHtml(ro)}</span></div>`).join("");

renderPacking();
renderFooter();
