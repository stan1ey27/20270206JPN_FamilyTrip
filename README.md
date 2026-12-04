# 🗼 東京甩尾 2027 — 家族旅行網站

2027/2/6（六）～2/10（三）東京 5 天 4 夜、8 人家族旅行的行程網站。純靜態網頁（HTML／CSS／JS），部署在 GitHub Pages。

## 頁面
| 頁面 | 內容 |
|---|---|
| `index.html` | 總覽：出發倒數、搶票日期倒數、跟 PDF 不同的地方、航班與座位、住宿、待辦清單 |
| `itinerary.html` | 每日行程時間軸＋備用景點 |
| `map.html` | 行程地圖（Leaflet + OpenStreetMap），可切換每天路線 |
| `spots.html` | 景點介紹卡片（開放時間、門票、交通、導航） |
| `disneysea.html` | 迪士尼海洋攻略：園區示意圖、設施排行、App 設定、玩法 |
| `guide.html` | 實用資訊：交通、退稅、入境、天氣穿著、行李清單、日語小抄、緊急電話 |

## 修改行程
- 行程、景點、航班、飯店、待辦：[`js/data.js`](js/data.js)
- 迪士尼海洋設施與攻略：[`js/disneysea.js`](js/disneysea.js)

## 隱私
repo 是公開的，所以網站上**沒有放訂位代號和姓氏**，座位只列英文名字。

## 部署到 GitHub Pages
1. repo **Settings → Pages**，**Source** 選 **GitHub Actions**
2. 合併到 `main` 後，`.github/workflows/pages.yml` 會自動部署（也會自動下載景點照片）
3. 網址：`https://stan1ey27.github.io/20270206JPN_FamilyTrip/`

## 本機預覽
```bash
python3 -m http.server 8000
```

## 照片
景點照片來自 Wikimedia Commons（自由授權），放在 `images/<景點id>.jpg`，作者與授權顯示在景點詳細。
執行 `python3 scripts/fetch_images.py` 會下載缺少的照片。
