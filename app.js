(function () {
  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = "jp20270108_checklist_v1";

  let activeTab = "home"; // 'home' | 'day-1'..'day-5' | 'checklist' | 'budget'
  let hideCompletedChecklist = false;

  // WMO Weather Code Mapping
  function parseWmo(code) {
    if (code === 0) return { icon: "☀️", text: "天晴乾燥" };
    if (code === 1 || code === 2) return { icon: "🌤️", text: "晴時多雲" };
    if (code === 3) return { icon: "☁️", text: "多雲" };
    if (code === 45 || code === 48) return { icon: "🌫️", text: "有霧" };
    if (code >= 51 && code <= 67) return { icon: "🌦️", text: "有雨" };
    if (code >= 71 && code <= 77) return { icon: "❄️", text: "降雪" };
    if (code >= 80 && code <= 82) return { icon: "🌧️", text: "陣雨" };
    if (code >= 85 && code <= 86) return { icon: "🌨️", text: "陣雪" };
    if (code >= 95) return { icon: "⛈️", text: "雷雨" };
    return { icon: "🌤️", text: "大致良好" };
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildNavUrl(query, address) {
    const dest = address ? `${query} ${address}` : query;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}&travelmode=transit`;
  }

  function buildMapSearchUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function buildTransitRouteUrl(origin, dest) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=transit`;
  }

  function buildYahooTransitUrl(fromJp, toJp) {
    return `https://transit.yahoo.co.jp/search/result?from=${encodeURIComponent(fromJp)}&to=${encodeURIComponent(toJp)}`;
  }

  // Checklist State
  function loadChecklist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return DATA.checklist.map((item) => ({
      id: item.id,
      cat: item.cat,
      text: item.text,
      checked: !!item.defaultChecked,
      custom: false
    }));
  }

  function saveChecklist(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }

  let checklistItems = loadChecklist();

  // Header Initialization
  function initHeader() {
    document.getElementById("hero-title").textContent = DATA.meta.title;
    document.getElementById("hero-sub").textContent = DATA.meta.subtitle;
    document.getElementById("hero-dates").textContent = DATA.meta.dateRange;
    document.getElementById("holiday-banner").textContent = DATA.meta.holidayAlert;
  }

  // Navigation Rendering
  function renderNav() {
    const tabs = [
      { id: "home", label: "🏠 主頁總覽" },
      { id: "day-1", label: "Day 1 (1/8 池袋/溫泉)" },
      { id: "day-2", label: "Day 2 (1/9 神宮/橫濱)" },
      { id: "day-3", label: "Day 3 (1/10 媽祖廟/Live)" },
      { id: "day-4", label: "Day 4 (1/11 買煲/淺草/Jazz)" },
      { id: "day-5", label: "Day 5 (1/12 東京站/秋葉原)" },
      { id: "checklist", label: "✅ 出發 Checklist" },
      { id: "budget", label: "💴 現金預算 & 交通攻略" }
    ];
    const navEl = document.getElementById("nav-tabs");
    navEl.innerHTML = tabs
      .map(
        (t) =>
          `<button class="nav-tab ${activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${esc(t.label)}</button>`
      )
      .join("");

    navEl.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.getAttribute("data-tab"));
      });
    });
  }

  function switchTab(tabId) {
    activeTab = tabId;
    renderNav();
    syncMobileBottomNav();
    renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncMobileBottomNav() {
    document.querySelectorAll("[data-idx-tab]").forEach((btn) => {
      const target = btn.getAttribute("data-idx-tab");
      const isDay = activeTab.startsWith("day-") && target === "day-1";
      btn.classList.toggle("active", activeTab === target || isDay);
    });
  }

  function openIdxModal(tag, html) {
    const modal = document.getElementById("idx-zoom-modal");
    const tagEl = document.getElementById("idx-modal-tag");
    const bodyEl = document.getElementById("idx-modal-body");
    if (!modal || !bodyEl) return;
    if (tagEl) tagEl.textContent = tag;
    bodyEl.innerHTML = html;
    modal.classList.remove("hidden");
  }

  function openIdxVegMasterCard() {
    openIdxModal(
      "🥚🥛 蛋奶素日文溝通大字卡（請出示畀店員睇）",
      `
        <div class="idx-zoom-jp" style="font-size:1.28rem;">
          すみません、私は<span style="color:#059669;">ベジタリアン（卵・乳製品OK）</span>です。
        </div>
        <div style="background:#ecfdf5;color:#065f46;border-left:4px solid #10b981;padding:10px;border-radius:9px;font-weight:800;font-size:0.94rem;margin-bottom:8px;">
          ⭕ <strong>食べられるもの（OK）：</strong><br/>野菜・卵（たまご）・乳製品（チーズ・牛乳・バター）・きのこ・大豆製品
        </div>
        <div style="background:#fff1f2;color:#9f1239;border-left:4px solid #e11d48;padding:10px;border-radius:9px;font-weight:800;font-size:0.94rem;margin-bottom:10px;">
          ❌ <strong>食べられないもの（NG）：</strong><br/>肉類・魚介類・<strong>かつお出汁（魚介だし）</strong>・コンソメ・ラード・ゼラチン
        </div>
        <div style="font-size:0.8rem;color:#64748b;">💡 提示：點擊任何餐廳入面嘅綠色日文點餐框（🗣️），亦可以放大該菜式日文畀店員睇！</div>
      `
    );
  }

  // Weather Fetching & Rendering
  let weatherCache = null;

  async function fetchLiveWeather() {
    try {
      const url =
        "https://api.open-meteo.com/v1/forecast?latitude=35.6895,35.4658&longitude=139.6917,139.6223&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=16";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather API failed");
      const json = await res.json();
      const tokyoData = Array.isArray(json) ? json[0] : json;
      const yokoData = Array.isArray(json) && json[1] ? json[1] : tokyoData;
      weatherCache = {
        fetchedAt: new Date(),
        tokyo: tokyoData,
        yokohama: yokoData
      };
    } catch (err) {
      weatherCache = { error: true };
    }
    updateWeatherUI();
  }

  function updateWeatherUI() {
    const statusEl = document.getElementById("weather-status");
    const gridEl = document.getElementById("weather-grid");
    if (!statusEl || !gridEl) return;

    const today = new Date();
    const tripStart = new Date("2027-01-08T00:00:00+09:00");
    const diffDays = Math.ceil((tripStart - today) / (1000 * 60 * 60 * 24));

    if (weatherCache && !weatherCache.error && weatherCache.tokyo) {
      const tCur = weatherCache.tokyo.current;
      const yCur = weatherCache.yokohama.current;
      const tWmo = parseWmo(tCur.weather_code);
      const yWmo = parseWmo(yCur.weather_code);
      const timeStr = weatherCache.fetchedAt.toLocaleTimeString("zh-HK", {
        hour: "2-digit",
        minute: "2-digit"
      });
      const countdownMsg =
        diffDays > 16
          ? `距離出發仲有 ${diffDays} 日（12月24日起自動切換為每日實時預報）`
          : diffDays > 0
          ? `距離出發仲有 ${diffDays} 日（已進入實時預報範圍）`
          : "旅途進行中／已完成";

      statusEl.innerHTML = `
        <div class="weather-live-now">
          <span>🗼 東京目前即時：${tWmo.icon} ${Math.round(tCur.temperature_2m)}°C</span>
          <span>⚓ 橫濱目前即時：${yWmo.icon} ${Math.round(yCur.temperature_2m)}°C</span>
        </div>
        <div>🔄 自動更新於 ${esc(timeStr)} ｜ ${esc(countdownMsg)}</div>
      `;
    } else {
      statusEl.innerHTML = `
        <div class="weather-live-now"><span>🌤️ 東京・橫濱 1月上旬冬季氣候（平均 2°C – 10°C）</span></div>
        <div>離線模式：顯示歷年 1 月上旬氣候基準（連網時自動更新即時天氣）</div>
      `;
    }

    gridEl.innerHTML = DATA.weatherTargets
      .map((wt) => {
        let isLive = false;
        let icon = "☀️";
        let minT = wt.avgMin;
        let maxT = wt.avgMax;
        let desc = "1月上旬平均（晴朗乾燥・早晚寒冷）";

        if (weatherCache && !weatherCache.error) {
          const src = wt.city === "yokohama" ? weatherCache.yokohama : weatherCache.tokyo;
          if (src && src.daily && Array.isArray(src.daily.time)) {
            const idx = src.daily.time.indexOf(wt.date);
            if (idx !== -1) {
              isLive = true;
              const wmo = parseWmo(src.daily.weather_code[idx]);
              icon = wmo.icon;
              minT = Math.round(src.daily.temperature_2m_min[idx]);
              maxT = Math.round(src.daily.temperature_2m_max[idx]);
              const rain = src.daily.precipitation_probability_max
                ? src.daily.precipitation_probability_max[idx]
                : 0;
              desc = `${wmo.text}｜降雨機率 ${rain ?? 0}%`;
            }
          }
        }

        return `
          <div class="weather-card" data-goto-day="day-${wt.day}" title="點擊查看 Day ${wt.day} 詳細行程">
            <div class="w-top">
              <span class="w-date">Day ${wt.day}・${esc(wt.label)}</span>
              <span class="w-badge ${isLive ? "live" : "climate"}">${isLive ? "🟢 實時預報" : "📅 歷年平均"}</span>
            </div>
            <div class="w-area">${esc(wt.area)}</div>
            <div class="w-main">
              <span class="w-icon">${icon}</span>
              <div class="w-temps"><span class="min">${minT}°</span> / <span class="max">${maxT}°C</span></div>
            </div>
            <div class="w-desc">${esc(desc)}</div>
          </div>
        `;
      })
      .join("");

    gridEl.querySelectorAll(".weather-card").forEach((c) => {
      c.addEventListener("click", () => switchTab(c.getAttribute("data-goto-day")));
    });
  }

  // Render Checklist Block
  function buildChecklistHTML() {
    const total = checklistItems.length;
    const doneCount = checklistItems.filter((i) => i.checked).length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const groups = {};
    checklistItems.forEach((item) => {
      if (hideCompletedChecklist && item.checked) return;
      if (!groups[item.cat]) groups[item.cat] = [];
      groups[item.cat].push(item);
    });

    const groupsHtml = Object.keys(groups)
      .map(
        (cat) => `
        <div class="cl-group">
          <div class="cl-group-title">${esc(cat)}</div>
          ${groups[cat]
            .map(
              (it) => `
            <label class="cl-item ${it.checked ? "done" : ""}" data-id="${esc(it.id)}">
              <input type="checkbox" ${it.checked ? "checked" : ""} data-check-id="${esc(it.id)}" />
              <span>${esc(it.text)}</span>
              ${
                it.custom
                  ? `<button type="button" class="cl-del" data-del-id="${esc(it.id)}" title="刪除">✕</button>`
                  : ""
              }
            </label>
          `
            )
            .join("")}
        </div>
      `
      )
      .join("");

    return `
      <div class="section-card" id="checklist-section">
        <div class="section-header">
          <div>
            <div class="section-title">✅ 出發前準備・訂枱・留貨互動 Checklist</div>
            <div class="section-sub">自動儲存喺你部手機／電腦瀏覽器，剔完唔會消失</div>
          </div>
        </div>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>完成進度：${doneCount} / ${total} 項</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="checklist-controls">
          <form class="checklist-add-form" id="cl-add-form">
            <input type="text" id="cl-new-input" placeholder="＋ 新增自訂準備項目（例如：帶應援棒電池、買旅遊保...）" />
            <button type="submit" class="btn-sm brand">新增</button>
          </form>
          <button type="button" class="btn-sm" id="cl-toggle-hide">${
            hideCompletedChecklist ? "顯示全部項目" : "只睇未完成"
          }</button>
          <button type="button" class="btn-sm" id="cl-reset-btn">重設預設清單</button>
        </div>
        <div>${groupsHtml || `<p style="color:var(--veg);font-weight:700;">🎉 恭喜！所有準備項目已經全部完成！</p>`}</div>
      </div>
    `;
  }

  function bindChecklistEvents(root) {
    root.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-check-id");
        checklistItems = checklistItems.map((it) =>
          it.id === id ? { ...it, checked: cb.checked } : it
        );
        saveChecklist(checklistItems);
        renderMain();
      });
    });

    root.querySelectorAll("[data-del-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute("data-del-id");
        checklistItems = checklistItems.filter((it) => it.id !== id);
        saveChecklist(checklistItems);
        renderMain();
      });
    });

    const addForm = root.querySelector("#cl-add-form");
    if (addForm) {
      addForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = root.querySelector("#cl-new-input");
        const val = (inp.value || "").trim();
        if (!val) return;
        checklistItems.push({
          id: "custom_" + Date.now(),
          cat: "📌 自訂追加項目",
          text: val,
          checked: false,
          custom: true
        });
        saveChecklist(checklistItems);
        renderMain();
      });
    }

    const hideBtn = root.querySelector("#cl-toggle-hide");
    if (hideBtn) {
      hideBtn.addEventListener("click", () => {
        hideCompletedChecklist = !hideCompletedChecklist;
        renderMain();
      });
    }

    const resetBtn = root.querySelector("#cl-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("確定要重設 Checklist 回到初始狀態嗎？")) {
          localStorage.removeItem(STORAGE_KEY);
          checklistItems = loadChecklist();
          renderMain();
        }
      });
    }
  }

  // Budget & Transit Section HTML
  function buildBudgetAndTransitHTML() {
    const b = DATA.budgetSummary;
    const tg = DATA.transitGuide;
    return `
      <div class="section-card">
        <div class="section-header">
          <div>
            <div class="section-title">💴 現金 vs 信用卡預算指南（要帶幾多日圓？）</div>
            <div class="section-sub">${esc(b.note)}</div>
          </div>
        </div>
        <div class="budget-toggle-row">
          <div class="budget-box primary">
            <div class="b-label">方案 A：電飯煲碌信用卡（WiNK PREMIUM 免稅價）</div>
            <div class="b-amount">${esc(b.riceCookerCardTotal)} <span style="font-size:0.85rem;font-weight:700;">日圓現金</span></div>
            <div style="font-size:0.79rem;color:#92400e;">已包晒龜十、Rockza、OK超市、神社香油、Pit Inn、紙箱及 Suica 應急現金；其餘酒店餐廳動漫店全部碌卡！</div>
          </div>
          <div class="budget-box">
            <div class="b-label">方案 B：電飯煲用現金買（Wink Digital Kakaku 現金最低價）</div>
            <div class="b-amount">${esc(b.riceCookerCashTotal)} <span style="font-size:0.85rem;font-weight:700;">日圓現金</span></div>
            <div style="font-size:0.79rem;color:var(--ink-soft);">多帶約 ¥105,000–115,000 現金去 Wink Digital 現場同免稅碌卡價比價，邊個平用邊個！</div>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="budget-table">
            <thead>
              <tr>
                <th>必備現金／注意項目</th>
                <th>預計金額</th>
                <th>付款規則提示</th>
              </tr>
            </thead>
            <tbody>
              ${b.cashBreakdown
                .map(
                  (row) => `
                <tr>
                  <td><strong>${esc(row.item)}</strong></td>
                  <td style="white-space:nowrap;font-weight:800;">${esc(row.amount)}</td>
                  <td>${esc(row.rule)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header">
          <div>
            <div class="section-title">${esc(tg.headline)}</div>
            <div class="section-sub">本網站每個行程卡都已經內置晒「Google 一鍵導航」＋「Yahoo!乗換即時班次」雙按鈕</div>
          </div>
        </div>
        <div class="transit-tips-grid">
          ${tg.tips
            .map(
              (tip) => `
            <div class="transit-tip-card">
              <h4>${esc(tip.title)}</h4>
              <p>${esc(tip.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  // Render Single Day Detailed HTML (reused for interactive view & offline PDF view)
  function buildDayDetailHTML(dayObj, isPrint) {
    const stopsHtml = dayObj.stops
      .map((s) => {
        const navUrl = buildNavUrl(s.mapQuery || s.jpName, s.address);
        const mapUrl = buildMapSearchUrl(s.mapQuery || s.jpName);
        const cleanTel = (s.phone || "").replace(/[^0-9+]/g, "");

        const foodsHtml =
          s.foods && s.foods.length
            ? `
          <div class="food-showcase">
            <div class="food-showcase-label">🥚🥛 推介注文食物／必買項目（可直接指日文畀店員睇）</div>
            <div class="food-cards-row">
              ${s.foods
                .map(
                  (f) => `
                <div class="food-order-card">
                  <img src="${esc(f.img)}" alt="${esc(f.name)}" />
                  <div class="food-order-info">
                    <h5>${esc(f.name)}</h5>
                    <div class="jp-order-box" data-jp-zoom="${esc(f.jpOrder)}" data-jp-title="${esc(f.name)}" data-jp-note="${esc(f.note)}">🗣️ ${esc(f.jpOrder)} <span style="font-size:0.7rem;color:#059669;">🔍撳此放大</span></div>
                    <p>${esc(f.note)}</p>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : "";

        const transitHtml = s.transitNext
          ? `
          <div class="transit-connector">
            <div class="tc-title">🚆 下一程交通：${esc(s.transitNext.summary)}</div>
            <div class="tc-detail">${esc(s.transitNext.detail)}</div>
            ${
              s.transitNext.backupPlan
                ? `<div class="tc-backup">${esc(s.transitNext.backupPlan)}</div>`
                : ""
            }
            <div class="tc-btns">
              <a class="btn-transit" href="${esc(
                buildTransitRouteUrl(s.transitNext.mapOrigin, s.transitNext.mapDest)
              )}" target="_blank" rel="noopener">🚇 Google 乘換路線</a>
              <a class="btn-transit" href="${esc(
                buildYahooTransitUrl(s.transitNext.fromJp, s.transitNext.toJp)
              )}" target="_blank" rel="noopener">🚆 Yahoo!乗換即時班次＆月台</a>
            </div>
          </div>
        `
          : "";

        return `
          <div class="stop-card">
            <div class="stop-layout">
              <div class="stop-photo">
                <img src="${esc(s.img)}" alt="${esc(s.name)}" />
                <span class="stop-type-badge">${esc(s.type)}</span>
              </div>
              <div class="stop-content">
                <div class="stop-time">⏰ ${esc(s.time)}</div>
                <div class="stop-title">${esc(s.name)}</div>
                <span class="pay-tag">${esc(s.payment)}</span>
                <div class="stop-meta-grid">
                  <div>📍 <strong>地址：</strong>${esc(s.address)}</div>
                  <div>🚇 <strong>最近出口／交通：</strong>${esc(s.exitInfo)}</div>
                  <div>📞 <strong>電話：</strong><a href="tel:${esc(cleanTel)}" style="color:var(--brand-dark);font-weight:700;">${esc(s.phone)}</a></div>
                </div>
                <div class="stop-desc">${esc(s.desc)}</div>
                <div class="action-btns">
                  <a class="btn-nav" href="${esc(navUrl)}" target="_blank" rel="noopener">📍 一鍵導航 (Google Map)</a>
                  <a class="btn-call" href="tel:${esc(cleanTel)}">📞 致電 ${esc(s.phone)}</a>
                  <a class="btn-call" href="${esc(mapUrl)}" target="_blank" rel="noopener">🗺️ 地圖標記</a>
                </div>
                ${foodsHtml}
              </div>
            </div>
          </div>
          ${transitHtml}
        `;
      })
      .join("");

    const backupsHtml =
      dayObj.backupRestaurants && dayObj.backupRestaurants.length
        ? `
        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">🍽️ Day ${dayObj.day} 同區後備 ＆ 其他推介蛋奶素餐廳／名店</div>
              <div class="section-sub">主選排長龍或想轉口味時，一撳即刻導航過去</div>
            </div>
          </div>
          <div class="backup-grid">
            ${dayObj.backupRestaurants
              .map((br) => {
                const brNav = buildNavUrl(br.mapQuery || br.name, br.address);
                const brTel = (br.phone || "").replace(/[^0-9+]/g, "");
                return `
                  <div class="backup-card">
                    <div class="backup-top">
                      <img src="${esc(br.img)}" alt="${esc(br.name)}" />
                      <div>
                        <div class="backup-slot">${esc(br.slot)}</div>
                        <div class="backup-name">${esc(br.name)}</div>
                        <span class="pay-tag" style="font-size:0.74rem;padding:2px 8px;">${esc(br.payment)}</span>
                      </div>
                    </div>
                    <div class="backup-body">
                      <div class="jp-order-box" data-jp-zoom="${esc(br.orderJp)}" data-jp-title="${esc(br.name)}" data-jp-note="${esc(br.note)}">🗣️ 推介注文：${esc(br.orderJp)} <span style="font-size:0.7rem;color:#059669;">🔍放大</span></div>
                      <div>📍 ${esc(br.address)}</div>
                      <div>📞 電話：<a href="tel:${esc(brTel)}" style="color:var(--brand-dark);font-weight:700;">${esc(br.phone)}</a></div>
                      <div>💡 ${esc(br.note)}</div>
                      <div class="action-btns" style="margin-top:auto;padding-top:6px;">
                        <a class="btn-nav" style="padding:7px 12px;font-size:0.8rem;" href="${esc(brNav)}" target="_blank" rel="noopener">📍 一鍵導航</a>
                        <a class="btn-call" style="padding:6px 10px;font-size:0.78rem;" href="tel:${esc(brTel)}">📞 電話</a>
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
        : "";

    const prevBtn =
      !isPrint && dayObj.day > 1
        ? `<button class="btn-back" data-switch="day-${dayObj.day - 1}">← Day ${dayObj.day - 1}</button>`
        : "";
    const nextBtn =
      !isPrint && dayObj.day < 5
        ? `<button class="btn-back" data-switch="day-${dayObj.day + 1}">Day ${dayObj.day + 1} →</button>`
        : "";

    return `
      <div class="${isPrint ? "print-day-break" : ""}">
        <div class="day-detail-header">
          <div class="day-detail-top">
            <span class="pill pill-date">DAY ${dayObj.day} ｜ ${esc(dayObj.date)}</span>
            ${
              !isPrint
                ? `<div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="btn-back" data-switch="home">🏠 返回主頁</button>
                    ${prevBtn}
                    ${nextBtn}
                   </div>`
                : ""
            }
          </div>
          <h2>${esc(dayObj.title)}</h2>
          <div style="font-size:0.86rem;color:#bae6fd;">🏨 住宿／備註：${esc(dayObj.hotel)}</div>
          <div class="day-cash-banner">${esc(dayObj.dailyCashTip)}</div>
          <div class="day-alert-box">${esc(dayObj.alert)}</div>
        </div>
        ${stopsHtml}
        ${backupsHtml}
      </div>
    `;
  }

  // Main View Renderer
  function renderMain() {
    const appEl = document.getElementById("interactive-app");

    if (activeTab === "home") {
      const dayCardsHtml = DATA.days
        .map(
          (d) => `
          <div class="day-summary-card" data-open-day="day-${d.day}">
            <div class="day-card-thumb">
              <img src="${esc(d.heroImg)}" alt="Day ${d.day}" />
              <div class="day-card-overlay">
                <span class="day-tag">DAY ${d.day}・${esc(d.shortDate)}</span>
                <span class="day-hotel-tag">🏨 ${esc(d.hotel)}</span>
                <h3>${esc(d.title)}</h3>
              </div>
            </div>
            <div class="day-card-body">
              <ul class="day-hl-list">
                ${d.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
              </ul>
              <div>
                <div class="day-cash-mini" style="margin-bottom:10px;">${esc(d.dailyCashTip)}</div>
                <button type="button" class="btn-open-day">查看當日詳細行程・餐廳・一鍵導航 ➔</button>
              </div>
            </div>
          </div>
        `
        )
        .join("");

      appEl.innerHTML = `
        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">🌤️ 每日天氣自動更新（東京 ＆ 橫濱）</div>
              <div class="section-sub">點擊任何一日可直接跳去該日詳細時間表</div>
            </div>
          </div>
          <div class="weather-status-bar" id="weather-status">正在連線 Open-Meteo 更新東京及橫濱即時天氣...</div>
          <div class="weather-grid" id="weather-grid"></div>
        </div>

        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">🗓️ 5日4夜 每日行程重點（按入去睇詳細時間表＆後備餐廳）</div>
              <div class="section-sub">每個景點及餐廳均附電話、現金/碌卡提示、推介注文食物相片及 Google Map 一鍵導航</div>
            </div>
          </div>
          <div class="days-overview-grid">${dayCardsHtml}</div>
        </div>

        ${buildChecklistHTML()}
        ${buildBudgetAndTransitHTML()}
      `;

      updateWeatherUI();
      appEl.querySelectorAll("[data-open-day]").forEach((card) => {
        card.addEventListener("click", () => switchTab(card.getAttribute("data-open-day")));
      });
      bindChecklistEvents(appEl);
      return;
    }

    if (activeTab.startsWith("day-")) {
      const dayNum = parseInt(activeTab.replace("day-", ""), 10);
      const dayObj = DATA.days.find((d) => d.day === dayNum);
      if (dayObj) {
        appEl.innerHTML = buildDayDetailHTML(dayObj, false);
        appEl.querySelectorAll("[data-switch]").forEach((btn) => {
          btn.addEventListener("click", () => switchTab(btn.getAttribute("data-switch")));
        });
        appEl.querySelectorAll("[data-jp-zoom]").forEach((box) => {
          box.addEventListener("click", () => {
            const jp = box.getAttribute("data-jp-zoom");
            const title = box.getAttribute("data-jp-title");
            const note = box.getAttribute("data-jp-note");
            openIdxModal(
              `🍽️ ${title}`,
              `
                <div style="font-size:0.85rem;color:#475569;font-weight:700;">請指以下日文畀店員落單：</div>
                <div class="idx-zoom-jp">${esc(jp)}</div>
                <div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:10px;border-radius:10px;font-size:0.86rem;font-weight:800;color:#065f46;margin-bottom:8px;">
                  🙇 これをお願いします。（肉・魚・かつお出汁抜きでお願いします）
                </div>
                ${note ? `<div style="font-size:0.8rem;color:#475569;">💡 ${esc(note)}</div>` : ""}
              `
            );
          });
        });
      }
      return;
    }

    if (activeTab === "checklist") {
      appEl.innerHTML = buildChecklistHTML();
      bindChecklistEvents(appEl);
      return;
    }

    if (activeTab === "budget") {
      appEl.innerHTML = buildBudgetAndTransitHTML();
    }
  }

  // Populate Full Offline Print / PDF Container (all 5 days expanded!)
  function renderPrintHandbook() {
    const printEl = document.getElementById("print-handbook");
    if (!printEl) return;

    const clGroups = {};
    checklistItems.forEach((it) => {
      if (!clGroups[it.cat]) clGroups[it.cat] = [];
      clGroups[it.cat].push(it);
    });

    const printChecklistHtml = `
      <div class="section-card">
        <div class="section-title" style="margin-bottom:10px;">✅ 出發前準備・訂枱・留貨 Checklist（離線核對版）</div>
        ${Object.keys(clGroups)
          .map(
            (cat) => `
          <div class="cl-group">
            <div class="cl-group-title">${esc(cat)}</div>
            ${clGroups[cat]
              .map(
                (it) => `
              <div style="padding:4px 0;font-size:0.84rem;">
                ${it.checked ? "☑️" : "⬜"} ${esc(it.text)}
              </div>
            `
              )
              .join("")}
          </div>
        `
          )
          .join("")}
      </div>
    `;

    const allDaysHtml = DATA.days.map((d) => buildDayDetailHTML(d, true)).join("");

    printEl.innerHTML = `
      ${buildBudgetAndTransitHTML()}
      ${printChecklistHtml}
      ${allDaysHtml}
    `;
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    renderNav();
    renderMain();
    renderPrintHandbook();
    fetchLiveWeather();

    const printBtn = document.getElementById("btn-trigger-print");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        renderPrintHandbook();
        window.print();
      });
    }

    document.querySelectorAll("[data-idx-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-idx-tab");
        if (target === "day-1" && activeTab.startsWith("day-")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          switchTab(target);
        }
      });
    });

    const vegBtnTop = document.getElementById("btn-open-veg-card");
    const vegBtnBot = document.getElementById("idx-mnav-veg");
    if (vegBtnTop) vegBtnTop.addEventListener("click", openIdxVegMasterCard);
    if (vegBtnBot) vegBtnBot.addEventListener("click", openIdxVegMasterCard);

    const modalClose = document.getElementById("idx-modal-close");
    const modalWrap = document.getElementById("idx-zoom-modal");
    if (modalClose) modalClose.addEventListener("click", () => modalWrap.classList.add("hidden"));
    if (modalWrap) {
      modalWrap.addEventListener("click", (e) => {
        if (e.target === modalWrap) modalWrap.classList.add("hidden");
      });
    }

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
