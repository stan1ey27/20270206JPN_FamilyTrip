/*
 * 迪士尼海洋攻略資料
 * thrill：1 輕鬆、2 普通、3 刺激
 * pay：可能適用的快速通關（實際以當天 App 為準）—— "DPA" 付費、"PP" 免費 Priority Pass
 */

const TDS_PORTS = [
  {
    id: "med", name: "地中海港灣", en: "Mediterranean Harbor", color: "#E9A94B",
    intro: "一進園的義大利港口，夜間表演在這裡的大水面演出。米拉柯斯塔飯店就蓋在港邊。",
    rides: [
      { name: "翱翔：夢幻奇航", en: "Soaring: Fantastic Flight", thrill: 2, pay: "DPA", note: "飛越世界各地的飛行劇院，常年排隊最久，開園就買 DPA。" },
      { name: "威尼斯貢多拉遊船", en: "Venetian Gondolas", thrill: 1, note: "船夫會唱歌，晚上氣氛很好。" },
      { name: "迪士尼海洋渡輪航線", en: "DisneySea Transit Steamer Line", thrill: 1, note: "坐船移動到美國海濱／失落河三角洲，省腳力。" },
      { name: "要塞探險", en: "Fortress Explorations", thrill: 1, note: "可以自由走的探險堡壘，不用排隊。" },
    ],
    shows: [{ name: "Believe! Sea of Dreams（夜間表演）", note: "水上投影＋煙火，約 30 分鐘。正面看最好：米拉柯斯塔飯店前的港邊。" }],
    food: "Zambini Brothers' 披薩、Ristorante di Canaletto 義大利餐廳（要訂位）",
  },
  {
    id: "awf", name: "美國海濱", en: "American Waterfront", color: "#C0504D",
    intro: "20 世紀初的紐約街景＋鱈魚角漁村，停著大郵輪 S.S. 哥倫比亞號。",
    rides: [
      { name: "驚魂古塔", en: "Tower of Terror", thrill: 3, pay: "PP", note: "自由落體，海洋最經典的刺激設施。" },
      { name: "玩具總動員瘋狂遊戲屋", en: "Toy Story Mania!", thrill: 1, pay: "DPA", note: "3D 射擊遊戲，8 人可以比分數！排隊長，建議買 DPA。" },
      { name: "迪士尼海洋電氣化鐵路", en: "DisneySea Electric Railway", thrill: 1, note: "高架電車，到發現港。" },
      { name: "海底總動員：海龜大師說話了", en: "Turtle Talk", thrill: 1, note: "跟海龜 Crush 即時對話（日文）。" },
    ],
    shows: [],
    food: "New York Deli 三明治、Dockside Diner；冬天的熱飲在這區很多",
  },
  {
    id: "pd", name: "發現港", en: "Port Discovery", color: "#4BACC6",
    intro: "未來風的海洋研究港。",
    rides: [
      { name: "海底總動員：尼莫＆好友海洋世界", en: "Nemo & Friends SeaRider", thrill: 2, pay: "PP", note: "模擬潛艇動感劇場，會晃。" },
      { name: "水上漂漂船", en: "Aquatopia", thrill: 2, note: "不規則亂轉的小船，冬天坐船尾容易被噴到水。" },
    ],
    shows: [],
    food: "游泳圈造型的「浮き輪まん」包子（Seaside Snacks，以現場為準）",
  },
  {
    id: "lrd", name: "失落河三角洲", en: "Lost River Delta", color: "#9BBB59",
    intro: "1930 年代中美洲叢林遺跡，兩個刺激設施都在這裡。",
    rides: [
      { name: "印第安納瓊斯冒險旅程：水晶骷髏頭魔宮", en: "Indiana Jones Adventure", thrill: 3, pay: "PP", note: "越野車在遺跡裡橫衝直撞，必玩。" },
      { name: "忿怒雙神", en: "Raging Spirits", thrill: 3, pay: "PP", note: "有 360 度翻轉的雲霄飛車，時間很短但很刺激。" },
    ],
    shows: [],
    food: "Miguel's El Dorado Cantina 墨西哥餐；Yucatan Base Camp Grill",
  },
  {
    id: "fs", name: "夢幻泉鄉", en: "Fantasy Springs", color: "#8064A2",
    intro: "2024 年開幕的新區域：冰雪奇緣、魔髮奇緣、彼得潘、奇妙仙子。入區可能需要 DPA 或「Standby Pass」，當天一開園就在 App 確認規則。",
    rides: [
      { name: "安娜與艾莎的冰雪之旅", en: "Anna and Elsa's Frozen Journey", thrill: 1, pay: "DPA", note: "坐船重溫冰雪奇緣劇情，最熱門之一。" },
      { name: "彼得潘的夢幻島冒險", en: "Peter Pan's Never Land Adventure", thrill: 2, pay: "DPA", note: "戴 3D 眼鏡的飛行冒險，大家最推。" },
      { name: "樂佩的夢想燈籠節", en: "Rapunzel's Lantern Festival", thrill: 1, pay: "DPA", note: "坐船看燈籠節，畫面超美。" },
      { name: "奇妙仙子的忙碌車車", en: "Fairy Tinker Bell's Busy Buggies", thrill: 1, note: "小型設施，排隊通常較短。" },
    ],
    shows: [],
    food: "Arendelle Feast of Friends、Snuggly Duckling（以 App 為準）",
  },
  {
    id: "ac", name: "阿拉伯海岸", en: "Arabian Coast", color: "#F79646",
    intro: "一千零一夜的阿拉伯宮殿。",
    rides: [
      { name: "辛巴達傳奇之旅", en: "Sindbad's Storybook Voyage", thrill: 1, note: "排隊短、音樂洗腦，休息用。" },
      { name: "神燈劇場", en: "Magic Lamp Theater", thrill: 1, note: "3D 魔術秀，室內可以取暖休息。" },
      { name: "茉莉公主的飛天魔毯", en: "Jasmine's Flying Carpets", thrill: 1, note: "" },
      { name: "駱駝旋轉木馬", en: "Caravan Carousel", thrill: 1, note: "" },
    ],
    shows: [],
    food: "Casbah Food Court 咖哩",
  },
  {
    id: "ml", name: "美人魚礁湖", en: "Mermaid Lagoon", color: "#F2A7C3",
    intro: "小美人魚的海底王國，大部分在室內，冬天很適合躲進來取暖。",
    rides: [
      { name: "川頓國王音樂廳", en: "King Triton's Concert", thrill: 1, note: "小美人魚的室內音樂劇。" },
      { name: "飛魚雲霄飛車", en: "Flounder's Flying Fish Coaster", thrill: 2, note: "兒童雲霄飛車，很短。" },
      { name: "跳躍水母", en: "Jumpin' Jellyfish", thrill: 1, note: "" },
      { name: "河豚氣球賽", en: "Blowfish Balloon Race", thrill: 1, note: "" },
    ],
    shows: [],
    food: "Sebastian's Calypso Kitchen",
  },
  {
    id: "mi", name: "神秘島", en: "Mysterious Island", color: "#7F6A5C",
    intro: "園區正中央的普羅米修斯火山，海洋的地標。",
    rides: [
      { name: "地心探險之旅", en: "Journey to the Center of the Earth", thrill: 3, pay: "PP", note: "地底探險＋最後衝出火山口，必玩。" },
      { name: "海底兩萬哩", en: "20,000 Leagues Under the Sea", thrill: 1, note: "坐小潛艇看海底，排隊通常不長。" },
    ],
    shows: [],
    food: "Nautilus Galley 的煎餃熱狗（Gyoza Dog），超人氣小吃",
  },
];

/* 推薦路線（以 8 人、高中大學生為主，刺激設施優先） */
const TDS_PLAN = [
  { time: "開園前", text: "入口排隊。負責 App 的人先確定 8 張票都綁好、手機有電有網路。" },
  { time: "開園", text: "一進園：App 買夢幻泉鄉 DPA（或領 Standby Pass）＋「翱翔」DPA。同時一組人去排地心探險之旅或驚魂古塔。" },
  { time: "上午", text: "神秘島 → 失落河三角洲（印第安納瓊斯、忿怒雙神）。開放領 Priority Pass 時就馬上領下一個。" },
  { time: "中午", text: "避開 11:30～13:00 用餐尖峰；可以提早 11:00 吃或 13:30 再吃。邊吃邊用 App 搶下一個時段。" },
  { time: "下午", text: "用 DPA／PP 時段玩夢幻泉鄉、翱翔、玩具總動員。冷了就去美人魚礁湖、神燈劇場室內取暖。" },
  { time: "傍晚", text: "美國海濱、發現港收尾；買伴手禮（商店晚上很擠，可以先買、寄放在園內或晚點再拿）。" },
  { time: "晚上", text: "地中海港灣卡位看 Believe! Sea of Dreams。看完閉園，回飯店拿行李去淺草橋。" },
];

const TDS_APP_STEPS = [
  "下載「Tokyo Disney Resort App」，每人都裝，但指定 1～2 人負責購買。",
  "用 Disney 帳號登入，在「我的門票」把 8 張票全部綁到負責的人的帳號（輸入門票 ID 或掃 QR Code）。",
  "這樣負責人就可以一次幫 8 個人買 DPA、領 Priority Pass、餐廳候位。",
  "DPA（Disney Premier Access）：付費，每項約 ¥1,500～¥2,500／人，進園後才能買，熱門的很快賣完。",
  "Priority Pass：免費，進園後可領，領完要等一段時間（或用掉）才能領下一張。",
  "Standby Pass：人多時部分設施／商店／夢幻泉鄉可能需要，用 App 領，不用另外付費。",
  "App 可以看即時等待時間、表演時間、餐廳行動點餐（Mobile Order），大幅減少排隊。",
];

const TDS_TIPS = [
  { icon: "🥶", title: "保暖第一", text: "2 月海邊晚上 2～5°C，風很大。發熱衣＋羽絨外套＋圍巾手套，暖暖包多帶。" },
  { icon: "🔋", title: "行動電源", text: "整天開 App 很耗電，每人帶一顆行動電源（每人一顆比較安心）。" },
  { icon: "👥", title: "8 人分組", text: "分 2 組各自排設施，用 LINE 群組回報；約定 2～3 個集合點（例如火山前、港邊）。" },
  { icon: "🍿", title: "爆米花桶", text: "各區爆米花口味不同，買桶之後可以續杯（續杯較便宜）。" },
  { icon: "🎒", title: "行李", text: "大行李不能帶進園，早上寄放飯店。園區入口外也有置物櫃，但數量有限。" },
  { icon: "🌧", title: "下雨備案", text: "帶輕便雨衣（園內也賣）。美人魚礁湖、神燈劇場、海底兩萬哩都在室內。" },
];
