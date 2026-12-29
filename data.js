// 2027年1月8日–1月12日 東京・橫濱 5日4夜互動行程資料庫（蛋奶素專屬版）
window.TRIP_DATA = {
  meta: {
    title: "2027 東京・橫濱 5日4夜之旅",
    subtitle: "ReGLOSS 溫泉 × Hololive K-Arena 2Days × 秋葉原買煲 × 下町爵士樂（蛋奶素專屬版）",
    dateRange: "2027年1月8日（五）– 1月12日（二）",
    holidayAlert: "⚠️ 1月9日（六）至 1月11日（一）為日本三連休，1月11日係公眾假期「成人の日（成人之日）」！神社寺院、中華街及淺草龜十人流極多，請預留排隊緩衝。"
  },

  weatherTargets: [
    { day: 1, date: "2027-01-08", label: "1/8 (五)", area: "東京・池袋/豐島園", city: "tokyo", avgMin: 2, avgMax: 10 },
    { day: 2, date: "2027-01-09", label: "1/9 (六)", area: "明治神宮/自由之丘 ➔ 橫濱", city: "yokohama", avgMin: 3, avgMax: 10 },
    { day: 3, date: "2027-01-10", label: "1/10 (日)", area: "橫濱中華街/K-Arena", city: "yokohama", avgMin: 3, avgMax: 10 },
    { day: 4, date: "2027-01-11", label: "1/11 (一・紅日)", area: "秋葉原/淺草/新宿", city: "tokyo", avgMin: 2, avgMax: 10 },
    { day: 5, date: "2027-01-12", label: "1/12 (二)", area: "東京站/秋葉原 ➔ 成田", city: "tokyo", avgMin: 2, avgMax: 10 }
  ],

  budgetSummary: {
    riceCookerCashTotal: "¥150,000 – ¥168,000",
    riceCookerCardTotal: "¥42,000 – ¥52,000",
    note: "日本大城市 85% 以上地方收信用卡及交通 IC 卡（Suica / PASMO），但你行程中有幾個『純現金老字號／劇場／現金特價店』，建議分開信封袋好以下必備現金：",
    cashBreakdown: [
      { item: "淺草「龜十」銅鑼燒（手信＋自食 6–10 個）", amount: "¥3,000 – ¥4,500", rule: "💴 只收現金（Cash Only）" },
      { item: "淺草 Rockza 當日入場門票", amount: "¥6,000", rule: "💴 現場窗口買飛（建議現金）" },
      { item: "橫濱 OK 超市買兩晚宵夜＋推車按金", amount: "¥3,500 + ¥100硬幣", rule: "💴 現金享食品約 97 折（碌卡無折）" },
      { item: "四大神社寺院（明治神宮/媽祖廟線香/德大寺/淺草寺）", amount: "¥3,500 – ¥5,000", rule: "💴 只收現金（多備 ¥100 / ¥500 硬幣）" },
      { item: "新宿 Pit Inn 門票差額／追加飲品＋中華街小店", amount: "¥5,000 – ¥7,000", rule: "💴 現金最穩陣（部分支援卡）" },
      { item: "黑貓宅急便 14 號大紙箱＋封箱膠紙", amount: "¥500 – ¥700", rule: "💴 現金／交通 IC 卡" },
      { item: "交通 IC 卡（Suica/PASMO）增值及應急備用金", amount: "¥18,000 – ¥22,000", rule: "💴 實體卡機只收現金（Apple Pay 可碌卡）" },
      { item: "【最大變數】Wink Digital 象印 NX-AB10 電飯煲", amount: "¥102,000 – ¥113,000", rule: "⚡ Kakaku 最低價只收現金不免稅；WiNK PREMIUM 免稅櫃檯可碌卡（現場格價決定！）" }
    ]
  },

  transitGuide: {
    headline: "🚆 日本交通唔好淨係靠 Google Maps！「三層互補法」零迷路",
    tips: [
      {
        title: "1️⃣ 睇舖頭資料＆地面帶路：用本網【📍 Google Map 地點】",
        desc: "每個景點同後備餐廳都整好咗【Google Map 地點】掣，無論喺香港預習睇評價營業時間，定出咗地鐵站後喺 Google Maps 入面撳「路線」步行帶路都一撳即開。"
      },
      {
        title: "2️⃣ 搭火車／地鐵轉車＆睇延誤：配埋【🚆 Yahoo!乗換案内】",
        desc: "Google Maps 喺東京大站（新宿、東京、池袋）有時會叫你 2 分鐘跑過半個站轉車，或者人身事故延誤更新慢半拍。本網每程車都加咗【Yahoo!乗換即時班次】掣（免裝日本區 App 直開網頁），會話埋你知『上第幾卡車廂最近扶手電梯／轉乘月台』同即時延誤！"
      },
      {
        title: "3️⃣ 大站地底防 GPS 飄移：跟實本網【月台＆出口文字攻略】",
        desc: "喺池袋、東京一番街、新宿三丁目地底，手機 GPS 必飄！唔使睇藍點轉圈，直接跟實卡片寫明嘅『幾號月台、往邊個方向、邊個出口（如：淺草站 1號雷門出口、新宿三丁目 C5出口）』行就百發百中。"
      },
      {
        title: "4️⃣ 拍卡貼士：一張 Suica / PASMO 走天涯 ＋ 特急券另買",
        desc: "所有 JR、東京 Metro、都營地鐵、西武線、東急東橫線、みなとみらい線全部直接拍 Suica / PASMO（iPhone Apple Wallet 可直接加卡碌卡增值）。唯獨【機場巴士】、【京成 Skyliner 對號座】及【JR N'EX】需要買指定席車飛。"
      }
    ]
  },

  checklist: [
    { id: "c1", cat: "📅 出發前預約＆留貨", text: "【已確認】1/8 19:30 池袋 Hotel Metropolitan 2F「花むさし」Vegan 天婦羅會席", defaultChecked: true },
    { id: "c2", cat: "📅 出發前預約＆留貨", text: "出發前 2–3 日（約 1/8）上 winkdigital.com 或致電 03-5298-3537 預約留定「象印 NX-AB10」店頭受取（保留3日）", defaultChecked: false },
    { id: "c3", cat: "📅 出發前預約＆留貨", text: "預訂 1/11（一・紅日）18:00 新宿三丁目「AIN SOPH. Journey 新宿店」晚市座位", defaultChecked: false },
    { id: "c4", cat: "📅 出發前預約＆留貨", text: "上「新宿 Pit Inn」官網預約 1/11 夜の部門票（拎整理番號，19:00 按號入場揀靚位）", defaultChecked: false },
    { id: "c5", cat: "📅 出發前預約＆留貨", text: "出發前幾日留意官方 X (@hololive_shop) 確認 1/12 東京站 Hololive Shop 需唔需要預約 LivePocket 整理券", defaultChecked: false },
    { id: "c18", cat: "📅 出發前預約＆留貨", text: "出發前幾日留意「カラオケの鉄人」官方 X (@animegame_kt)，確認 1/8 池袋東口店買 ReGLOSS 周邊係自由入場定需撳 LivePocket 免費整理券", defaultChecked: false },
    { id: "c17", cat: "📅 出發前預約＆留貨", text: "預先 Cap 定 Bic Camera「10% 免稅 ＋ 7% OFF」遊客優惠券條碼圖存手機相簿（Day 1 晚必買演唱會望遠鏡用）", defaultChecked: false },
    { id: "c19", cat: "📅 出發前預約＆留貨", text: "預訂 1/9（六）12:00 自由之丘「T's レストラン」午市座位（TableCheck），並用 ecbo cloak 預約自由之丘車站旁寄大篋（車站得 8 個大 Locker！）", defaultChecked: false },
    { id: "c6", cat: "📅 出發前預約＆留貨", text: "填妥 Visit Japan Web 入境＆海關申報 QR Code（截圖存手機相簿防機場無網）", defaultChecked: false },
    { id: "c7", cat: "📅 出發前預約＆留貨", text: "確認 K-Arena 橫濱兩日電子門票 App 已登入並完成席位顯示測試", defaultChecked: false },
    { id: "c8", cat: "🎒 必帶裝備＆衣物", text: "【極重要】自備室內運動波鞋 ＋ 運動衫褲（Hilton Yokohama 5F Gym 完全無得租借！）", defaultChecked: false },
    { id: "c9", cat: "🎒 必帶裝備＆衣物", text: "自備泳衣（若想玩豐島園 庭の湯 室外混浴 Bade Zone 及戶外芬蘭桑拿；純浸日式裸湯則唔使）", defaultChecked: false },
    { id: "c10", cat: "🎒 必帶裝備＆衣物", text: "摺疊環保袋 ＋ ¥100 硬幣（橫濱 OK 超市買宵夜膠袋收費、手推車需入硬幣）", defaultChecked: false },
    { id: "c11", cat: "🎒 必帶裝備＆衣物", text: "外置充電器（尿袋）＋ 充電線（睇兩日 Live、導航、電子飛極耗電）", defaultChecked: false },
    { id: "c12", cat: "🎒 必帶裝備＆衣物", text: "護照（⚠️ Day 1 成田入境切記行「有貼上陸許可貼紙」通道，唔好行無印自動閘機，否則免唔到稅）", defaultChecked: false },
    { id: "c13", cat: "💴 現金・卡・離線準備", text: "兌換足額日圓現金（飯煲碌卡方案帶約 ¥45,000–50,000；飯煲現金方案帶約 ¥155,000–168,000）", defaultChecked: false },
    { id: "c14", cat: "💴 現金・卡・離線準備", text: "手機加好 Suica / PASMO 交通卡，並將本網站加入手機主畫面書籤 ＋ 下載離線 PDF 手冊", defaultChecked: false },
    { id: "c15", cat: "📦 在日回程打包任務", text: "1/11 買完飯煲後，順路去「ヤマト運輸 秋葉原駅前営業所」買「クロネコボックス 14（140サイズ，¥330）」＋封箱膠紙", defaultChecked: false },
    { id: "c16", cat: "📦 在日回程打包任務", text: "1/11 晚將 NX-AB10 原箱置中放進 140 箱，四圍塞滿約 10kg 衣物毛巾做緩衝封箱（湊夠 ~21kg 用盡 23kg 寄艙額；銅鑼燒手提上機）", defaultChecked: false }
  ],

  days: [
    {
      day: 1,
      date: "2027年1月8日（五）",
      shortDate: "1/8 (五)",
      title: "成田落機 ➔ 池袋卡拉OK鉄人買 ReGLOSS 周邊 ➔ 豐島園 ReGLOSS 溫泉 ➔ 花むさし ➔ Bic Camera",
      hotel: "DEL style 池袋東口 by Daiwa Roynet Hotel",
      heroImg: "images/onsen.jpg",
      dailyCashTip: "💴 當日建議隨身現金：約 ¥8,000–10,000（巴士/庭の湯/西武線備用；卡拉OK鉄人、花むさし及 Bic Camera 均可碌卡）",
      highlights: [
        "13:10 成田落機（行貼紙通道）搭 14:20–14:45 巴士直達池袋",
        "カラオケの鉄人 池袋東口店 唔唱K純買 ReGLOSS 聯乘周邊（10–15分鐘快閃）",
        "豐島園 庭の湯 × ReGLOSS Collab（買手巾套票＋週邊＋飲品特典）",
        "19:30「花むさし」Vegan 天婦羅會席 ➔ 21:05 Bic Camera 相機館 1F 買望遠鏡"
      ],
      alert: "🚨 巴士班次生死線：14:20(T2)/14:25(T1) Limousine Bus 務必喺第一站「池袋 Sunshine Bus Terminal」落車（15:30 到東口）！若搭 14:35–14:45 到西口嘅巴士，落車直接將篋寄放西口 Hotel Metropolitan 禮賓部先衝豐島園，慳返 30 分鐘！若出關已過 14:45，即改搭 Skyliner！",
      stops: [
        {
          time: "13:10 – 14:25",
          type: "交通樞紐",
          name: "成田國際機場（落機入境 ＆ 直達池袋巴士）",
          jpName: "成田国際空港",
          phone: "0476-34-8000",
          address: "千葉県成田市古込1-1",
          exitInfo: "入境大堂 1F リムジンバス／高速バス售票櫃檯",
          payment: "💳 巴士櫃檯可碌卡／IC卡／現金｜車資 ¥2,300 – ¥3,600",
          img: "images/narita.jpg",
          mapQuery: "成田国際空港",
          desc: "過關記得行有貼「上陸許可」貼紙嘅通道！出關即睇時間揀巴士：① 首選 Limousine Bus 14:20(T2)/14:25(T1) 發 ➔ 15:30 到「池袋サンシャインバスターミナル」；② 次選 成田シャトル 14:35(T2)/14:40(T1) 發（16:20 到池袋西口）或 Limousine 14:40(T2)/14:45(T1) 發（16:30 到 Hotel Metropolitan）。",
          transitNext: {
            summary: "成田機場 ➔ 池袋（直達巴士 約 70–105 分鐘）",
            detail: "首選坐到東口「池袋サンシャインバスターミナル」落車行 7 分鐘去 DEL style；若坐西口線則先寄篋於 Hotel Metropolitan 1F 禮賓部。",
            fromJp: "成田空港",
            toJp: "池袋",
            mapOrigin: "成田国際空港",
            mapDest: "DEL style 池袋東口 by Daiwa Roynet Hotel",
            backupPlan: "🔄 【後備方案（若出關已過 14:45 或巴士滿座）】即落機場地庫搭「京成 Skyliner」（T1發 14:38 / 14:59 / 15:18，T2遲3-4分鐘）➔ 38分鐘到「日暮里站」➔ 轉 JR 山手線（往池袋・新宿方向，13分鐘）➔「池袋站」東口（全程約 58 分鐘，16:00 前穩到！）。若京成線停駛則搭 JR N'EX 30號(14:45) / 32號(15:14) 去新宿轉山手線。"
          }
        },
        {
          time: "15:35 – 15:50（或晚飯後 20:55 快閃）",
          type: "ReGLOSS 周邊（唔唱K）",
          name: "カラオケの鉄人 コラボミックス池袋東口店（淨買周邊）",
          jpName: "カラオケの鉄人 コラボミックス池袋東口店",
          phone: "03-6912-7027",
          address: "東京都豊島区東池袋1-20-3 ヤマシロ会館ビル",
          exitInfo: "Sunshine 巴士總站落車行 3 分鐘／DEL style 酒店行 4 分鐘／Bic Camera 相機館行 3 分鐘（10:00–22:00，L.O. 21:45）",
          payment: "💳 可碌信用卡／IC卡／QR／現金",
          img: "images/karatetsu.jpg",
          mapQuery: "カラオケの鉄人 コラボミックス池袋東口店",
          desc: "《ReGLOSS × カラオケの鉄人》後半期（至 2027/1/29）！官方支援「唔開房唱 K、純買周邊（グッズ購入のみOK）」及「外賣特飲拎特典（テイクアウトOK）」！若搭早班巴士 15:30 到 Sunshine 總站，行返酒店途中剛好經過門口，10–15 分鐘掃完貨再去酒店放篋衝豐島園；若到埗時間較緊，亦可留返 20:55 食完花むさし去 Bic Camera 前順路買（開到 22:00）！🔄 萬一有成員款式缺貨，Day 5 秋葉原店（Royal Host 隔離 1 分鐘）可補買！",
          foods: [
            {
              name: "ReGLOSS × カラ鉄 後半限定周邊（＋可選外賣特飲拎杯墊＆ホロじゃん序號）",
              jpOrder: "カラオケ利用なしで、ReGLOSSコラボのグッズ購入のみお願いします。",
              note: "直接向櫃檯出示此句即可免開房買周邊！如順手外賣 Collab Drink 拎特典，記得確認飲品配料無魚膠粉（ゼラチン）。",
              img: "images/karatetsu.jpg"
            }
          ]
        },
        {
          time: "15:55（或 21:55）",
          type: "住宿酒店",
          name: "DEL style 池袋東口 by Daiwa Roynet Hotel",
          jpName: "DEL style 池袋東口 by Daiwa Roynet Hotel",
          phone: "03-6811-2880",
          address: "東京都豊島区南池袋1-20-8",
          exitInfo: "JR／西武／Metro「池袋站」東口 步行約 2–3 分鐘（1F 直通 7-Eleven）",
          payment: "💳 可碌信用卡／自助機辦理",
          img: "images/ikebukuro.jpg",
          mapQuery: "DEL style 池袋東口 by Daiwa Roynet Hotel",
          desc: "2021 年新落成、獨立冷暖氣＋乾濕分離設計。若搭早班巴士到東口可先 Check-in 放篋，1F 7-Eleven 可買雞蛋三文治或鹽飯糰墊肚再去浸溫泉；若搭西口巴士可食完晚飯 21:30 先過嚟 Check-in。",
          transitNext: {
            summary: "池袋 ➔ 豊島園（西武池袋線 約 15 分鐘）",
            detail: "由酒店行 3–4 分鐘去「西武池袋站」（主要 2 號月台）搭【西武池袋線 各停・豊島園行】直達；若無直通車，搭準急/各停去「練馬站」同月台轉豊島線（2 分鐘）到「豊島園站」，出站行 2 分鐘。",
            fromJp: "池袋",
            toJp: "豊島園",
            mapOrigin: "西武池袋駅",
            mapDest: "豊島園 庭の湯"
          }
        },
        {
          time: "16:25 – 18:35",
          type: "溫泉 × Collab",
          name: "豐島園 庭の湯（ReGLOSS Collab 開催中）",
          jpName: "豊島園 庭の湯",
          phone: "03-5984-4126",
          address: "東京都練馬区向山3-25-1",
          exitInfo: "西武豊島線「豊島園站」步行 2 分鐘／都營大江戶線「豊島園站」A2出口 步行 3 分鐘",
          payment: "💳 入館＆館內手帶結算支援信用卡／IC卡／現金｜手巾套票約 ¥3,620 + 週邊預算",
          img: "images/onsen.jpg",
          mapQuery: "豊島園 庭の湯",
          desc: "ReGLOSS 新年和裝聯乘（至 2027/1/17）！入場買「コラボ手ぬぐい付き入館券（入館料+¥1,100）」。建議次序：① 先買限量立牌/繪馬/御守/Kerorin桶匙扣 ➔ ② 去 2F「緑水亭」叫杯 ReGLOSS Collab Drink 拎特典杯墊（留肚食 19:30 天婦羅）➔ ③ 浸天然溫泉露天風呂。⚠️ 嚴禁紋身；去室外男女混浴 Bade Zone 需泳衣。務必 18:35 出館搭車返池袋！",
          foods: [
            {
              name: "ReGLOSS 成員監修 Collab Drink（附特典杯墊）",
              jpOrder: "ReGLOSS コラボドリンク（緑水亭）",
              note: "建議揀無魚膠粉（ゼラチン）嘅梳打／乳酪飲品拎特典，唔好叫主食以免頂住 19:30 會席！",
              img: "images/food_pancake.jpg"
            }
          ],
          transitNext: {
            summary: "豊島園 ➔ 池袋西口 Hotel Metropolitan（約 28 分鐘連步行）",
            detail: "18:40 搭西武線返「池袋站」（約 15 分鐘），落車後穿過池袋站地下通道往「西口／メトロポリタン口」步行約 10–12 分鐘上 Hotel Metropolitan 2F。",
            fromJp: "豊島園",
            toJp: "池袋",
            mapOrigin: "豊島園駅",
            mapDest: "ホテルメトロポリタン 日本料理 花むさし"
          }
        },
        {
          time: "19:30 – 20:55",
          type: "已訂素食晚餐",
          name: "日本料理 花むさし（Hotel Metropolitan 2F）",
          jpName: "ホテルメトロポリタン 日本料理 花むさし",
          phone: "03-3980-5533",
          address: "東京都豊島区西池袋1-6-1 ホテルメトロポリタン 2F",
          exitInfo: "JR「池袋站」メトロポリタン口 步行 1 分鐘／西口 步行 3 分鐘",
          payment: "💳 可碌信用卡／現金｜Vegan 會席 ¥8,000（已含稅及服務費）",
          img: "images/food_tempura.jpg",
          mapQuery: "ホテルメトロポリタン 花むさし 池袋",
          desc: "✅ 已預訂【ベジタリアン・ヴィーガンコース】！完全唔用鰹魚出汁，安心嘆齊胡麻豆腐、季節野菜田樂、蒸旬菜同主角「脆炸旬野菜天婦羅（配蘿蔔蓉及生薑）」。食飽後穿過池袋站行返東口順路去 Bic Camera 試買演唱會望遠鏡！",
          foods: [
            {
              name: "全素旬野菜天婦羅會席（已預訂 Vegan Course）",
              jpOrder: "予約済み：ベジタリアン・ヴィーガンコース（野菜天麩羅）",
              note: "全套 6 道菜無肉無魚高湯，包白飯、素麵豉湯及鮮果甜品。",
              img: "images/food_tempura.jpg"
            }
          ],
          transitNext: {
            summary: "池袋西口 Hotel Metropolitan ➔ 東口 ビックカメラ 池袋カメラ・パソコン館（步行約 8–10 分鐘）",
            detail: "穿過池袋站東西自由通路去東口，一出站行 1 分鐘即達相機館 1F 望遠鏡部（買完行 2 分鐘就返到 DEL style 酒店）！",
            fromJp: "池袋",
            toJp: "池袋",
            mapOrigin: "ホテルメトロポリタン",
            mapDest: "ビックカメラ 池袋カメラ・パソコン館"
          }
        },
        {
          time: "21:05 – 21:55",
          type: "演唱會裝備（Day 1 必買）",
          name: "ビックカメラ 池袋カメラ・パソコン館（1F 双眼鏡專區）",
          jpName: "ビックカメラ 池袋カメラ・パソコン館",
          phone: "03-5956-1111",
          address: "東京都豊島区東池袋1-6-7",
          exitInfo: "JR／Metro「池袋站」東口 步行 1 分鐘（行返 DEL style 酒店僅 2 分鐘｜10:00–22:00）",
          payment: "💳 碌卡享 7% 遊客 Coupon 即減 ＋ 10% 新制退稅（Bic Camera 手續費 ¥0）｜必帶新護照正本",
          img: "images/item_binoculars.jpg",
          mapQuery: "ビックカメラ 池袋カメラ・パソコン館",
          desc: "✅ 確定喺 Day 1 一次搞掂演唱會望遠鏡！池袋係 Bic Camera 總部大本營，相機館 1 樓一入門口就係望遠鏡專區（隔離 30 秒本店亦開到 22:00），預留 45 分鐘慢慢試手感重量。🎯 K-Arena 揀鏡攻略：① Level 1/3 低層揀 8倍（如 Vixen Atrek II 8×32 / Nikon Prostaff P7 8×30，視野闊唔易震）；② Level 5/7 山頂位強烈建議試「防振双眼鏡」（如 Vixen ATERA II H12×30 / Canon / Kenko 防振款）；③ 戴眼鏡睇 Show 記得旋入眼罩試 Eye Relief (≥15mm)。⚠️ 2026/11 新制退稅「先付後退」：收銀先扣 7% Coupon 並碌含稅價、掃收據 QR 登記退稅卡，買完可即拆盒用，Day 5 成田寄艙前去稅關機嘟護照即退 10%！",
          foods: [
            {
              name: "演唱會專用望遠鏡（8倍大光圈 ／ 防手震型號）＋ 10%退稅 & 7%優惠",
              jpOrder: "ライブ用の双眼鏡（8倍〜10倍、または防振双眼鏡）を試したいです。免税と7%割引クーポンは使えますか？",
              note: "結帳前先出示手機保存嘅 7% 遊客 Coupon 條碼及新護照正本；買完返酒店開箱調好眼距穿定頸帶！",
              img: "images/item_binoculars.jpg"
            }
          ]
        }
      ],
      backupRestaurants: [
        {
          slot: "Day 1 下午落機／浸溫泉前墊肚輕食",
          name: "T's たんたん 成田空港第2ターミナル店（或池袋 1F 7-Eleven）",
          phone: "0476-32-0031",
          address: "成田空港 第2ターミナル本館 4F（安檢前一般區域）",
          payment: "💳 可碌卡／IC卡｜約 ¥1,100–1,400",
          orderJp: "金胡麻たんたん麺 ／ たまごサンド（7-Eleven）",
          note: "若喺成田 T2 落機好肚餓又等緊巴士，4F 有全素擔擔麵；或去到池袋酒店樓下 7-Eleven 買雞蛋沙律三文治（たまごサンド，小心唔好買錯火腿ミックス）墊肚。",
          img: "images/food_egg_sando.jpg",
          mapQuery: "T'sたんたん 成田空港第2ターミナル店"
        }
      ]
    },

    {
      day: 2,
      date: "2027年1月9日（六・三連休首日）",
      shortDate: "1/9 (六)",
      title: "明治神宮 ➔ 澀谷 MAGNET ➔ 自由之丘（浄真寺・T's 全素・法式甜點）➔ Hilton ➔ K-Arena DAY 1",
      hotel: "Hilton Yokohama（橫濱希爾頓酒店）",
      heroImg: "images/joshinji.jpg",
      dailyCashTip: "💴 當日建議隨身現金：約 ¥8,000–10,000（明治神宮／浄真寺香油御守 ＋ OK超市現金 97 折買宵夜；自由之丘車站大 Locker 只收 IC 卡／電子支付唔收現金！）",
      highlights: [
        "先喺澀谷地下鎖篋 ➔ 明治神宮 ➔ 輕裝行澀谷 MAGNET 5F（東急 × Hololive）",
        "自由之丘／九品仏順路掃貨：世界冠軍麵包 Comme'N TOKYO ➔ 浄真寺 ➔ T's 全素午餐",
        "正宗法式甜點（Paris S'éveille 等，天氣凍連同冠軍麵包一齊外帶返 Hilton 嘆！）",
        "14:40 入住 Hilton ➔ 演唱會前早晚餐／外帶輕食＆OK 超市 ➔ 18:30 DAY 1"
      ],
      alert: "🚨 兩大重點：① 自由之丘車站大型 Locker 全站得 8 個且只收 IC 卡，星期六建議先用 ecbo cloak 預約寄篋！② K-Arena 散場（21:15）後 OK 超市已關、Lawson 被掃空，務必喺入場前食定早晚餐或買定外帶＋宵夜放 Hilton 雪櫃！",
      stops: [
        {
          time: "07:45 – 08:25",
          type: "蛋奶素早餐",
          name: "コメダ珈琲店 東池袋一丁目店（或酒店附近 Cafe）",
          jpName: "コメダ珈琲店 東池袋一丁目店",
          phone: "03-6709-2602",
          address: "東京都豊島区東池袋1-12-8 富士喜ビル 2F",
          exitInfo: "DEL style 池袋東口步行約 4 分鐘",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥600–900",
          img: "images/food_komeda.jpg",
          mapQuery: "コメダ珈琲店 東池袋一丁目店",
          desc: "11:00 前叫任何飲品免費送厚多士 Morning Set！揀 B 餐（手作りたまごペースト 雞蛋沙律）或 C 餐（コメダ特製おぐらあん 紅豆蓉配牛油），蛋奶素神級早餐！",
          foods: [
            {
              name: "Morning 厚多士配紅豆牛油 ／ 手製雞蛋沙律",
              jpOrder: "モーニング 山食パン（バター）＋ 特製おぐらあん ／ 手作りたまごペースト",
              note: "飲品配厚多士完全蛋奶素友善，飽肚暖胃。",
              img: "images/food_komeda.jpg"
            }
          ],
          transitNext: {
            summary: "池袋 ➔ 渋谷地下鎖大篋 ➔ 副都心線返 1 站去明治神宮前（全地下免轉 JR，超順！）",
            detail: "① 退房帶篋搭【東京 Metro 副都心線（急行 11 分鐘）】到「渋谷駅」，直接喺地下大堂（A12 MAGNET 出口／B4 ヒカリエ改札旁）搵大 Coin Locker 鎖篋（全程只需鎖一次！）；② 唔使上地面轉 JR，原層搭【副都心線（往池袋方向）坐 1 個站僅 2 分鐘】就到「明治神宮前〈原宿〉駅」2號出口參拜！",
            fromJp: "池袋",
            toJp: "渋谷",
            mapOrigin: "池袋駅",
            mapDest: "渋谷駅"
          }
        },
        {
          time: "08:55 – 10:10",
          type: "神社參拜",
          name: "明治神宮",
          jpName: "明治神宮",
          phone: "03-3379-5511",
          address: "東京都渋谷区代々木神園町1-1",
          exitInfo: "Metro「明治神宮前〈原宿〉站」2號出口／JR「原宿站」表參道口 步行 1 分鐘入南參道鳥居",
          payment: "💴 香油錢、御守、御朱印只收現金（備 ¥100 / ¥500 / ¥1,000）",
          img: "images/meiji_jingu.jpg",
          mapQuery: "明治神宮",
          desc: "由大鳥居行碎石路往返本殿約需 50–60 分鐘，著好行嘅鞋。09:00 前到最清靜舒服！參拜完唔使去搵 JR，直接喺同一個「明治神宮前〈原宿〉站」搭副都心線 1 個站（2 分鐘）落返澀谷地下大堂，直上 A12 出口即達 MAGNET 門口！（如想搭 JR 原宿 ➔ JR 渋谷ハチ公口過馬路亦完全可以，只多行 3 分鐘。）",
          transitNext: {
            summary: "明治神宮前〈原宿〉➔ 渋谷 MAGNET 5F（副都心線 1 站 2 分鐘 ➔ A12 出口直結）",
            detail: "搭【東京 Metro 副都心線（往渋谷・元町中華街方向）】坐 1 個站（2 分鐘）到「渋谷駅」，大篋繼續留喺地下 Locker，直接行【A12 出口】上地面即係 MAGNET by SHIBUYA109，兩手空空上 5F！",
            fromJp: "明治神宮前",
            toJp: "渋谷",
            mapOrigin: "明治神宮",
            mapDest: "MAGNET by SHIBUYA109"
          }
        },
        {
          time: "10:20 – 10:50",
          type: "東急 × Hololive（A/C 彈性）",
          name: "《東急電鉄 × ホロライブ》澀谷 MAGNET 5F POP UP（➔ 東橫線直落自由之丘）",
          jpName: "MAGNET by SHIBUYA109 5F POP UP SHOP",
          phone: "03-3477-5111",
          address: "東京都渋谷区神南1-23-10 MAGNET by SHIBUYA109 5F",
          exitInfo: "渋谷站 A12 出口直結 MAGNET 5F（10:00–21:00）",
          payment: "💳 POP UP 支援信用卡／IC卡／現金｜參加券 ¥1,650/款・東急一日券 ¥1,430/款",
          img: "images/tokyu_toyoko.jpg",
          mapQuery: "MAGNET by SHIBUYA109",
          desc: "🎯 兩手空空 10:20 上 5F 睇實物決定揀 A 定 C：\n• 【揀 A：純買周邊輕鬆版】買立牌／NFC匙扣／紀念一日券（原封收藏唔搣，搭車拍 Suica 更平！）。\n• 【揀 C：ReGLOSS ＋ FLOW GLOW 雙海報版】一次買齊兩張參加券（共 ¥3,300，實體券正本切勿丟掉！），用同一帳號入晒兩組序號 ➔ 落地下拎返大篋，同層入東急東橫線順手嘟【① 渋谷 B4 ヒカリエ改札内】➔ 搭特急 8 分鐘落自由之丘！（中間 3 站建議留 Day 3 下午 15:00–16:15 輕裝補跑，Day 2 就超輕鬆！）",
          foods: [
            {
              name: "ReGLOSS ＋ FLOW GLOW ボイスラリー参加券（各1張）",
              jpOrder: "デジタルボイスラリー参加券の「ReGLOSS」と「FLOW GLOW」を1枚ずつください。",
              note: "將兩張序號入晒同一個帳號即可一轉集齊兩組！每到一塊 NFC 立牌即場確認手機兩條路線都已吸印。",
              img: "images/tokyu_toyoko.jpg"
            }
          ],
          transitNext: {
            summary: "渋谷 ➔ 自由が丘（東急東橫線 特急／Fライナー／急行 直達 8–9 分鐘）",
            detail: "落返地下拎篋，同層行 2 分鐘入【東急東橫線「渋谷駅」（ヒカリエ改札／道玄坂改札）】搭特急／Fライナー／急行（往元町・中華街方向，只需 8–9 分鐘！）到「自由が丘駅」。⚠️ 自由之丘全站得 8 個大 Locker（南口 SWEETS STATION 旁 6 個＋北口 2 個，全部只收 IC 卡唔收現金），強烈建議事前用【ecbo cloak】預約車站旁寄篋！",
            fromJp: "渋谷",
            toJp: "自由が丘",
            mapOrigin: "渋谷駅",
            mapDest: "自由が丘駅"
          }
        },
        {
          time: "11:05 – 11:25",
          type: "世界冠軍高級麵包店",
          name: "Comme'N TOKYO（コム・ン トウキョウ・九品仏）",
          jpName: "Comme'N TOKYO",
          phone: "03-6432-1061",
          address: "東京都世田谷区奥沢7-18-5 1F",
          exitInfo: "東急大井町線「九品仏駅」步行 1 分鐘（由自由之丘搭 1 站僅 2 分鐘，往浄真寺必經！｜07:00–18:00 全年無休）",
          payment: "💳 可碌信用卡／IC卡／現金｜約 ¥350–1,800",
          img: "images/food_artisan_bread.jpg",
          mapQuery: "Comme'N TOKYO 九品仏",
          desc: "🏆 主廚大澤秀一係史上首位奪得世界麵包大賽（Mondial du Pain）總冠軍嘅日本人，全東京麵包榜長年 Top 3！就喺九品仏站行去浄真寺必經門口，星期六雖有少少人龍但店員夾包流轉極快。買幾件返 Hilton 房做演唱會前輕食／第二朝小食一流！⚠️ 避開煙肉（ベーコン）、香腸（ソーセージ）、明太子款即可。（更多自由之丘順路麵包店見下方：Luz 3F パンとエスプレッソと、Trainchi 淺野屋、北側 baguette rabbit！）",
          foods: [
            {
              name: "世界冠軍招牌麵包（牛角包／櫻花日本酒／紅豆牛油／芝士堅果歐包）",
              jpOrder: "クロワッサン ／ 桜と日本酒 ／ あんバター ／ パン・オ・ショコラ（肉・魚・明太子なし）",
              note: "外帶買完放環保袋，逛完浄真寺＋食完飯帶埋去 Hilton 啱啱好！",
              img: "images/food_artisan_bread.jpg"
            }
          ]
        },
        {
          time: "11:25 – 12:00",
          type: "靜謐古剎參拜",
          name: "九品仏 浄真寺（自由之丘・九品仏）",
          jpName: "九品仏 浄真寺",
          phone: "03-3701-2029",
          address: "東京都世田谷区奥沢7-41-3",
          exitInfo: "由 Comme'N TOKYO 步行僅 2–3 分鐘／九品仏站步行 4 分鐘（開門 06:00–16:30，佛堂約 09:00–16:00）",
          payment: "💴 免費自由參拜（香油錢／御朱印只收現金）",
          img: "images/joshinji.jpg",
          mapQuery: "九品仏 浄真寺",
          desc: "江戶時代開創嘅世田谷名剎，院內三座佛堂供奉九尊巨大「阿彌陀如來坐像」（故稱九品仏），1 月雖無紅葉銀杏，但人少清靜、古木參天好治癒！行完散步 10 分鐘返自由之丘——途中正好經過「パリセヴェイユ」，可順手睇下櫥窗／拎堂食 AirWait 排隊飛！",
          transitNext: {
            summary: "九品仏 浄真寺 ➔ 自由之丘「T's レストラン」（散步約 12 分鐘，途經 Paris S'éveille）",
            detail: "由浄真寺東面參道悠閒散步 10–12 分鐘返自由之丘商圈（亦可在九品仏站搭大井町線 1 站 2 分鐘返自由が丘駅）。",
            fromJp: "九品仏",
            toJp: "自由が丘",
            mapOrigin: "九品仏 浄真寺",
            mapDest: "T'sレストラン 自由が丘"
          }
        },
        {
          time: "12:00 – 12:55",
          type: "100% 全素午餐（主選）",
          name: "T's レストラン（自由之丘・Luz 自由が丘 B1F）",
          jpName: "T'sレストラン 自由が丘",
          phone: "03-3717-0831",
          address: "東京都目黒区自由が丘2-9-6 Luz自由が丘 B1F",
          exitInfo: "東急「自由が丘站」正面口步行 3–4 分鐘（11:30–21:00，午市至 15:30）",
          payment: "💳 可碌信用卡／IC卡／現金｜約 ¥1,600–2,400（建議上 TableCheck 預訂 12:00 位）",
          img: "images/food_tantanmen.jpg",
          mapQuery: "T'sレストラン 自由が丘",
          desc: "成田機場名店「T's たんたん」嘅自由之丘元祖總店！100% 植物性（無肉魚蛋奶、亦有多款無五葷選擇），除咗招牌濃厚金胡麻全素擔擔麵，仲有素漢堡排焗飯（ドリア）、全素咖哩同自家製蔬菜千層麵，環境優雅又夠飽肚！💡 食完搭𨋢上同一棟大廈 3F 就係人氣麵包店「パンとエスプレッソと自由形」！（更多自由之丘備選如世界第一全素和食「菜道」見下方後備！）",
          foods: [
            {
              name: "元祖全素金胡麻擔擔麵 ／ 素漢堡排焗飯",
              jpOrder: "元祖 ヴィーガン担々麺 ／ ハンバーグ＆ドリア",
              note: "全店 100% Vegan，星期六建議事前上網 Book 定 12:00 零等候！",
              img: "images/food_tantanmen.jpg"
            }
          ]
        },
        {
          time: "13:00 – 13:50",
          type: "正宗法式甜點（堂食／外帶返酒店！）",
          name: "パティスリー・パリセヴェイユ（Pâtisserie Paris S'éveille・自由之丘）",
          jpName: "パティスリー・パリセヴェイユ",
          phone: "03-5731-3230",
          address: "東京都目黒区自由が丘2-14-5 館山ビル 1F",
          exitInfo: "由 T's レストラン步行約 3 分鐘／自由が丘站正面口步行 3 分鐘（約 10:30–19:00，星期六照開）",
          payment: "💳 可碌信用卡／現金｜約 ¥800–1,800",
          img: "images/food_french_cake.jpg",
          mapQuery: "パティスリー パリセヴェイユ 自由が丘",
          desc: "🏆 日本第一梯隊殿堂級正宗法式甜點！💡【冬日外帶神技】星期六堂食常排 1–2 小時，但 1 月東京得 5–8°C，只要叫店員加免費保冷劑（1小時分），外帶搭 20 分鐘特急直返 Hilton 房雪入雪櫃／Check-in 即食完全唔會溶，仲慳返大把排隊時間！（堂食則可 11:00 先攞 Airウェイト飛；外帶想鎖定熱門款亦可提早致電留餅！）🥐 另外店內法式酥點（牛角包、クイニーアマン焦糖酥、Brioche）都係全東京頂級且 100% 無魚膠粉！⚠️【蛋奶素必問】法式慕絲／淋面（如ガトーバニーユ）多含魚膠粉，買蛋糕務必問店員邊款【ゼラチン不使用】！（後備堂食名店見下方：2026/9 剛重開嘅「自由が丘 モンブラン」＆「ダロワイヨ本店」；❌ 注意「モンサンクレール」堂食 Salon 暫停至 2027/4 只做外帶！）",
          foods: [
            {
              name: "正宗法式無魚膠粉甜點（千層酥／蒙布朗／焗撻／流心朱古力等）",
              jpOrder: "ゼラチン不使用のケーキはどれですか？（テイクアウト用：保冷剤を1時間分お願いします）",
              note: "落單直接出示呢句日文問店員，再揀合心水嘅無魚膠粉法式餅或焼き菓子（焦糖千層、費南雪、瑪德蓮）外帶返 Hilton 嘆！",
              img: "images/food_french_cake.jpg"
            }
          ],
          transitNext: {
            summary: "自由が丘 ➔ 横浜 ➔ Hilton Yokohama（東急東橫線 特急 19–20 分鐘直達！）",
            detail: "拎返大篋後於「自由が丘駅」搭【東急東橫線 特急／Fライナー（往元町・中華街方向）】一程 19–20 分鐘直達「横浜駅」！若玩東急集印順手經 B2 南北連絡通路嘟埋【⑤ 横浜 HAMA B2】，再經 SOGO 2F 有蓋天橋步行 11 分鐘（或みなとみらい線搭 1 站去新高島）約 14:35 抵達 Hilton Check-in！",
            fromJp: "自由が丘",
            toJp: "横浜",
            mapOrigin: "自由が丘駅",
            mapDest: "ヒルトン横浜"
          }
        },
        {
          time: "14:35 – 15:10（辦理 Check-in ＆ 嘆法式甜點）",
          type: "住宿酒店",
          name: "Hilton Yokohama（橫濱希爾頓酒店）",
          jpName: "ヒルトン横浜",
          phone: "045-641-8000",
          address: "神奈川県横浜市西区みなとみらい6-2-13",
          exitInfo: "みなとみらい線「新高島站」4號出口步行 5 分鐘／JR「橫濱站」東口經 SOGO 2F 天橋步行 11 分鐘",
          payment: "💳 已確認扣款（包兩朝早餐）",
          img: "images/hilton_yokohama.jpg",
          mapQuery: "ヒルトン横浜",
          desc: "與 K-Arena 同屬 Music Terrace 園區，行去會場僅 1–2 分鐘！14:35 到酒店放低大篋／15:00 入房，將自由之丘外帶返嚟嘅法式甜點放入房雪櫃或即刻沖杯茶喺房嘆！之後有足足 1.5–2 小時買定演唱會前輕食＆宵夜、抖足精神入場。"
        },
        {
          time: "【彈性補完】若揀東急 C 方案（建議留 Day 3 下午 15:00–16:15 跑！）",
          type: "東急 5 站集印攻略（C 方案）",
          name: "【C 方案零拖篋補完】東急線中間 3 站 NFC 集印 ＋ HAMA B2 換雙 B3 海報",
          jpName: "横浜駅 B2 南北連絡通路 HAMA B2",
          phone: "045-620-0109",
          address: "神奈川県横浜市西区高島2-16 横浜駅 B2 南北連絡通路 HAMA B2",
          exitInfo: "全程拍手機 Suica 來回約 65 分鐘（車資僅約 ¥950，比 ¥1,430 一日券更平！）",
          payment: "🐧 直接拍 Suica / PASMO 最快｜換海報需出示：手機雙 Complete 畫面 ＋ 兩張實體參加券正本",
          img: "images/tokyu_toyoko.jpg",
          mapQuery: "横浜駅 みなとみらい線 改札",
          desc: "💡 因為 Day 2 加咗自由之丘，如果揀 C 方案，最歎做法係 Day 2 順路先嘟 ①渋谷 ＋ ⑤横浜，**中間 3 站留返 Day 3 下午（15:00–16:15）輕裝一轉補齊**（唔使趕 Day 2 下午休息時間）！\n📍 全 5 個 NFC 立牌精確位置：\n①【渋谷駅】東橫線・田園都市線「ヒカリエ改札内」B4 通路（閘內）\n②【武蔵小杉駅】出閘直結「武蔵小杉東急スクエア 4F」Wired Cafe 前（10:00–22:00）\n③【日吉駅】出閘直結「東急百貨店 日吉店 南館 3F」Lava Rock Grill Terme 𨋢口旁（10:00–21:00）\n④【新横浜駅】由日吉搭東急新橫濱線 6 分鐘，「北改札内」（閘內免出閘！）\n⑤【横浜駅】東橫線・みなとみらい線 B2 南北連絡通路「HAMA B2」（POP UP 10:00–18:00｜換海報至 19:00）",
          foods: [
            {
              name: "換領 ReGLOSS ＋ FLOW GLOW 完走特典 B3 車廂海報",
              jpOrder: "スタンプが全部集まりました。特典ポスターの引き換えをお願いします。（2ルート分です）",
              note: "務必喺 19:00 前去橫濱站 B2「HAMA B2」出示手機完成畫面＋兩張實體參加券換領！",
              img: "images/tokyu_toyoko.jpg"
            }
          ]
        },
        {
          time: "15:15 – 16:35",
          type: "演唱會前早晚餐／外帶輕食＆超市",
          name: "オーケー みなとみらい店（OK 超市）＆ 橫濱站／Bay Quarter 外帶輕食",
          jpName: "オーケー みなとみらい店",
          phone: "045-264-9136",
          address: "神奈川県横浜市西区みなとみらい6-3-6",
          exitInfo: "Hilton Yokohama 隔離步行約 3 分鐘（08:30–21:30）",
          payment: "💴 OK 超市現金買食品享約 97 折（帶環保袋＋¥100硬幣推車按金）｜周邊輕食店全部可碌卡",
          img: "images/food_pizza.jpg",
          mapQuery: "オーケー みなとみらい店",
          desc: "🎤 兩日演唱會（Day 2 & Day 3）入場前通用補給攻略！無論想提早 15:30 堂食定買外帶返 Hilton 房食，全部喺步行 3–11 分鐘圈內：\n• 【OK 超市（3分鐘）】：必買手製大 Pizza（Margherita / 4芝士蜜糖）、雞蛋沙律三文治、生果、乳酪放雪櫃當完場宵夜（酒店房無微波爐，揀凍食都好味嘅款）。\n• 【行 6 分鐘外帶麵包輕食】：THE CITY BAKERY 横浜ベイクォーター 3F（超人氣 Pretzel Croissant、芝士蛋三文治、佛卡夏，外帶返房超方便！）。\n• 【橫濱站順路堂食／外帶熱食】：RUCY+R 相鉄ジョイナス B1F（100% 全素香料咖哩／豆腐扒咖哩／炸素咖哩包外帶）、Soup Stock Tokyo 横浜ポルタ B1F（認明綠色ベジタリアン素湯＋飯／麵包，有防漏外帶杯！）、AFURI 素拉麵、CHABUTON 素拉麵煎餃（詳細地址電話及一鍵導航見下方列表！）。",
          foods: [
            {
              name: "OK 超市名物：手製瑪格麗特 ／ 4種芝士薄餅",
              jpOrder: "手作りピザ（マルゲリータ ／ 4種のチーズピザ）",
              note: "CP值極高（約 ¥500–600），買前確認標籤無ベーコン（煙肉）。",
              img: "images/food_pizza.jpg"
            },
            {
              name: "日式厚切雞蛋沙律三文治",
              jpOrder: "たまごサンド（卵サラダ）",
              note: "放雪櫃完場當宵夜一流，認住純「たまご」唔好買火腿ミックス。",
              img: "images/food_egg_sando.jpg"
            }
          ]
        },
        {
          time: "17:00 開場 ／ 18:30 開演",
          type: "演唱會 DAY 1",
          name: "K-Arena 橫濱《hololive RECORDS MUSIC STAGE 2027》DAY 1",
          jpName: "Kアリーナ横浜",
          phone: "045-227-9107",
          address: "神奈川県横浜市西区みなとみらい6-2-14",
          exitInfo: "Hilton Yokohama 出門口隔離步行 1–2 分鐘即達",
          payment: "💳 場內賣店多支援無現金支付（IC卡／信用卡／QR）",
          img: "images/k_arena.jpg",
          mapQuery: "Kアリーナ横浜",
          desc: "DAY 1 出演：AZKi / Hakos Baelz / さくらみこ / ReGLOSS！預計約 21:00–21:30 完場。因為住隔離 Hilton，輕裝帶手機、門票、望遠鏡、應援棒同膠樽水入場即可，散場 3 分鐘返到房嘆宵夜免塞人！"
        }
      ],
      backupRestaurants: [
        {
          slot: "Day 2 & 3 演唱會前早晚餐／外帶首選 ①（橫濱站西口・100% 全素）",
          name: "RUCY+R（ルーシープラスアール・舊 Peace Cafe，相鉄ジョイナス B1F）",
          phone: "045-620-0144",
          address: "神奈川県横浜市西区南幸1-5-1 相鉄ジョイナス B1F（橫濱站地下直結，11:00–23:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥1,100–1,700（堂食＆外帶均可）",
          orderJp: "ヴィーガンスパイスカレー ／ 豆腐カツカレー ／ テイクアウト用 揚げたてヴィーガンカレーパン",
          note: "100% 植物性香料咖哩、大豆肉／豆腐扒飯、沙律碗，更有即炸全素咖哩包可以買外帶返 Hilton 食，落車行過橫濱站順路極高！",
          img: "images/food_coco_curry.jpg",
          mapQuery: "RUCY+R 相鉄ジョイナス 横浜"
        },
        {
          slot: "Day 2 & 3 演唱會前輕食／熱湯外帶首選 ②（東口往酒店必經！）",
          name: "Soup Stock Tokyo 横浜ポルタ店（橫濱站東口 B1F）",
          phone: "045-548-4334",
          address: "神奈川県横浜市西区高島2-16 横浜ポルタ B1F（東口往 SOGO／Hilton 必經地下街，10:00–23:00）",
          payment: "💳 可碌卡／IC卡／QR｜約 ¥1,000–1,400（堂食＆防漏杯外帶均可）",
          orderJp: "ベジタリアン対応スープ（緑の葉マーク）＋ 白胡麻ご飯 または 石窯パン（テイクアウト可）",
          note: "Menu 清晰標明綠色【ベジタリアン】素食湯／素咖哩（如南瓜濃湯、雜菜湯、無肉咖哩），10 分鐘食完或直接外帶返房，入場前暖胃輕食一流！",
          img: "images/food_royalhost_curry.jpg",
          mapQuery: "Soup Stock Tokyo 横浜ポルタ店"
        },
        {
          slot: "Day 2 & 3 酒店旁外帶輕食首選 ③（Hilton 行 6 分鐘！）",
          name: "THE CITY BAKERY 横浜ベイクォーター店（3F）",
          phone: "045-577-0533",
          address: "神奈川県横浜市神奈川区金港町1-10 横浜ベイクォーター 3F（經日產天橋行 6 分鐘，08:00–21:00）",
          payment: "💳 可碌卡／IC卡｜約 ¥500–1,500（極啱買外帶返 Hilton 房！）",
          orderJp: "プレッツェルクロワッサン ／ たまごサンド ／ チーズフォカッチャ（ベーコン無し確認）",
          note: "紐約超人氣烘焙名店，離 Hilton 係最近嘅高質輕食點！招牌椒鹽牛角包、蛋三文治、芝士佛卡夏買返房食完再落 K-Arena 啱啱好。",
          img: "images/food_egg_sando.jpg",
          mapQuery: "THE CITY BAKERY 横浜ベイクォーター"
        },
        {
          slot: "Day 2 & 3 橫濱入場前熱食推薦 ④（全素拉麵）",
          name: "AFURI 横浜ランドマークプラザ店",
          phone: "045-307-0787",
          address: "神奈川県横浜市西区みなとみらい2-2-1 ランドマークプラザ 1F（11:00–22:00）",
          payment: "💳 完全無現金店（只收信用卡／IC卡／電子支付，不收現金！）｜約 ¥1,490",
          orderJp: "彩り野菜のヴィーガンらーめん",
          note: "100% 植物性野菜湯底配時令蔬菜拉麵，清爽好味；注意 AFURI 只收卡／Suica 唔收現金！",
          img: "images/food_vegan_ramen.jpg",
          mapQuery: "AFURI 横浜ランドマークプラザ"
        },
        {
          slot: "Day 2 & 3 橫濱入場前熱食推薦 ⑤（全素拉麵＋煎餃）",
          name: "ちゃぶとん（CHABUTON）ヨドバシ横浜店",
          phone: "045-317-4702",
          address: "神奈川県横浜市西区北幸1-2-7 ヨドバシ横浜 B2F（橫濱站西口直通，11:00–23:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥1,200–1,600",
          orderJp: "ヴィーガンらぁ麺 ＋ ヴィーガン餃子",
          note: "米芝蓮推介拉麵師傅主理，罕有提供全素拉麵＋全素煎餃！",
          img: "images/food_tantanmen.jpg",
          mapQuery: "ちゃぶ屋とんこつらぁ麺 CHABUTON ヨドバシ横浜店"
        },
        {
          slot: "Day 2 自由之丘順路高級麵包 ①（就喺 T's 樓上 3F・零秒距離！）",
          name: "パンとエスプレッソと自由形（Luz 自由が丘 3F）",
          phone: "03-3724-8118",
          address: "東京都目黒区自由が丘2-9-6 Luz自由が丘 3F（T's レストラン同棟大廈，09:00–19:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥400–1,400",
          orderJp: "ムー（Mou 特製牛油方包）／ 鉄板フレンチトースト",
          note: "表參道人氣名店分店，招牌超鬆軟牛油方包「ムー」極香濃，食完 T's 搭𨋢上 3F 買一嚿返酒店房撕住食最順路！",
          img: "images/food_artisan_bread.jpg",
          mapQuery: "パンとエスプレッソと自由形"
        },
        {
          slot: "Day 2 自由之丘順路高級麵包 ②（車站南口 2 分鐘・パリセヴェイユ旁）",
          name: "ブランジェ浅野屋 自由が丘店（輕井澤百年老店）",
          phone: "03-5731-6950",
          address: "東京都目黒区自由が丘2-13-1 Trainchi D棟（自由之丘站南口行 2 分鐘，08:30–20:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥350–1,200",
          orderJp: "軽井沢ブルーベリー ／ 軽井沢レザン ／ トマトとモッツァレラ",
          note: "就在返自由之丘站拎大篋嘅必經之路 Trainchi 內，輕井澤藍莓／果乾歐包同番茄芝士麵包好啱外帶！",
          img: "images/food_artisan_bread.jpg",
          mapQuery: "ブランジェ浅野屋 自由が丘店"
        },
        {
          slot: "Day 2 自由之丘順路高級麵包 ③（百名店高含水歐包・站北側行 6 分鐘）",
          name: "baguette rabbit（バゲットラビット）自由が丘店",
          phone: "03-6421-1208",
          address: "東京都目黒区自由が丘1-16-14 プルメリア自由が丘 1F（自由が丘站北側步行 6 分鐘，09:00–20:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥350–1,000",
          orderJp: "ブール（Boule 高含水軟熟歐包）／ バゲット（石臼磨粉法棍）",
          note: "Tabelog 百名店！鎮店名物「ブール」超高水分煙韌到似麻糬（全素！），如果時間充裕可過車站北側順手掃埋。",
          img: "images/food_artisan_bread.jpg",
          mapQuery: "バゲットラビット 自由が丘"
        },
        {
          slot: "Day 2 自由之丘甜點後備 ①（2026/9 全新重開總店！）",
          name: "自由が丘 モンブラン（MONT-BLANC・新本店）",
          phone: "03-3723-1181",
          address: "東京都目黒区自由が丘1-29-1 自由が丘ミューズスクエア 1F（自由が丘站旁，10:00–18:00）",
          payment: "💳 可碌卡／現金｜約 ¥800–1,600（堂食＆外帶均可）",
          orderJp: "モンブラン（元祖栗子蒙布朗）＋ 紅茶／コーヒー",
          note: "1933 年日本蒙布朗發源老店，2026/9 剛喺新商場 1F 重開連東郷青児畫作 Salon！比 Paris S'éveille 易入座，蛋奶素安心。",
          img: "images/food_french_cake.jpg",
          mapQuery: "自由が丘 モンブラン"
        },
        {
          slot: "Day 2 自由之丘甜點後備 ②（巴黎百年老店 Salon）",
          name: "ダロワイヨ 自由が丘本店（DALLOYAU）",
          phone: "03-3717-2250",
          address: "東京都目黒区自由が丘2-11-2（自由が丘站正面口行 2 分鐘，Salon 11:00–19:00）",
          payment: "💳 可碌卡／IC卡｜約 ¥1,000–1,800",
          orderJp: "オペラ（Opéra）／ モンブラン ／ マカロン（點前可再確認無魚膠粉）",
          note: "巴黎皇室御用老店（Opéra 歌劇院蛋糕始祖），座位多又近車站，想輕鬆堂食歇腳首選。",
          img: "images/food_french_cake.jpg",
          mapQuery: "ダロワイヨ 自由が丘本店"
        },
        {
          slot: "Day 2 自由之丘午餐後備（世界第一全素和食・需 14 日前預約）",
          name: "菜道（SAIDO・自由が丘）",
          phone: "03-5726-9500",
          address: "東京都目黒区自由が丘2-15-10 A&Dハウス 1F（午市 12:00–15:00，完全預約制）",
          payment: "💳 可碌信用卡｜午餐套餐約 ¥6,600 起",
          orderJp: "完全予約制（TableCheck）：ヴィーガン和食コース（無肉魚無五葷）",
          note: "曾獲 HappyCow 全球第一全素和食！如 Book 到位可取代 T's，但套餐食約 90 分鐘建議省去浄真寺免趕車。",
          img: "images/food_tempura.jpg",
          mapQuery: "菜道 自由が丘"
        }
      ]
    },

    {
      day: 3,
      date: "2027年1月10日（日・三連休次日）",
      shortDate: "1/10 (日)",
      title: "Hilton 早餐 ➔ Gym ➔ Sky Building 8F 活動＆MARLOWE 布丁咖啡 ➔ 中華街媽祖廟/銅鑼燒 ➔ K-Arena DAY 2",
      hotel: "Hilton Yokohama（橫濱希爾頓酒店）",
      heroImg: "images/mazu_temple.jpg",
      dailyCashTip: "💴 當日建議隨身現金：約 ¥6,000–8,000（媽祖廟線香御守 ¥500–1,500 ＋ 中華街素食小店 ＋ 銅鑼燒手信；Sky Building ＆ SOGO 甜品可碌卡）",
      highlights: [
        "08:15 Hilton 3F「Parade」早餐（09:20 截入場）➔ 09:45 5F 做 Gym（自備波鞋衫褲）",
        "11:05 横浜スカイビル 8F《PUKEY GODDESS SHOT TRICK》POP UP ＆ 特別展示",
        "11:40 隔離 SOGO B2F「MARLOWE」嘆零魚膠粉烤蛋奶布丁＋拿鐵（Gym 後補碳水蛋白質）",
        "橫濱中華街「媽祖廟」＋ 台灣素食 ＋ 元町銅鑼燒 ➔ 18:30《MUSIC STAGE》DAY 2"
      ],
      alert: "🚨 兩大酒店鐵律：① 早餐 09:20 Last Entry（09:25 落去會入唔到）；② 5F Gym 無波鞋運動衫租借！另外中華街街邊菜包／炒麵多含豬油蠔油，請直入「好記園」或「萬和樓」叫素食餐牌！",
      stops: [
        {
          time: "08:15 – 10:45",
          type: "酒店早餐 ＆ Gym",
          name: "Hilton Yokohama（3F Parade 早餐 ➔ 5F Fitness Center）",
          jpName: "ヒルトン横浜 オールデイダイニング Parade",
          phone: "045-641-8000",
          address: "神奈川県横浜市西区みなとみらい6-2-13（3F / 5F）",
          exitInfo: "酒店內直達",
          payment: "💳 已包早餐／房客免費使用 Gym",
          img: "images/hilton_yokohama.jpg",
          mapQuery: "ヒルトン横浜",
          desc: "08:15–09:15 嘆自助早餐（09:20 截入場！奄列站可叫 Cheese & Mushroom Omelette，避開日式魚高湯煮物及煙肉）。食完返房抖 30 分鐘消化，09:45 著自備波鞋運動衫去 5F 操 Gym，沖埋涼清爽出門！",
          transitNext: {
            summary: "Hilton ➔ 横浜スカイビル 8F（有蓋天橋はまみらいウォーク 步行 7–8 分鐘）",
            detail: "沖完涼 10:55 出發，經橫濱日產總部有蓋行人天橋「はまみらいウォーク」直通橫濱站東口側，步行 7–8 分鐘直入「横浜スカイビル」搭電梯上 8F，剛好 11:00 開門進場！",
            fromJp: "ヒルトン横浜",
            toJp: "横浜スカイビル",
            mapOrigin: "ヒルトン横浜",
            mapDest: "横浜スカイビル"
          }
        },
        {
          time: "11:05 – 11:40",
          type: "期間限定 POP UP 展",
          name: "《PUKEY GODDESS SHOT TRICK》POP UP STORE ＆ 特別展示（橫濱 Sky Building 8F）",
          jpName: "横浜スカイビル 8F イベントスペース by マルイ",
          phone: "045-441-2424",
          address: "神奈川県横浜市西区高島2-19-12 横浜スカイビル 8F",
          exitInfo: "由 Hilton 經日產有蓋天橋「はまみらいウォーク」步行約 7–8 分鐘（11:00–19:00；展期 2026/12/26–2027/01/11）",
          payment: "💳 可碌信用卡／IC卡／現金（免費參觀；周邊販售依現場規則）",
          img: "images/hilton_yokohama.jpg",
          mapQuery: "横浜スカイビル",
          desc: "舊「マルイシティ横浜」已於 2026 年 2 月結業，丸井活動空間改設於橫濱 Sky Building 8F！場內展出角色等身大立牌、《ファム・スール》1/7 上色模型原型及先行限定周邊。11:00 開門第一時間行過嚟人最少又最順路，行完室內行 2 分鐘即接 SOGO 嘆 Gym 後甜品咖啡！",
          transitNext: {
            summary: "横浜スカイビル 8F ➔ そごう横浜 B2F（室內連廊步行 1–2 分鐘）",
            detail: "搭電梯落樓經 2F/B2F 室內連廊直通隔離「そごう横浜店（SOGO）」，完全唔使日曬雨淋，1–2 分鐘直達 B2F マーロウ咖啡廳（或上 10F 去京はやしや）。",
            fromJp: "横浜スカイビル",
            toJp: "そごう横浜店",
            mapOrigin: "横浜スカイビル",
            mapDest: "マーロウブラザーズコーヒー そごう横浜店"
          }
        },
        {
          time: "11:40 – 12:15",
          type: "Gym 後補蛋白甜品＆咖啡",
          name: "マーロウブラザーズコーヒー（MARLOWE brothers coffee，そごう横浜 B2F）",
          jpName: "マーロウブラザーズコーヒー そごう横浜店",
          phone: "045-465-2111",
          address: "神奈川県横浜市西区高島2-18-1 そごう横浜店 B2F",
          exitInfo: "由 Sky Building 室內連廊步行 1–2 分鐘（10:00–20:00），食完順路行去橫濱站搭車",
          payment: "💳 可碌信用卡／IC卡／現金｜約 ¥1,400–1,900",
          img: "images/food_pudding.jpg",
          mapQuery: "マーロウブラザーズコーヒー そごう横浜店",
          desc: "💪 Gym 後完美補充碳水＋優質蛋奶蛋白質！葉山／橫濱名物玻璃量杯烤布丁專門店附設 Café，官方明確確認【ゼラチン不使用（100% 零魚膠粉）】，純靠大量雞蛋與北海道鮮忌廉／鮮奶入爐焗成（每杯 180–200g 含約 10–14g 蛋白質＋順滑焦糖碳水），配一杯鮮奶拿鐵剛剛好！強烈推薦喺店內堂食（イートイン），食完輕身出發唔使挽住玻璃杯行中華街。（若想飲日本宇治茶或食台灣豆花，見下方 SOGO 10F「京はやしや」＆ Porta B1F「春水堂」後備！）",
          foods: [
            {
              name: "北海道鮮忌廉烤布丁 ／ 經典焦糖蛋布丁 ＋ 鮮奶咖啡",
              jpOrder: "北海道フレッシュクリームプリン（または カスタードプリン）＋ カフェラテ（店内利用）",
              note: "官方標明「ゼラチン不使用」，蛋奶素 100% 放心；仲有芝士忌廉布丁（クリームチーズプリン）蛋白質更高！",
              img: "images/food_pudding.jpg"
            }
          ],
          transitNext: {
            summary: "横浜 ➔ 元町・中華街（みなとみらい線 直達 8 分鐘）",
            detail: "由 SOGO B2F 行地下通道 3 分鐘落「横浜駅」みなとみらい線月台，搭【みなとみらい線・元町・中華街行】（特急／急行／各停全部有停終點站，車程僅 7–8 分鐘）到終點「元町・中華街站」，3號（中華街）出口行 3 分鐘。",
            fromJp: "横浜",
            toJp: "元町・中華街",
            mapOrigin: "そごう横浜店",
            mapDest: "横濱媽祖廟"
          }
        },
        {
          time: "12:30 – 13:10",
          type: "廟宇參拜",
          name: "橫濱媽祖廟",
          jpName: "横濱媽祖廟",
          phone: "045-681-0909",
          address: "神奈川県横浜市中区山下町136",
          exitInfo: "みなとみらい線「元町・中華街站」3號出口 步行約 3 分鐘（09:00–19:00）",
          payment: "💴 線香（5支一套 ¥500）、金紙、求籤只收現金",
          img: "images/mazu_temple.jpg",
          mapQuery: "横濱媽祖廟",
          desc: "色彩華麗嘅道教媽祖廟，除咗保佑平安順風，亦有供奉月下老人、文昌帝君等；廟內有職員細心教點樣順序參拜 5 個香爐。"
        },
        {
          time: "13:15 – 14:15",
          type: "台灣素食午餐",
          name: "好記園（橫濱中華街・媽祖廟同街 1 分鐘）",
          jpName: "好記園 横浜中華街",
          phone: "045-641-8868",
          address: "神奈川県横浜市中区山下町106（南門シルクロード沿い）",
          exitInfo: "由橫濱媽祖廟沿南門絲綢之路步行 1 分鐘（11:00–21:00）",
          payment: "💴 現金優先（部分卡適用，建議備現金）｜約 ¥1,200–1,800",
          img: "images/food_taiwan_veg.jpg",
          mapQuery: "好記園 横浜中華街",
          desc: "13:15 入座剛剛好避開星期日 12:00 午市最高峰！中華街極罕有設有專門【台灣素食／ベジタリアンメニュー】嘅家庭料理店！大豆素炸雞套餐、素魯肉飯、素水餃、素麻婆豆腐全部無肉無豬油（如唔食五葷蔥蒜亦可同老闆講）。",
          foods: [
            {
              name: "台灣素食套餐（大豆炸雞／素水餃／素麻婆豆腐）",
              jpOrder: "ベジタリアン（素食）メニュー：ヘルシーセット ／ 野菜水餃子",
              note: "入座直接指明要睇「素食（ベジタリアン）メニュー」最穩陣！",
              img: "images/food_taiwan_veg.jpg"
            }
          ]
        },
        {
          time: "14:20 – 15:15",
          type: "名物甜品",
          name: "横浜元町 香炉庵 元町本店（銅鑼燒名店）",
          jpName: "横浜元町 香炉庵 元町本店",
          phone: "045-663-8866",
          address: "神奈川県横浜市中区元町1-40",
          exitInfo: "由媽祖廟往元町商店街方向步行約 5 分鐘（10:00–18:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥250–1,500",
          img: "images/food_dorayaki.jpg",
          mapQuery: "横浜元町 香炉庵 元町本店",
          desc: "橫濱最具代表性創作和菓子店！必買招牌「黒糖どらやき（沖繩黑糖紅豆銅鑼燒）」，餅皮煙韌軟熟。（想堂食即煎熱銅鑼燒皮配牛油楓糖，可搭 2 個站去馬車道「文明堂茶館 ル・カフェ」，見下方後備！）",
          foods: [
            {
              name: "招牌沖繩黑糖銅鑼燒",
              jpOrder: "黒糖どらやき",
              note: "麵粉、雞蛋、沖繩黑糖、北海道紅豆製成，蛋奶素安心享用（季節限定慕絲款留意有無ゼラチン）。",
              img: "images/food_dorayaki.jpg"
            }
          ],
          transitNext: {
            summary: "元町・中華街 ➔ 新高島（みなとみらい線 直達 6 分鐘）",
            detail: "於「元町・中華街站」（5號元町口最近香炉庵！）搭【みなとみらい線 各停・渋谷／池袋方面】坐 4 個站（6 分鐘）返「新高島站」回 Hilton 抖陣。（💡 若你揀咗東急 × Hololive 方案 C 而 Day 2 未跑中間 3 站，可喺 15:00–16:15 直接坐多 1 個站去橫濱轉東橫線輕裝補埋日吉/新横浜/武蔵小杉，19:00 前喺橫濱 B2 HAMA B2 換埋雙海報返酒店！）",
            fromJp: "元町・中華街",
            toJp: "新高島",
            mapOrigin: "元町・中華街駅",
            mapDest: "ヒルトン横浜"
          }
        },
        {
          time: "17:00 開場 ／ 18:30 開演",
          type: "演唱會 DAY 2",
          name: "K-Arena 橫濱《hololive RECORDS MUSIC STAGE 2027》DAY 2",
          jpName: "Kアリーナ横浜",
          phone: "045-227-9107",
          address: "神奈川県横浜市西区みなとみらい6-2-14",
          exitInfo: "Hilton Yokohama 隔離步行 1–2 分鐘",
          payment: "💳 場內支援無現金支付",
          img: "images/k_arena.jpg",
          mapQuery: "Kアリーナ横浜",
          desc: "DAY 2 出演：角巻わため / Kobo Kanaeru / 白上フブキ / FLOW GLOW！兩日時間同樣係 17:00 開場／18:30 開演，約 21:15 完場返 Hilton 房休息。"
        }
      ],
      backupRestaurants: [
        {
          slot: "Day 3 Sky Building 旁 Gym 後日式茶甜品後備 ①",
          name: "京はやしや そごう横浜店（SOGO 10F・京都老字號茶屋）",
          phone: "045-465-5992",
          address: "神奈川県横浜市西区高島2-18-1 そごう横浜店 10F（Sky Building 室內連廊直通，11:00–23:00）",
          payment: "💳 可碌信用卡／IC卡／現金｜約 ¥1,200–1,800",
          orderJp: "抹茶ラテ（または ほうじ茶ラテ）＋ 抹茶わらび餅 ／ 抹茶あんみつ",
          note: "1753 年創業京都宇治名店，喺 Sky Building 8F 過隔離 SOGO 搭多兩層即達！蕨餅（わらび餅）用純植物澱粉、あんみつ用寒天（海藻），均不含魚膠粉，配牛奶／豆乳抹茶拿鐵補碳水蛋白質一流。",
          img: "images/food_pudding.jpg",
          mapQuery: "京はやしや そごう横浜店"
        },
        {
          slot: "Day 3 Sky Building 旁 Gym 後高蛋白豆花茶飲後備 ②",
          name: "春水堂（チュンスイタン）横浜ポルタ店（B1F）",
          phone: "045-534-7220",
          address: "神奈川県横浜市西区高島2-16 横浜ポルタ B1F（Sky Building 地下步行 2 分鐘，08:00–23:00）",
          payment: "💳 可碌信用卡／IC卡／現金｜約 ¥900–1,400",
          orderJp: "豆花（トウファ・トッピング選択）＋ 鉄観音ラテ ／ タピオカ豆乳ミルクティー",
          note: "Gym 後最清爽嘅純植物蛋白「台灣豆花」＋ 珍珠／紅豆／鐵觀音鮮奶或豆乳茶，零魚膠粉且 08:00 就開門。",
          img: "images/food_pudding.jpg",
          mapQuery: "春水堂 横浜ポルタ店"
        },
        {
          slot: "Day 3 中華街素食午餐後備",
          name: "萬和樓（ばんわろう・關帝廟旁台灣老字號）",
          phone: "045-663-3113",
          address: "神奈川県横浜市中区山下町139（媽祖廟步行 3 分鐘，11:00–21:00）",
          payment: "💴 只收現金為主｜約 ¥1,100–1,800",
          orderJp: "素食（精進料理）メニュー：麻醤麺（ゴマだれ麺）＋ 素水餃子",
          note: "1995 年創業老店，有獨立一頁台灣素食 Menu，麻醬麵同素水餃口碑極好。",
          img: "images/food_taiwan_veg.jpg",
          mapQuery: "萬和樓 横浜中華街"
        },
        {
          slot: "Day 3 橫濱銅鑼燒其他名店選擇 ①（堂食即煎皮）",
          name: "文明堂茶館 ル・カフェ（馬車道）",
          phone: "045-243-0002",
          address: "神奈川県横浜市中区伊勢佐木町1-5-3 文明堂ビル 1F（馬車道站／関内站行 4 分鐘）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥900–1,400",
          orderJp: "パステル（焼きたて三笠山）バター＆シロップ・生クリーム",
          note: "即叫即用銅板煎起熱辣辣銅鑼燒皮「パステル」，配牛油、糖漿或鮮忌廉，蛋奶素夢幻下午茶！",
          img: "images/food_pancake.jpg",
          mapQuery: "文明堂茶館 ル・カフェ 横浜"
        },
        {
          slot: "Day 3 橫濱銅鑼燒其他名店選擇 ②（明治老字號）",
          name: "金米堂本店（きんぺいどう）",
          phone: "045-641-6532",
          address: "神奈川県横浜市中区石川町2-60（JR 石川町站元町口行 1 分鐘／媽祖廟行 8 分鐘）",
          payment: "💴 現金為主｜約 ¥250–1,200",
          orderJp: "梅どら焼き（MOTOMACHI焼印）",
          note: "明治 25 年創業手燒銅鑼燒，白豆沙配原粒青梅甘露煮清爽特別。",
          img: "images/food_dorayaki.jpg",
          mapQuery: "金米堂本店 横浜"
        },
        {
          slot: "Day 3 演唱會前早晚餐／外帶輕食速選（亦見 Day 2 詳列）",
          name: "RUCY+R（ジョイナス B1F）／ Soup Stock Tokyo（ポルタ B1F）／ THE CITY BAKERY（Bay Quarter 3F）",
          phone: "045-577-0533",
          address: "橫濱站西口・東口地下街 ＆ 横浜ベイクォーター 3F（離 Hilton 步行 6–11 分鐘）",
          payment: "💳 全部支援信用卡／IC卡｜約 ¥600–1,600（均支援外帶返 Hilton 房食！）",
          orderJp: "全素香料咖哩・炸素咖哩包（RUCY+R）／ 綠葉標記素湯飯（Soup Stock）／ 椒鹽牛角包・蛋三文治（City Bakery）",
          note: "Day 3 睇完 DAY 2 場前想提早食啲輕食或買外帶返房，由中華街返橫濱站或由 Hilton 行 6 分鐘去 Bay Quarter 即買即返房，連埋 OK 超市宵夜穩陣萬全！",
          img: "images/food_egg_sando.jpg",
          mapQuery: "THE CITY BAKERY 横浜ベイクォーター"
        },
        {
          slot: "Day 3 港未來酒店級素食早晚餐備選",
          name: "カフェ トスカ（Café Tosca・橫濱 Bay Hotel 東急 2F）",
          phone: "045-682-2218",
          address: "神奈川県横浜市西区みなとみらい2-3-7（みなとみらい站直通）",
          payment: "💳 可碌信用卡｜約 ¥2,800–4,200",
          orderJp: "オリエンタルベジタリアンメニュー：大豆ミートソースのパスタ ／ ムングダルカレー",
          note: "常設全素單點餐牌（連五葷都走埋），環境開揚舒適。",
          img: "images/food_royalhost_curry.jpg",
          mapQuery: "カフェ トスカ 横浜ベイホテル東急"
        }
      ]
    },

    {
      day: 4,
      date: "2027年1月11日（一・公眾假期「成人の日」）",
      shortDate: "1/11 (一・紅日)",
      title: "Hilton 早餐 ➔ 秋葉原買象印 NX-AB10 ➔ 德大寺 ➔ 淺草龜十/CoCo壹/Rockza ➔ 新宿 Pit Inn Jazz",
      hotel: "Super Hotel Premier 秋葉原",
      heroImg: "images/sensoji.jpg",
      dailyCashTip: "💴 全程現金需求最高一日！必備現金：龜十(~¥3,500) + Rockza(¥6,000) + 德大寺/淺草寺(~¥2,000) + 黑貓紙箱(¥330) + Pit Inn(~¥4,500) ≈ ¥17,000；若飯煲揀 Kakaku 現金價再加 ~¥105,000！",
      highlights: [
        "08:00 起身食 Hilton 早餐 ➔ 09:35 退房（去到秋葉原剛好 Wink 開咗門，零呆等！）",
        "Wink Digital 買象印 NX-AB10（連箱 ~10.5kg，2分鐘放返 Super Hotel＋買黑貓14號箱）",
        "上野德大寺 ➔ 淺草排龜十銅鑼燒 ➔ CoCo壱番屋素咖哩 ➔ 14:00 淺草 Rockza 第1場",
        "15:55 TX 5 分鐘極速返秋葉原 Check-in 封飯煲箱＋抖半粒鐘 ➔ 18:00 新宿素食 ➔ 19:00 Pit Inn ➔ 13 分鐘直返房"
      ],
      alert: "🚨 今日係紅日「成人之日」：① 淺草龜十隻收現金且極多人排，12:05 一出銀座線 1 號出口即排！② 淺草 Rockza 必須睇第 1 場（14:00–15:50，當日窗口買飛唔使預訂），睇第 2 場會趕唔切新宿食飯同 19:00 Pit Inn 入場！③ 買大紙箱去黑貓營業所（¥330），郵局無 140 箱賣！",
      stops: [
        {
          time: "08:00 起身 ／ 08:20 – 09:35",
          type: "早餐＆退房",
          name: "Hilton Yokohama（早餐後 09:35 悠閒退房）",
          jpName: "ヒルトン横浜",
          phone: "045-641-8000",
          address: "神奈川県横浜市西区みなとみらい6-2-13",
          exitInfo: "退房後步行約 11 分鐘往 JR 橫濱站（或新高島搭 1 站去橫濱）",
          payment: "💳 已包早餐｜退房結算可碌卡",
          img: "images/hilton_yokohama.jpg",
          mapQuery: "ヒルトン横浜",
          desc: "完全唔使 7 點起身！08:20 落 3F 食早餐（09:20 Last Entry 前入座即可），09:35 退房出發，去到秋葉原剛好 10:40 無縫直入已開門嘅 Wink Digital！（切勿遲過 10:00 先退房，否則紅日排龜十會趕唔切 14:00 睇 Show）。",
          transitNext: {
            summary: "横浜 ➔ 秋葉原（JR 上野東京線轉山手線 約 38 分鐘 ／ 京濱東北線直達 44 分鐘）",
            detail: "【最快】JR 橫濱站(7・8號月台)搭 JR 上野東京線（往宇都宮/高崎，26分鐘）到「東京站」轉山手線/京濱東北線（往上野，4分鐘）到「秋葉原站」；【免轉車】JR 橫濱站(4號月台)搭 JR 京濱東北線快速（往大宮）一程直達「秋葉原站」中央改札出。",
            fromJp: "横浜",
            toJp: "秋葉原",
            mapOrigin: "横浜駅",
            mapDest: "スーパーホテルPremier秋葉原"
          }
        },
        {
          time: "10:40 – 11:20",
          type: "放篋 ➔ 買飯煲 ➔ 買140紙箱",
          name: "Super Hotel Premier 秋葉原 ＆ Wink Digital ＆ 黑貓營業所",
          jpName: "ウインクデジタル 秋葉原店",
          phone: "03-5298-3537",
          address: "東京都千代田区神田須田町2-7-2 アーバンセンター神田須田町1F（Wink Digital）",
          exitInfo: "Super Hotel Premier 秋葉原（神田須田町2-25-8，電話 03-6671-9000）行去 Wink 僅 2 分鐘",
          payment: "💴 Kakaku 門市價只收現金不免稅（約 ¥102,000）｜💳 WiNK PREMIUM 免稅櫃檯可碌卡（帶貼紙護照現場比價！）",
          img: "images/item_rice_cooker.jpg",
          mapQuery: "ウインクデジタル 秋葉原",
          desc: "① 10:40 先喺 Super Hotel Premier 放低大篋 ➔ ② 10:45 行 2 分鐘去 Wink Digital（10:30開）買已留貨嘅「象印 炎舞炊き NX-AB10」（連箱重約 9.5–10.5kg，外箱約 32×41×30.5cm）➔ ③ 搬返酒店一齊寄存！順路可過萬世橋行 4 分鐘去「ヤマト運輸 秋葉原駅前営業所」（外神田1-15-8，紅日照開 09:00–19:30）用 ¥330 買定塊「クロネコボックス 14（140サイズ，內寸 39×59×38cm）」＋封箱膠紙放酒店！",
          foods: [
            {
              name: "入手目標：象印 炎舞炊き NX-AB10（5.5合）＋ 黑貓 14 號箱",
              jpOrder: "象印 炎舞炊き NX-AB10 ／ クロネコボックス 14（140サイズ）",
              note: "郵局無 140 箱賣！黑貓 14 號箱放完原箱四圍仲有 3.5–9cm 塞衫防撞，三邊和 140cm 完美合乎航空 ≤158cm 規定。",
              img: "images/item_rice_cooker.jpg"
            }
          ],
          transitNext: {
            summary: "秋葉原 ➔ 御徒町（JR 山手線／京濱東北線 坐 1 個站 2 分鐘）",
            detail: "於 JR 秋葉原站（1・2號月台）搭往上野方向列車，2 分鐘到「御徒町站」，北口出轉入アメ横行 2 分鐘即到。",
            fromJp: "秋葉原",
            toJp: "御徒町",
            mapOrigin: "秋葉原駅",
            mapDest: "摩利支天 徳大寺"
          }
        },
        {
          time: "11:25 – 11:50",
          type: "寺院參拜",
          name: "摩利支天 德大寺（上野阿美橫丁）",
          jpName: "摩利支天 徳大寺",
          phone: "03-3831-7926",
          address: "東京都台東区上野4-6-2",
          exitInfo: "JR「御徒町站」北口步行 2 分鐘／銀座線「上野廣小路站」步行 3 分鐘（06:30–18:30）",
          payment: "💴 香油、御守、御朱印只收現金",
          img: "images/tokudaiji.jpg",
          mapQuery: "摩利支天 徳大寺 上野",
          desc: "日本三大摩利支天之一，坐落於熱鬧阿美橫丁二樓，以除厄開運、保佑旅途與勝負運聞名。",
          transitNext: {
            summary: "上野広小路 ➔ 浅草（東京 Metro 銀座線 直達 5 分鐘）",
            detail: "由德大寺行 3 分鐘落「上野広小路站」，搭【東京 Metro 銀座線・浅草行】（坐 3 個站，5 分鐘）到終點「浅草站」，務必行【1號 雷門出口】一上地面對面馬路就係龜十！",
            fromJp: "上野広小路",
            toJp: "浅草",
            mapOrigin: "上野広小路駅",
            mapDest: "亀十 浅草"
          }
        },
        {
          time: "12:05 – 13:00",
          type: "東京三大銅鑼燒",
          name: "御菓子司 龜十（浅草）",
          jpName: "御菓子司 亀十",
          phone: "03-3841-2210",
          address: "東京都台東区雷門2-18-11",
          exitInfo: "東京 Metro 銀座線「浅草站」1號出口過馬路即達（10:00–19:00，賣完即止）",
          payment: "💴 100% 只收現金（不可碌卡／不可用 IC 卡！）｜每個約 ¥430",
          img: "images/food_kameju.jpg",
          mapQuery: "亀十 浅草",
          desc: "成人之日紅日必排長龍（預 45–60 分鐘），下午極易賣晒所以一到淺草即排！鬆軟似班戟嘅手燒餅皮，黑餡（大納言紅豆）同白餡（手亡豆）兩款原材料都只有「糖、麵粉、雞蛋、豆、膨張劑」，無豬油無魚膠粉，蛋奶素 100% 食得！保質期 3 日（1/11買剛好帶返香港食，記得手提上機免壓扁）。",
          foods: [
            {
              name: "龜十銅鑼燒（黑豆沙 ／ 白豆沙）",
              jpOrder: "どら焼き（黒あん ／ 白あん）",
              note: "只收現金！黑白兩味各有特色，建議兩款都買。",
              img: "images/food_dorayaki.jpg"
            }
          ]
        },
        {
          time: "13:00 – 13:35",
          type: "極速素食午餐",
          name: "CoCo壱番屋 東武浅草駅前店",
          jpName: "カレーハウスCoCo壱番屋 東武浅草駅前店",
          phone: "03-5806-3551",
          address: "東京都台東区花川戸1-3-2 井門浅草ビル",
          exitInfo: "由「龜十」過馬路步行僅 2–3 分鐘（銀座線/東武淺草站旁，11:00–24:00）",
          payment: "💳 可碌卡／IC卡／QR／現金｜約 ¥900–1,350",
          img: "images/food_coco_curry.jpg",
          mapQuery: "CoCo壱番屋 東武浅草駅前店",
          desc: "紅日快靚正首選！確定供應無動物性原料嘅「ココイチベジカレー（Veggie Curry）」。平板落單必揀ベジソース素汁底，蛋奶素推薦加配滑蛋＋芝士＋菠菜或茄子，5–8 分鐘上枱，食完穿過淺草寺行去 Rockza 時間超充裕！",
          foods: [
            {
              name: "CoCo壹全素咖哩底 ＋ 滑蛋 ＋ 芝士 ＋ 菠菜",
              jpOrder: "ココイチベジカレー ＋ スクランブルエッグ ＋ チーズ ＋ ほうれん草",
              note: "⚠️ 必認明「ココイチベジカレー」專頁落單（普通ポーク/ビーフ汁含肉）！",
              img: "images/food_coco_curry.jpg"
            }
          ]
        },
        {
          time: "13:35 – 15:55（➔ 16:10–17:15 返房封箱叉電！）",
          type: "淺草寺 ＆ 劇場睇 Show",
          name: "淺草寺（穿過本堂）➔ 淺草 Rockza（第 1 場 14:00–15:50）",
          jpName: "浅草ロック座",
          phone: "03-3844-0693",
          address: "東京都台東区浅草2-10-12",
          exitInfo: "由東武淺草站穿過淺草寺本堂往西行去「浅草六区」約 10–12 分鐘（離 TX 淺草站僅 2 分鐘！）",
          payment: "💴 當日窗口買飛（一般 ¥6,000，建議備現金；唔使預先網上買飛）",
          img: "images/asakusa_rockza.jpg",
          mapQuery: "浅草ロック座",
          desc: "日本最具藝術感與歷史嘅殿堂級劇場！13:30 開場、第 1 場 14:00–15:50。全場自由席＋不清場制，13:40–13:50 即場買飛入場即可（開演後亦隨時入得）。⚠️ 場內絕對嚴禁影相拍片。💡【15:55 省力秘技】Rockza 完場行 2 分鐘落 TX「浅草駅」坐 5 分鐘直接返秋葉原 Super Hotel 提早 Check-in，放低龜十銅鑼燒＋趁清醒將象印 NX-AB10 裝入 140 紙箱封好＋攤床休息 30 分鐘，17:25 再行 2 分鐘落岩本町站 13 分鐘直達新宿食飯睇 Jazz！（如仲精神想留淺草寺補影相，亦可 16:55 由田原町去赤坂見附轉丸ノ内線直達新宿三丁目。）",
          transitNext: {
            summary: "【極速叉電線】TX 浅草 ➔ 秋葉原（5 分鐘返房封箱休息）➔ 17:25 岩本町 ➔ 新宿三丁目（13 分鐘直達）",
            detail: "① 15:55 由 Rockza 行 2 分鐘落 TX「浅草駅」，搭【つくばエクスプレス・秋葉原行】只坐 2 個站（5 分鐘！）返秋葉原 Super Hotel 辦理 Check-in、放低龜十、封好飯煲箱及休息 30 分鐘；② 17:25 酒店行 2 分鐘落都營新宿線「岩本町駅」搭往新宿方向（13 分鐘直達免轉車！）到「新宿三丁目駅」C5 出口即達 18:00 AIN SOPH. 晚餐！｜（後備唔返酒店直去：田原町 ➔ 銀座線到赤坂見附對面月台轉丸ノ内線 ➔ 新宿三丁目，32 分鐘）",
            fromJp: "浅草(つくばエクスプレス)",
            toJp: "秋葉原",
            mapOrigin: "浅草ロック座",
            mapDest: "スーパーホテルPremier秋葉原"
          }
        },
        {
          time: "18:00 – 18:55",
          type: "高質全素晚餐",
          name: "AIN SOPH. Journey 新宿店（Pit Inn 行 2 分鐘）",
          jpName: "AIN SOPH. Journey 新宿店",
          phone: "050-3503-8688",
          address: "東京都新宿区新宿3-8-9 新宿Qビル B1F–2F",
          exitInfo: "都營新宿線／Metro「新宿三丁目站」C5 出口步行 1 分鐘（晚市 18:00–21:30）",
          payment: "💳 可碌信用卡／IC卡／現金｜約 ¥2,500–3,800",
          img: "images/food_vegan_burger.jpg",
          mapQuery: "AIN SOPH. Journey 新宿",
          desc: "東京人氣第一全素餐廳，位置就喺新宿 Pit Inn 隔離街口！建議預先上網 Book 定 18:00 開門頭輪位，必試植物肉芝士漢堡、大豆素炸雞、西班牙素飯或招牌「天國鬆餅」，18:55 埋單行 2 分鐘直入 Pit Inn！",
          foods: [
            {
              name: "全素植物肉芝士漢堡 ／ 招牌天國鬆餅",
              jpOrder: "リプルチーズバーガー ／ 天使のパンケーキ",
              note: "全店 100% Vegan 無任何肉魚成分，擺盤味道極高質。",
              img: "images/food_vegan_burger.jpg"
            }
          ]
        },
        {
          time: "19:00 開場 ／ 19:30 開演（約 22:00 完場）",
          type: "傳奇 Jazz Live",
          name: "新宿 Pit Inn（新宿ピットイン）",
          jpName: "新宿ピットイン",
          phone: "03-3354-2024",
          address: "東京都新宿区新宿2-12-4 アコードビル B1F",
          exitInfo: "「新宿三丁目站」C5／C8 出口步行 2–3 分鐘",
          payment: "💴 現金優先（門票一般約 ¥3,850–4,400 連 1 Drink，部分支援卡，備現金最穩）",
          img: "images/shinjuku_jazz.jpg",
          mapQuery: "新宿ピットイン",
          desc: "1965 年創立嘅日本爵士樂聖地！⚠️ 注意夜の部係【19:00 開場 Open ／ 19:30 開演 Start】，按事前官網預約嘅「整理番號」順序入場揀位，所以 19:00 前到場最好！通常演兩節（2 Sets）至 22:00 左右。",
          transitNext: {
            summary: "新宿三丁目 ➔ 岩本町（都營新宿線 直達 13 分鐘免轉車！）",
            detail: "完場行 2 分鐘落「新宿三丁目站」搭【都營新宿線（往本八幡方向）】，一程直達「岩本町站」（僅 13 分鐘！），【A3 出口】上地面行 2 分鐘即返抵 Super Hotel Premier 秋葉原直接沖涼瞓覺！（如下午已返房 Check-in 封好 140 飯煲箱，夜晚返到房完全零功夫！）",
            fromJp: "新宿三丁目",
            toJp: "岩本町",
            mapOrigin: "新宿ピットイン",
            mapDest: "スーパーホテルPremier秋葉原"
          }
        }
      ],
      backupRestaurants: [
        {
          slot: "Day 4 淺草午餐後備 ①",
          name: "まるごとVeganダイニング浅草",
          phone: "03-5830-8134",
          address: "東京都台東区花川戸1-3-1（銀座線淺草站行 2 分鐘，近 CoCo壹）",
          payment: "💳 可碌卡／現金｜約 ¥1,500–2,200",
          orderJp: "ヴィーガン唐揚げ定食 ／ ヴィーガンバーガー",
          note: "100% 全素餐廳，無五葷選項亦有提供。",
          img: "images/food_vegan_burger.jpg",
          mapQuery: "まるごとVeganダイニング浅草"
        },
        {
          slot: "Day 4 淺草午餐後備 ②",
          name: "SUKE6 DINER（スケロクダイナー）",
          phone: "03-5830-3367",
          address: "東京都台東区花川戸1-11-1（淺草站行 4 分鐘，08:00–18:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥1,400–1,900",
          orderJp: "アボカド＆エッグトースト ／ フライパンケーキ",
          note: "自家天然酵母麵包工廠併設 Cafe，牛油果煎蛋多士同鐵鍋鬆餅好出名。",
          img: "images/food_komeda.jpg",
          mapQuery: "SUKE6 DINER 浅草"
        },
        {
          slot: "Day 4 秋葉原素食備選（若早咗喺秋葉原食）",
          name: "こまきしょくどう 鎌倉不識庵",
          phone: "03-5577-5358",
          address: "東京都千代田区神田練塀町8-2 CHABARA内（秋葉原站電氣街口行 2 分鐘，11:00–20:00）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥1,300–1,700",
          orderJp: "精進料理定食（車麩のフライなど）",
          note: "寺院料理傳人主理嘅日式精進料理定食，健康好味。",
          img: "images/food_tempura.jpg",
          mapQuery: "こまきしょくどう 鎌倉不識庵 秋葉原"
        }
      ]
    },

    {
      day: 5,
      date: "2027年1月12日（二）",
      shortDate: "1/12 (二)",
      title: "東京站 Hololive Shop ➔ 秋葉原 3 店快閃 ➔ Royal Host 素咖哩 ➔ 成田 16:50 機",
      hotel: "返程（16:50 成田起飛）",
      heroImg: "images/tokyo_station.jpg",
      dailyCashTip: "💴 當日建議剩餘現金／卡：動漫店、Royal Host、Skyliner 全部可碌卡！預留 ¥2,000–3,000 現金備用（如截的士去東京站搭後備巴士亦只係 ~¥1,200）",
      highlights: [
        "09:30 退房將大篋＋打包好嘅 140 箱飯煲寄存喺 Super Hotel 前台",
        "10:00 準時入場東京站一番街 Hololive Official Shop",
        "11:00 準時連環快閃秋葉原 Kotobukiya ➔ Fandom Akiba ➔ Rashinban",
        "12:15 Royal Host 食 NIKUVEGE 素咖哩 ➔ 13:20 拎篋搭 Skyliner 14:23 到成田"
      ],
      alert: "🚨 動線黃金法則：① 東京站 Hololive 10:00 開，秋葉原壽屋/Fandom/Rashinban 新館全部 11:00 開，所以一定係「10:00 東京站 ➔ 11:00 返秋葉原」！（大篋放秋葉原酒店唔使拖去東京站迷宮搵櫃）。② Royal Host 必避開牛湯底「焗洋蔥湯」！③ 最遲 13:20 喺秋葉原上車去日暮里轉 13:40 Skyliner！",
      stops: [
        {
          time: "08:30 – 09:40",
          type: "早餐＆退房寄存",
          name: "Super Hotel Premier 秋葉原（寄存大篋＋140箱飯煲）",
          jpName: "スーパーホテルPremier秋葉原",
          phone: "03-6671-9000",
          address: "東京都千代田区神田須田町2-25-8",
          exitInfo: "JR 秋葉原站步行 4 分鐘",
          payment: "💳 自助退房無須手續",
          img: "images/akihabara.jpg",
          mapQuery: "スーパーホテルPremier秋葉原",
          desc: "可食酒店早餐（或 08:30 先去 Royal Host 食銅板 Pancake 早午餐）。09:30 退房將大篋＋封好嘅 140 箱飯煲寄存前台，一身輕裝搭 4 分鐘 JR 去東京站！",
          transitNext: {
            summary: "秋葉原 ➔ 東京（JR 山手線／京濱東北線 4 分鐘）",
            detail: "於 JR 秋葉原站（3號月台）搭往東京・品川方向列車，坐 2 個站（4 分鐘）到「東京站」，跟指示牌往【八重洲地下中央口】改札出站即見「東京駅一番街 B1 東京キャラクターストリート」。",
            fromJp: "秋葉原",
            toJp: "東京",
            mapOrigin: "秋葉原駅",
            mapDest: "hololive production official shop in Tokyo Station"
          }
        },
        {
          time: "10:00 – 10:40",
          type: "官方專門店",
          name: "hololive production official shop in Tokyo Station",
          jpName: "hololive production official shop in Tokyo Station",
          phone: "03-6275-6922",
          address: "東京都千代田区丸の内1-9-1 東京駅一番街 B1F 東京キャラクターストリート",
          exitInfo: "JR「東京站」八重洲地下中央口改札外即達（10:00–20:30）",
          payment: "💳 可碌信用卡／IC卡／QR／現金（滿額可辦東京一番街免稅櫃檯退稅，留意排隊時間）",
          img: "images/tokyo_station.jpg",
          mapQuery: "hololive production official shop in Tokyo Station",
          desc: "10:00 一開門入場最少人！掃齊東京站限定車長風立牌、徽章及名產禮盒。（⚠️ 記得預先睇官方 X 確認 1/9–10 Live 後有無實施 LivePocket 整理券）。",
          transitNext: {
            summary: "東京 ➔ 秋葉原（JR 山手線／京濱東北線 4 分鐘）",
            detail: "買完入返八重洲地下中央口，上 4・5 號月台搭往上野・秋葉原方向列車，4 分鐘返到「秋葉原站」（電氣街口出）。",
            fromJp: "東京",
            toJp: "秋葉原",
            mapOrigin: "東京駅",
            mapDest: "コトブキヤ秋葉原館"
          }
        },
        {
          time: "11:00 – 12:05",
          type: "秋葉原 3 店快閃",
          name: "Kotobukiya（壽屋）➔ Fandom Akiba ➔ Rashinban（指南針）",
          jpName: "コトブキヤ秋葉原館 ／ Fandom Akiba ／ らしんばん秋葉原店新館",
          phone: "03-5298-6300",
          address: "東京都千代田区外神田1-8-8（壽屋）／ 外神田1-14-1（Fandom）／ 外神田1-7-6 AKIBAカルチャーズZONE（Rashinban新館）",
          exitInfo: "JR「秋葉原站」電氣街口步行 2–4 分鐘（三間舖互相只隔 1–2 分鐘腳程！）",
          payment: "💳 三間均支援信用卡／IC卡／現金（滿 ¥5,500 帶貼紙護照可免稅）",
          img: "images/kotobukiya.jpg",
          mapQuery: "Fandom Akiba 秋葉原",
          desc: "三間都係 11:00 準時開門（Radio 會館 5F 嘅 Rashinban 則 10:00 開）！每間精準行 20 分鐘：① 壽屋（03-5298-6300）睇官方 Hololive 專櫃 ➔ ② Fandom Akiba（03-6262-9050）全棟 VTuber 中古稀有週邊尋寶 ➔ ③ Rashinban 新館（03-5298-2100，AKIBA Cultures ZONE 1–2F）。"
        },
        {
          time: "12:05 – 12:18（若 Day 1 池袋已買齊可跳過）",
          type: "ReGLOSS 補貨後備",
          name: "【補貨後備】カラオケの鉄人 コラボミックス秋葉原電気街店（7F）",
          jpName: "カラオケの鉄人 コラボミックス秋葉原電気街店",
          phone: "03-6285-2309",
          address: "東京都千代田区外神田4-4-3 秋葉原SILビル 7F",
          exitInfo: "中央通沿線，就喺 Royal Host 秋葉原店隔離步行 1 分鐘（80米）！（10:00–22:00）",
          payment: "💳 可碌信用卡／IC卡／QR／現金",
          img: "images/karatetsu.jpg",
          mapQuery: "カラオケの鉄人 コラボミックス秋葉原電気街店",
          desc: "✅ 若 Day 1 喺池袋東口店已經買齊晒 ReGLOSS 周邊，呢站可直接跳過直入隔離 Royal Host 食飯！若 Day 1 有個別熱門款式斷貨，食飯前順路搭𨋢上 7F 望一望執漏（只隔 Royal Host 1 分鐘腳程，零繞路；若兩間都斷，返港後 1/22–2/14 仲有 Animate 事後通販兜底）。",
          foods: [
            {
              name: "ReGLOSS × カラ鉄 周邊補貨（唔唱K純買周邊）",
              jpOrder: "カラオケ利用なしで、ReGLOSSコラボのグッズ購入のみお願いします。",
              note: "直接同 7F 櫃檯講唔唱 K 淨買周邊，5–10 分鐘買完落樓即食 Royal Host！",
              img: "images/karatetsu.jpg"
            }
          ]
        },
        {
          time: "12:20 – 13:05",
          type: "蛋奶素午餐",
          name: "Royal Host 秋葉原店（ロイヤルホスト）",
          jpName: "ロイヤルホスト 秋葉原店",
          phone: "03-5209-2632",
          address: "東京都千代田区外神田4-5-4 亀松ビル 2F",
          exitInfo: "中央通沿線，由 Fandom / AKIBA Cultures ZONE 步行約 3 分鐘（08:00–23:00）",
          payment: "💳 可碌信用卡／IC卡／QR／現金｜約 ¥1,500–2,400",
          img: "images/food_royalhost_curry.jpg",
          mapQuery: "ロイヤルホスト 秋葉原店",
          desc: "✅ 必食常設素食主菜「NIKUVEGE ベジタブルカレー＆雑穀ごはん」（植物肉配 9 種彩菜及藜麥奇亞籽雜穀飯，官方無動物性原料），再加銅板手煎 Pancake 或鮮果芭菲收尾！⚠️ 千祈唔好嗌招牌「焗洋蔥湯（オニオングラタンスープ）」或コンソメ湯，係牛肉湯底！",
          foods: [
            {
              name: "NIKUVEGE 植物肉彩菜雜穀飯咖哩",
              jpOrder: "NIKUVEGE ベジタブルカレー＆雑穀ごはん（※スープなし／グリーンサラダ追加可）",
              note: "香料濃郁微辣配素炸野菜，切記唔好加配牛湯底焗洋蔥湯！",
              img: "images/food_royalhost_curry.jpg"
            },
            {
              name: "Royal Host 傳統銅板手煎鬆餅",
              jpOrder: "パンケーキ",
              note: "蛋奶素必試名物，外脆內軟配牛油楓糖漿。",
              img: "images/food_pancake.jpg"
            }
          ],
          transitNext: {
            summary: "13:05 返酒店拎篋 ➔ 13:20 秋葉原搭 JR 去日暮里 ➔ 13:40 Skyliner ➔ 14:21/14:23 到成田機場",
            detail: "13:05 行返 Super Hotel Premier 拎大篋＋飯煲箱 ➔ 13:20 JR 秋葉原站(1・2號月台)搭山手線/京濱東北線（往上野・田端，7分鐘）到「日暮里站」（北改札有升降機及京成專用聯絡閘口）➔ 搭【京成 Skyliner 151號（13:40發 ➔ 14:21 T2 / 14:23 T1）】（若趕到 13:25 Skyliner 49號更早 20 分鐘到！）。",
            fromJp: "秋葉原",
            toJp: "成田空港",
            mapOrigin: "スーパーホテルPremier秋葉原",
            mapDest: "成田国際空港",
            backupPlan: "🔄 【出機場雙重後備方案】① 若京成線/Skyliner 停駛：秋葉原搭 JR 山手線（往東京，4分鐘）到「東京站」地下總武月台，轉 JR N'EX 25號(13:03發➔13:58到) 或 N'EX 27號(13:33發➔14:27 T2 / 14:30 T1)。② 若鐵路大延誤或唔想搬 21kg 飯煲箱上落月台：直接喺酒店門口截的士（約5分鐘，¥1,100）去「東京駅 八重洲南口 高速バスターミナル 7・8番のりば」搭免預約直達巴士 TYO-NRT（13:00 或 13:20 發車，¥1,500，司機幫搬行李，約 14:05/14:25 到機場）。"
          }
        },
        {
          time: "14:25 – 16:50",
          type: "寄艙＆回程起飛",
          name: "成田國際機場（16:50 起飛返港）",
          jpName: "成田国際空港",
          phone: "0476-34-8000",
          address: "千葉県成田市古込1-1",
          exitInfo: "京成「空港第2ビル站」（T2/T3）或「成田空港站」（T1）直結客運大樓",
          payment: "💳 機場商店全面支援信用卡／IC卡／餘額現金",
          img: "images/skyliner.jpg",
          mapQuery: "成田国際空港",
          desc: "🚨 【2026/11 新退稅制「先付後退」必做第一步】：去航空公司櫃檯寄艙託運 140 箱電飯煲之前，務必先帶住免稅買嘅【望遠鏡】（及電飯煲如做咗免稅）去出發大堂「税関確認端末（海關確認機）」嘟一嘟新護照確認帶出境，10% 消費稅先會自動退返落信用卡！之後辦理 Check-in 寄艙（主篋＋140 箱飯煲共 2 件；銅鑼燒手提上機）。若 TTP 一次審査已批出，寄完篋可去 T1 中央大樓／T2 3F 出發大堂（08:00–16:00）或出國審查場 TTP 櫃檯交 ¥4,000 収入印紙領取 TTP 卡！"
        }
      ],
      backupRestaurants: [
        {
          slot: "Day 5 成田機場上機前全素拉麵兜底（T1 禁區內 ／ T2 安檢前）",
          name: "T's たんたん 成田空港店（第1／第2ターミナル）",
          phone: "0476-33-2920",
          address: "T1店：第1ターミナル南ウイング3F 出境後禁區內（0476-33-2920）／ T2店：第2ターミナル本館4F 安檢前（0476-32-0031）",
          payment: "💳 可碌卡／IC卡／現金｜約 ¥1,100–1,500",
          orderJp: "金胡麻たんたん麺 ＋ ヴィーガン餃子",
          note: "完全無肉無魚無蛋奶嘅超濃郁金芝麻擔擔麵，回程上機前完美句號！",
          img: "images/food_tantanmen.jpg",
          mapQuery: "T'sたんたん 成田空港"
        }
      ]
    }
  ]
};
