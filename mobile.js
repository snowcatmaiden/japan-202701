(function () {
  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = "jp20270108_checklist_v1";

  let currentTab = "home"; // 'home' | 'days' | 'jpcard' | 'checklist' | 'budget'
  let currentDay = detectInitialDay(); // 1..5
  let hideCompleted = false;
  let weatherCache = null;

  function detectInitialDay() {
    try {
      const nowJst = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
      const yyyy = nowJst.getFullYear();
      const mm = String(nowJst.getMonth() + 1).padStart(2, "0");
      const dd = String(nowJst.getDate()).padStart(2, "0");
      const dateStr = `${yyyy}-${mm}-${dd}`;
      const match = DATA.weatherTargets.find((w) => w.date === dateStr);
      if (match) return match.day;
    } catch (e) {}
    return 1;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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
    return { icon: "🌤️", text: "良好" };
  }

  function buildNavUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query || "")}`;
  }

  function buildTransitRouteUrl(origin, dest) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=transit`;
  }

  function buildYahooTransitUrl(fromJp, toJp) {
    return `https://transit.yahoo.co.jp/search/result?from=${encodeURIComponent(fromJp)}&to=${encodeURIComponent(toJp)}`;
  }

  // Checklist Storage (Shared with Desktop index.html!)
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
    updateChecklistBadge();
  }

  let checklistItems = loadChecklist();

  function updateChecklistBadge() {
    const badge = document.getElementById("m-cl-badge");
    if (!badge) return;
    const remain = checklistItems.filter((i) => !i.checked).length;
    badge.textContent = remain > 0 ? String(remain) : "";
  }

  // Toast Helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("m-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, 1800);
  }

  function copyText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(
        () => showToast(`📋 已複製${label || "地址"}`),
        () => fallbackCopy(txt, label)
      );
    } else {
      fallbackCopy(txt, label);
    }
  }

  function fallbackCopy(txt, label) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`📋 已複製${label || "地址"}`);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  // Full-Screen Japanese Zoom Modal
  function openZoomModal(opts) {
    const modal = document.getElementById("m-zoom-modal");
    const tagEl = document.getElementById("m-modal-tag");
    const bodyEl = document.getElementById("m-modal-body");
    if (!modal || !bodyEl) return;

    tagEl.textContent = opts.tag || "🗣️ 請指畀店員睇（指差しカード）";
    bodyEl.innerHTML = opts.html;
    modal.classList.remove("hidden");
  }

  function closeZoomModal() {
    const modal = document.getElementById("m-zoom-modal");
    if (modal) modal.classList.add("hidden");
  }

  function openVegMasterModal() {
    openZoomModal({
      tag: "🥚🥛 蛋奶素日文溝通卡（店員出示用）",
      html: `
        <div style="font-size:0.84rem;font-weight:800;color:#475569;margin-bottom:4px;">請直接將以下畫面出示畀餐廳店員睇：</div>
        <div class="m-zoom-jp-big" style="font-size:1.25rem;">
          すみません、私は<span style="color:#059669;">ベジタリアン（卵・乳製品OK）</span>です。
        </div>
        <div class="m-jp-ok" style="margin-bottom:8px;font-size:0.95rem;">
          ⭕ <strong>食べられるもの（OK）：</strong><br/>
          野菜・卵（たまご）・乳製品（チーズ・牛乳・バター）・きのこ・大豆製品
        </div>
        <div class="m-jp-ng" style="font-size:0.95rem;margin-bottom:10px;">
          ❌ <strong>食べられないもの（NG）：</strong><br/>
          肉類・ハム・ベーコン・魚介類・<strong>かつお出汁（魚介だし）</strong>・コンソメ・ラード・ゼラチン
        </div>
        <div style="font-size:0.78rem;color:#64748b;">
          💡 中文對照：不好意思，我是蛋奶素食者。蔬菜、蛋、芝士、牛奶、牛油都可以食；但肉類、海鮮、<strong>鰹魚高湯（魚介出汁）</strong>、牛肉清湯、豬油、魚膠粉都唔食得。
        </div>
      `
    });
  }

  function openDishZoomModal(dish) {
    openZoomModal({
      tag: dish.venue ? `🍽️ ${dish.venue}` : "🗣️ 點餐指差し大字卡",
      html: `
        ${dish.img ? `<img class="m-zoom-img" src="${esc(dish.img)}" alt="${esc(dish.title)}" />` : ""}
        <div style="font-size:0.92rem;font-weight:900;color:#064e3b;">${esc(dish.title)}</div>
        <div class="m-zoom-jp-big">
          ${esc(dish.jp)}
        </div>
        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:11px;padding:10px;font-size:0.86rem;font-weight:800;color:#065f46;margin-bottom:8px;">
          🙇 これをお願いします。<br/>
          <span style="font-size:0.78rem;font-weight:700;color:#166534;">（肉・魚・かつお出汁が入っていないか確認させてください）</span>
        </div>
        ${dish.note ? `<div style="font-size:0.8rem;color:#475569;">💡 提示：${esc(dish.note)}</div>` : ""}
      `
    });
  }

  // Live Weather
  async function fetchWeather() {
    try {
      const url =
        "https://api.open-meteo.com/v1/forecast?latitude=35.6895,35.4658&longitude=139.6917,139.6223&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=16";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather error");
      const json = await res.json();
      const tk = Array.isArray(json) ? json[0] : json;
      const yk = Array.isArray(json) && json[1] ? json[1] : tk;
      weatherCache = { tokyo: tk, yokohama: yk, ok: true };
    } catch (e) {
      weatherCache = { ok: false };
    }
    updateTopWeatherPill();
    if (currentTab === "home") renderContent();
  }

  function updateTopWeatherPill() {
    const pill = document.getElementById("m-live-pill");
    if (!pill) return;
    if (weatherCache && weatherCache.ok && weatherCache.tokyo && weatherCache.tokyo.current) {
      const t = Math.round(weatherCache.tokyo.current.temperature_2m);
      const y = Math.round(weatherCache.yokohama.current.temperature_2m);
      const icon = parseWmo(weatherCache.tokyo.current.weather_code).icon;
      pill.textContent = `${icon} 東${t}° 橫${y}°`;
    } else {
      pill.textContent = "🌤️ 1月 2°–10°C";
    }
  }

  // Day Strip Rendering
  function renderDayStrip() {
    const strip = document.getElementById("m-day-strip");
    if (!strip) return;
    if (currentTab !== "days") {
      strip.classList.add("hidden");
      return;
    }
    strip.classList.remove("hidden");
    const shortLabels = ["1/8 五", "1/9 六", "1/10 日", "1/11 紅日", "1/12 二"];
    strip.innerHTML = [1, 2, 3, 4, 5]
      .map(
        (d) => `
        <button type="button" class="m-day-pill ${currentDay === d ? "active" : ""} ${d === 4 ? "holiday" : ""}" data-mday="${d}">
          <span class="dp-num">Day ${d}</span>
          <span class="dp-date">${shortLabels[d - 1]}</span>
        </button>
      `
      )
      .join("");

    strip.querySelectorAll("[data-mday]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentDay = parseInt(btn.getAttribute("data-mday"), 10);
        pushCurrentHash();
        renderDayStrip();
        renderContent();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // Switch Main Bottom Tab (with URL hash support for mobile Back gesture)
  function applyHashRoute() {
    const h = (location.hash || "").replace(/^#/, "");
    if (!h) return;
    if (h === "home" || h === "jpcard" || h === "checklist" || h === "budget") {
      currentTab = h;
    } else if (/^day-[1-5]$/.test(h)) {
      currentTab = "days";
      currentDay = parseInt(h.replace("day-", ""), 10);
    }
    syncBottomNavUI();
    renderDayStrip();
    renderContent();
  }

  function syncBottomNavUI() {
    document.querySelectorAll(".m-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mtab") === currentTab);
    });
  }

  function pushCurrentHash() {
    const targetHash = currentTab === "days" ? `#day-${currentDay}` : `#${currentTab}`;
    if (location.hash !== targetHash) {
      try {
        history.pushState(null, "", targetHash);
      } catch (e) {
        location.hash = targetHash;
      }
    }
  }

  function switchTab(tabName, dayNum) {
    currentTab = tabName;
    if (dayNum) currentDay = dayNum;
    pushCurrentHash();
    syncBottomNavUI();
    renderDayStrip();
    renderContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Build Home Dashboard
  function buildHomeHTML() {
    const weatherCards = DATA.weatherTargets
      .map((wt) => {
        let isLive = false;
        let icon = "☀️";
        let minT = wt.avgMin;
        let maxT = wt.avgMax;
        let sub = wt.area;

        if (weatherCache && weatherCache.ok) {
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
              sub = `降雨 ${rain ?? 0}%・${wt.area}`;
            }
          }
        }

        return `
          <div class="m-w-card" data-jump-day="${wt.day}">
            <div class="m-w-top">
              <span class="m-w-day">D${wt.day}・${esc(wt.label.split(" ")[0])}</span>
              <span class="m-w-dot ${isLive ? "live" : "avg"}">${isLive ? "實時" : "平均"}</span>
            </div>
            <div class="m-w-row">
              <span class="m-w-icon">${icon}</span>
              <span class="m-w-temp"><span class="lo">${minT}°</span>/<span class="hi">${maxT}°</span></span>
            </div>
            <div class="m-w-city">${esc(sub)}</div>
          </div>
        `;
      })
      .join("");

    const dayCards = DATA.days
      .map(
        (d) => `
        <div class="m-day-card" data-jump-day="${d.day}">
          <div class="m-day-card-top">
            <img class="m-day-thumb" src="${esc(d.heroImg)}" alt="Day ${d.day}" />
            <div class="m-day-info">
              <div class="m-day-badge-row">
                <span class="m-day-num">DAY ${d.day} ｜ ${esc(d.shortDate)}</span>
                <span class="m-day-arrow">睇行程 ➔</span>
              </div>
              <div class="m-day-title">${esc(d.title)}</div>
              <div class="m-day-hotel">🏨 ${esc(d.hotel)}</div>
            </div>
          </div>
          <div class="m-day-hl">
            ${d.highlights.map((h) => `<div>${esc(h)}</div>`).join("")}
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div class="m-home-hero">
        <div class="m-home-badges">
          <span class="m-pill m-pill-date">🗓️ 2027/1/8 – 1/12</span>
          <span class="m-pill m-pill-veg">🥚🥛 蛋奶素隨身版</span>
        </div>
        <h1>${esc(DATA.meta.title)}</h1>
        <p>${esc(DATA.meta.subtitle)}</p>
        <div class="m-home-quick-row">
          <a class="m-quick-action" href="20270108_日本東京橫濱行程手冊_離線版.pdf" target="_blank">📄 離線 PDF 全冊</a>
          <button type="button" class="m-quick-action" id="m-hero-jpcard">🗣️ 點餐/買箱日文卡</button>
        </div>
      </div>

      <div class="m-holiday-alert">${esc(DATA.meta.holidayAlert)}</div>

      <div class="m-sec-head">
        <span class="m-sec-title">🌤️ 5日天氣預報（左右滑動・撳入行程）</span>
        <span class="m-sec-sub">${weatherCache && weatherCache.ok ? "🟢 已連線更新" : "離線氣候基準"}</span>
      </div>
      <div class="m-weather-strip">${weatherCards}</div>

      <div class="m-sec-head">
        <span class="m-sec-title">🗓️ 每日行程重點（附 Google Map 地點）</span>
        <span class="m-sec-sub">共 5 日</span>
      </div>
      <div class="m-day-list">${dayCards}</div>

      <div style="text-align:center;margin-top:16px;">
        <a href="index.html" style="font-size:0.78rem;color:var(--brand-dark);font-weight:800;text-decoration:none;">
          🖥️ 切換至完整桌面／平板寬屏版網頁 ➔
        </a>
      </div>
    `;
  }

  // Build Day Detail HTML
  function buildDayHTML(dayNum) {
    const dayObj = DATA.days.find((d) => d.day === dayNum) || DATA.days[0];
    const hasBackups = dayObj.backupRestaurants && dayObj.backupRestaurants.length > 0;

    const stopsHtml = dayObj.stops
      .map((s, sIdx) => {
        const navUrl = buildNavUrl(s.mapQuery || s.jpName, s.address);
        const cleanTel = (s.phone || "").replace(/[^0-9+]/g, "");
        const copyPayload = `${s.jpName || s.name} ${s.address}`;

        const foodsHtml =
          s.foods && s.foods.length
            ? `
            <div class="m-food-section">
              <div class="m-food-header">
                <span>🥚🥛 推介注文（撳卡片放大日文畀店員睇）</span>
              </div>
              ${s.foods
                .map(
                  (f, fIdx) => `
                  <div class="m-food-card" data-zoom-stop="${sIdx}" data-zoom-food="${fIdx}">
                    <img src="${esc(f.img)}" alt="${esc(f.name)}" />
                    <div class="m-food-info">
                      <h4>${esc(f.name)}</h4>
                      <div class="m-jp-pill">
                        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">🗣️ ${esc(f.jpOrder)}</span>
                        <span class="m-zoom-hint">🔍 放大</span>
                      </div>
                      <p>${esc(f.note)}</p>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          `
            : "";

        const transitHtml = s.transitNext
          ? `
            <div class="m-transit-box">
              <div class="m-tc-title">🚆 下一程：${esc(s.transitNext.summary)}</div>
              <div class="m-tc-detail">${esc(s.transitNext.detail)}</div>
              ${
                s.transitNext.backupPlan
                  ? `
                  <details class="m-tc-backup-details">
                    <summary>🔄 查看延誤／趕唔切後備交通方案</summary>
                    <p>${esc(s.transitNext.backupPlan)}</p>
                  </details>
                `
                  : ""
              }
              <div class="m-tc-btns">
                <a class="m-btn-subtransit" href="${esc(
                  buildYahooTransitUrl(s.transitNext.fromJp, s.transitNext.toJp)
                )}" target="_blank" rel="noopener">🚆 Yahoo!即時班次</a>
                <a class="m-btn-subtransit" href="${esc(
                  buildTransitRouteUrl(s.transitNext.mapOrigin, s.transitNext.mapDest)
                )}" target="_blank" rel="noopener">🚇 Google 路線</a>
              </div>
            </div>
          `
          : "";

        return `
          <article class="m-stop-card">
            <div class="m-stop-hero">
              <img src="${esc(s.img)}" alt="${esc(s.name)}" />
              <div class="m-stop-hero-overlay">
                <div class="m-stop-badges">
                  <span class="m-time-badge">⏰ ${esc(s.time)}</span>
                  <span class="m-type-badge">${esc(s.type)}</span>
                </div>
                <div class="m-stop-title">${esc(s.name)}</div>
              </div>
            </div>
            <div class="m-stop-body">
              <div class="m-pay-banner">${esc(s.payment)}</div>
              <div class="m-meta-box">
                <div class="m-meta-row">
                  <span>🚇</span>
                  <div><strong>出口/交通：</strong>${esc(s.exitInfo)}</div>
                </div>
                <div class="m-meta-row">
                  <span>📍</span>
                  <div style="flex:1;"><strong>地址：</strong>${esc(s.address)}</div>
                  <button type="button" class="m-copy-btn" data-copy="${esc(copyPayload)}">複製</button>
                </div>
                <div class="m-meta-row">
                  <span>📞</span>
                  <div><strong>電話：</strong><a href="tel:${esc(cleanTel)}" style="color:var(--brand-dark);font-weight:800;">${esc(s.phone)}</a></div>
                </div>
              </div>
              <div class="m-stop-desc">${esc(s.desc)}</div>
              <div class="m-action-grid">
                <a class="m-btn-nav" href="${esc(navUrl)}" target="_blank" rel="noopener">📍 Google Map 地點</a>
                <a class="m-btn-tel" href="tel:${esc(cleanTel)}">📞 致電店家</a>
              </div>
              ${foodsHtml}
            </div>
          </article>
          ${transitHtml}
        `;
      })
      .join("");

    const backupsHtml = hasBackups
      ? `
        <div id="m-backups-anchor" class="m-sec-head" style="margin-top:18px;">
          <span class="m-sec-title">🍽️ Day ${dayObj.day} 同區後備素食／名店</span>
          <span class="m-sec-sub">排長龍即轉場</span>
        </div>
        ${dayObj.backupRestaurants
          .map((br, bIdx) => {
            const brNav = buildNavUrl(br.mapQuery || br.name, br.address);
            const brTel = (br.phone || "").replace(/[^0-9+]/g, "");
            return `
              <div class="m-backup-card">
                <div class="m-backup-head">
                  <img src="${esc(br.img)}" alt="${esc(br.name)}" />
                  <div style="flex:1;min-width:0;">
                    <div class="m-backup-slot">${esc(br.slot)}</div>
                    <div class="m-backup-name">${esc(br.name)}</div>
                    <div style="font-size:0.72rem;color:var(--cash-dark);font-weight:800;">${esc(br.payment)}</div>
                  </div>
                </div>
                <div class="m-jp-pill" data-zoom-backup="${bIdx}" style="cursor:pointer;padding:6px 9px;margin-bottom:7px;">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">🗣️ ${esc(br.orderJp)}</span>
                  <span class="m-zoom-hint">🔍 放大點餐</span>
                </div>
                <div style="font-size:0.76rem;color:var(--ink-soft);margin-bottom:8px;">
                  📍 ${esc(br.address)}<br/>
                  💡 ${esc(br.note)}
                </div>
                <div class="m-action-grid">
                  <a class="m-btn-nav" style="min-height:42px;font-size:0.82rem;" href="${esc(brNav)}" target="_blank" rel="noopener">📍 Google Map 地點</a>
                  <a class="m-btn-tel" style="min-height:42px;font-size:0.8rem;" href="tel:${esc(brTel)}">📞 ${esc(br.phone)}</a>
                </div>
              </div>
            `;
          })
          .join("")}
      `
      : "";

    return `
      <div class="m-day-banner">
        <div class="m-day-banner-top">
          <span class="m-pill m-pill-date">DAY ${dayObj.day}・${esc(dayObj.date)}</span>
          ${hasBackups ? `<button type="button" class="m-jump-backups" id="m-btn-scroll-backups">🍽️ 後備素食 ↓</button>` : ""}
        </div>
        <h2>${esc(dayObj.title)}</h2>
        <div class="m-day-banner-hotel">🏨 住宿／備註：${esc(dayObj.hotel)}</div>
        <div class="m-day-cash-box">${esc(dayObj.dailyCashTip)}</div>
        <div class="m-day-alert-box">${esc(dayObj.alert)}</div>
      </div>

      ${stopsHtml}
      ${backupsHtml}

      <div class="m-day-footer-nav">
        <button type="button" class="m-btn-daystep" ${dayObj.day <= 1 ? "disabled style='opacity:0.4'" : `data-step-day="${dayObj.day - 1}"`}>
          ← 上一日 (Day ${Math.max(1, dayObj.day - 1)})
        </button>
        <button type="button" class="m-btn-daystep" ${dayObj.day >= 5 ? "disabled style='opacity:0.4'" : `data-step-day="${dayObj.day + 1}"`}>
          下一日 (Day ${Math.min(5, dayObj.day + 1)}) →
        </button>
      </div>
    `;
  }

  // Build Dedicated Point-and-Speak Cards Tab (指差し卡)
  function buildJpCardHTML() {
    const specialCards = [
      {
        tag: "Day 2 / Day 3｜東急 × Hololive 買 ReGLOSS & FLOW GLOW 參加券",
        jp: "デジタルボイスラリー参加券の「ReGLOSS」と「FLOW GLOW」を1枚ずつください。",
        sub: "請畀「ReGLOSS」同「FLOW GLOW」嘅語音集印參加券各 1 張（¥1,650 × 2；換 B3 海報時記得帶返兩張實體券正本！）。"
      },
      {
        tag: "Day 1 / Day 5｜カラオケの鉄人 唔唱K淨買 ReGLOSS 周邊",
        jp: "カラオケ利用なしで、ReGLOSSコラボのグッズ購入のみお願いします。",
        sub: "我唔唱 K，只想買 ReGLOSS 聯乘周邊，唔該晒！（如想外賣特飲可加：コラボドリンクのテイクアウトもお願いします）"
      },
      {
        tag: "Day 1 / Day 2｜Bic Camera 買演唱會望遠鏡＋7% Coupon",
        jp: "ライブ用の双眼鏡（8倍〜10倍、または防振双眼鏡）を試したいです。免税と7%割引クーポンは使えますか？",
        sub: "我想試演唱會用嘅望遠鏡（8至10倍，或防手震款式）。請問可以用免稅同 7% 遊客優惠券嗎？"
      },
      {
        tag: "Day 4｜Wink Digital 秋葉原買電飯煲",
        jp: "象印の炊飯器「NX-AB10」を購入したいです。免税（クレジットカード）価格と、現金価格を教えてください。",
        sub: "我想買象印電飯煲 NX-AB10，請問免稅碌卡價同現金價分別係幾多？（若有預約可加句：予約しています）"
      },
      {
        tag: "Day 4｜黑貓宅急便買 140 大紙箱＋封箱膠紙",
        jp: "「クロネコボックス 14（140サイズ）」を1枚と、梱包用のガムテープを1つください。",
        sub: "請畀一個黑貓 14 號大紙箱（140 size，¥330）同一卷封箱膠紙。"
      },
      {
        tag: "Day 1｜成田入境／酒店寄放行李",
        jp: "チェックイン前ですが、荷物を預かっていただけますか？",
        sub: "請問 Check-in 前可以幫我寄存行李嗎？（同樣適用於退房後：チェックアウト後ですが…）"
      },
      {
        tag: "Day 4｜浅草ロック座 窗口買當日飛",
        jp: "当日券を1枚お願いします。（現金6,000円）",
        sub: "請畀一張當日門票（現金 ¥6,000，自由席）。"
      }
    ];

    const hotels = [
      {
        day: "Day 1 (1/8)",
        name: "DEL style 池袋東口 by Daiwa Roynet Hotel",
        addr: "東京都豊島区南池袋1-20-8",
        tel: "03-6811-2880"
      },
      {
        day: "Day 2–3 (1/9–1/10)",
        name: "ヒルトン横浜 (Hilton Yokohama)",
        addr: "神奈川県横浜市西区みなとみらい6-2-13",
        tel: "045-641-8000"
      },
      {
        day: "Day 4 (1/11)",
        name: "スーパーホテルPremier秋葉原",
        addr: "東京都千代田区神田須田町2-25-8",
        tel: "03-6671-9000"
      }
    ];

    // Collect all dishes from all days
    const allDishes = [];
    DATA.days.forEach((d) => {
      d.stops.forEach((s) => {
        if (s.foods) {
          s.foods.forEach((f) => {
            allDishes.push({
              day: d.day,
              venue: s.name,
              title: f.name,
              jp: f.jpOrder,
              note: f.note,
              img: f.img
            });
          });
        }
      });
    });

    return `
      <div class="m-jp-master-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2>🥚🥛 蛋奶素通用日文溝通卡</h2>
          <button type="button" class="m-veg-quick-btn" id="m-jp-tab-fullscreen" style="background:#fff;color:#064e3b;">🔍 全屏放大</button>
        </div>
        <div style="font-size:0.78rem;color:#a7f3d0;">入餐廳／買小食唔肯定有冇魚高湯或肉汁時，直接遞手機畀店員睇：</div>
        <div class="m-jp-box-white">
          <div class="m-jp-big">私はベジタリアンです。<br/>（卵・乳製品は食べられます）</div>
          <div class="m-jp-ok">⭕ <strong>OK：</strong>卵・チーズ・牛乳・バター・野菜</div>
          <div class="m-jp-ng">❌ <strong>NG：</strong>肉・魚介・<strong>かつお出汁（魚だし）</strong>・コンソメ・ラード・ゼラチン</div>
        </div>
      </div>

      <div class="m-sec-head">
        <span class="m-sec-title">🛒 買飯煲・買 140 紙箱・買飛實用日文卡</span>
        <span class="m-sec-sub">撳一下全屏放大</span>
      </div>
      ${specialCards
        .map(
          (sc, idx) => `
          <div class="m-phrase-card" data-special-idx="${idx}">
            <span class="m-phrase-tag">${esc(sc.tag)}</span>
            <div class="m-phrase-jp">🗣️ ${esc(sc.jp)}</div>
            <div class="m-phrase-sub">${esc(sc.sub)}</div>
          </div>
        `
        )
        .join("")}

      <div class="m-sec-head">
        <span class="m-sec-title">🏨 3 間入住酒店地址卡（問路／的士司機用）</span>
      </div>
      ${hotels
        .map(
          (h) => `
          <div class="m-card-box" style="padding:12px;margin-bottom:9px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span class="m-phrase-tag" style="margin:0;">${esc(h.day)}</span>
              <button type="button" class="m-copy-btn" data-copy="${esc(h.name + " " + h.addr)}">📋 複製地址</button>
            </div>
            <div style="font-size:0.94rem;font-weight:900;margin-bottom:3px;">${esc(h.name)}</div>
            <div style="font-size:0.82rem;color:var(--ink-soft);margin-bottom:8px;">📍 ${esc(h.addr)} ｜ 📞 ${esc(h.tel)}</div>
            <div class="m-action-grid">
              <a class="m-btn-nav" style="min-height:40px;font-size:0.8rem;" href="${esc(buildNavUrl(h.name))}" target="_blank" rel="noopener">📍 Google Map 地點</a>
              <a class="m-btn-tel" style="min-height:40px;font-size:0.8rem;" href="tel:${esc(h.tel.replace(/[^0-9+]/g, ""))}">📞 致電酒店</a>
            </div>
          </div>
        `
        )
        .join("")}

      <div class="m-sec-head">
        <span class="m-sec-title">🍽️ 全程推介素食注文速查（撳入全屏指差し）</span>
      </div>
      ${allDishes
        .map(
          (d, idx) => `
          <div class="m-food-card" data-alldish-idx="${idx}" style="background:#fff;border-color:var(--border);">
            <img src="${esc(d.img)}" alt="${esc(d.title)}" />
            <div class="m-food-info">
              <div style="font-size:0.68rem;font-weight:800;color:var(--brand-dark);">Day ${d.day}｜${esc(d.venue)}</div>
              <h4>${esc(d.title)}</h4>
              <div class="m-jp-pill">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.jp)}</span>
                <span class="m-zoom-hint">🔍 放大</span>
              </div>
            </div>
          </div>
        `
        )
        .join("")}
    `;
  }

  // Build Checklist Tab
  function buildChecklistHTML() {
    const total = checklistItems.length;
    const done = checklistItems.filter((i) => i.checked).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const groups = {};
    checklistItems.forEach((it) => {
      if (hideCompleted && it.checked) return;
      if (!groups[it.cat]) groups[it.cat] = [];
      groups[it.cat].push(it);
    });

    const listHtml = Object.keys(groups)
      .map(
        (cat) => `
        <div class="m-cl-cat">${esc(cat)}</div>
        ${groups[cat]
          .map(
            (it) => `
            <label class="m-cl-row ${it.checked ? "done" : ""}">
              <input type="checkbox" ${it.checked ? "checked" : ""} data-mcheck="${esc(it.id)}" />
              <span>${esc(it.text)}</span>
              ${it.custom ? `<button type="button" class="m-cl-del" data-mdel="${esc(it.id)}">✕</button>` : ""}
            </label>
          `
          )
          .join("")}
      `
      )
      .join("");

    return `
      <div class="m-card-box">
        <div style="display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:0.92rem;">
          <span>✅ 出發前準備 & 留貨清單</span>
          <span style="color:var(--veg-dark);">${done}/${total} (${pct}%)</span>
        </div>
        <div class="m-cl-bar-bg">
          <div class="m-cl-bar-fill" style="width:${pct}%"></div>
        </div>
        <form class="m-cl-add" id="m-cl-form">
          <input type="text" id="m-cl-input" placeholder="＋ 新增隨身備忘項目..." />
          <button type="submit">新增</button>
        </form>
        <div class="m-cl-filters">
          <button type="button" class="m-chip-btn ${!hideCompleted ? "active" : ""}" id="m-cl-show-all">全部 (${total})</button>
          <button type="button" class="m-chip-btn ${hideCompleted ? "active" : ""}" id="m-cl-show-open">未完成 (${total - done})</button>
          <button type="button" class="m-chip-btn" id="m-cl-reset">重設</button>
        </div>
        <div>
          ${listHtml || `<div style="padding:18px 0;text-align:center;color:var(--veg-dark);font-weight:900;">🎉 全部準備項目已剔晒！安心出發！</div>`}
        </div>
      </div>
    `;
  }

  // Build Budget & Transit Tab
  function buildBudgetHTML() {
    const b = DATA.budgetSummary;
    const tg = DATA.transitGuide;
    return `
      <div class="m-card-box">
        <div style="font-size:0.98rem;font-weight:900;margin-bottom:4px;">💴 要帶幾多日圓現金？</div>
        <div style="font-size:0.77rem;color:var(--ink-soft);margin-bottom:10px;">${esc(b.note)}</div>

        <div class="m-budget-opt highlight">
          <div style="font-size:0.76rem;font-weight:800;color:var(--cash-dark);">方案 A：電飯煲去 WiNK PREMIUM 免稅碌卡</div>
          <div class="m-budget-amt">${esc(b.riceCookerCardTotal)} <span style="font-size:0.8rem;">現金</span></div>
          <div style="font-size:0.75rem;color:var(--cash-dark);">已包晒龜十、Rockza、OK超市、香油錢、紙箱及 Suica 備用金；其餘大額全部碌卡。</div>
        </div>

        <div class="m-budget-opt">
          <div style="font-size:0.76rem;font-weight:800;color:var(--ink-soft);">方案 B：電飯煲喺 Wink Digital 俾現金食底價</div>
          <div class="m-budget-amt">${esc(b.riceCookerCashTotal)} <span style="font-size:0.8rem;">現金</span></div>
          <div style="font-size:0.75rem;color:var(--ink-soft);">多帶約 ¥105,000–115,000 現金現場同免稅碌卡價比價，邊個平用邊個！</div>
        </div>

        <div style="font-size:0.86rem;font-weight:900;margin:12px 0 4px;">📌 必備現金細項拆解</div>
        ${b.cashBreakdown
          .map(
            (r) => `
            <div class="m-cash-item">
              <div class="m-cash-item-top">
                <span class="m-cash-name">${esc(r.item)}</span>
                <span class="m-cash-val">${esc(r.amount)}</span>
              </div>
              <div class="m-cash-rule">${esc(r.rule)}</div>
            </div>
          `
          )
          .join("")}
      </div>

      <div class="m-card-box">
        <div style="font-size:0.95rem;font-weight:900;margin-bottom:8px;">${esc(tg.headline)}</div>
        ${tg.tips
          .map(
            (t) => `
            <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:11px;margin-bottom:8px;">
              <div style="font-size:0.83rem;font-weight:900;margin-bottom:4px;">${esc(t.title)}</div>
              <div style="font-size:0.77rem;color:var(--ink-soft);line-height:1.45;">${esc(t.desc)}</div>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  // Main Render Dispatcher + Event Binding
  function renderContent() {
    const el = document.getElementById("m-content");
    if (!el) return;

    if (currentTab === "home") {
      el.innerHTML = buildHomeHTML();
      el.querySelectorAll("[data-jump-day]").forEach((card) => {
        card.addEventListener("click", () => {
          const d = parseInt(card.getAttribute("data-jump-day"), 10);
          switchTab("days", d);
        });
      });
      const jpBtn = document.getElementById("m-hero-jpcard");
      if (jpBtn) jpBtn.addEventListener("click", () => switchTab("jpcard"));
      return;
    }

    if (currentTab === "days") {
      const dayObj = DATA.days.find((d) => d.day === currentDay) || DATA.days[0];
      el.innerHTML = buildDayHTML(currentDay);

      const scrollBk = document.getElementById("m-btn-scroll-backups");
      if (scrollBk) {
        scrollBk.addEventListener("click", () => {
          const anchor = document.getElementById("m-backups-anchor");
          if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }

      el.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), "地址"));
      });

      el.querySelectorAll("[data-zoom-stop]").forEach((card) => {
        card.addEventListener("click", () => {
          const sIdx = parseInt(card.getAttribute("data-zoom-stop"), 10);
          const fIdx = parseInt(card.getAttribute("data-zoom-food"), 10);
          const stop = dayObj.stops[sIdx];
          const food = stop && stop.foods && stop.foods[fIdx];
          if (food) {
            openDishZoomModal({
              venue: stop.name,
              title: food.name,
              jp: food.jpOrder,
              note: food.note,
              img: food.img
            });
          }
        });
      });

      el.querySelectorAll("[data-zoom-backup]").forEach((pill) => {
        pill.addEventListener("click", () => {
          const bIdx = parseInt(pill.getAttribute("data-zoom-backup"), 10);
          const br = dayObj.backupRestaurants && dayObj.backupRestaurants[bIdx];
          if (br) {
            openDishZoomModal({
              venue: br.name,
              title: br.slot,
              jp: br.orderJp,
              note: br.note,
              img: br.img
            });
          }
        });
      });

      el.querySelectorAll("[data-step-day]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentDay = parseInt(btn.getAttribute("data-step-day"), 10);
          pushCurrentHash();
          renderDayStrip();
          renderContent();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
      return;
    }

    if (currentTab === "jpcard") {
      el.innerHTML = buildJpCardHTML();
      const fsBtn = document.getElementById("m-jp-tab-fullscreen");
      if (fsBtn) fsBtn.addEventListener("click", openVegMasterModal);

      el.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), "酒店地址"));
      });

      const specialPhrases = [
        {
          tag: "東急 × Hololive 買 ReGLOSS & FLOW GLOW 參加券",
          jp: "デジタルボイスラリー参加券の「ReGLOSS」と「FLOW GLOW」を1枚ずつください。",
          note: "1 個帳號可同時開通 ReGLOSS 同 FLOW GLOW 兩組序號！儲齊 5 站去橫濱站 B2 HAMA B2（19:00前）或澀谷 MAGNET 5F 換雙海報時，必須出示手機畫面＋兩張實體參加券正本！"
        },
        {
          tag: "カラオケの鉄人 唔唱K淨買 ReGLOSS 周邊",
          jp: "カラオケ利用なしで、ReGLOSSコラボのグッズ購入のみお願いします。",
          note: "池袋東口店及秋葉原電気街店 7F 均開 10:00–22:00；若順便外賣特飲拎杯墊，記得確認無魚膠粉（ゼラチン）。"
        },
        {
          tag: "Bic Camera 買演唱會望遠鏡＋退稅優惠",
          jp: "ライブ用の双眼鏡（8倍〜10倍、または防振双眼鏡）を試したいです。免税と7%割引クーポンは使えますか？",
          note: "結帳時先出示手機 7% Coupon 條碼及新護照；2026/11 新制先碌含稅價並掃收據 QR 登記退稅卡，Day 5 成田寄艙前去稅關機嘟護照即退 10%！"
        },
        {
          tag: "Wink Digital 秋葉原買電飯煲",
          jp: "象印の炊飯器「NX-AB10」を購入したいです。免税（クレジットカード）価格と、現金価格を教えてください。",
          note: "若有事前網上留貨，可補充出示預約電郵或講：店頭受取の予約をしています。"
        },
        {
          tag: "ヤマト運輸 買 140 紙箱＋膠紙",
          jp: "「クロネコボックス 14（140サイズ）」を1枚と、梱包用のガムテープを1つください。",
          note: "黑貓 14 號箱內寸 39×59×38cm（¥330），足夠放入 NX-AB10 原箱再塞 ~10kg 衫做緩衝。"
        },
        {
          tag: "酒店前台寄存行李",
          jp: "チェックイン前ですが、荷物を預かっていただけますか？",
          note: "退房後寄存則指呢句：チェックアウト後ですが、荷物を預かっていただけますか？"
        },
        {
          tag: "浅草ロック座 當日票窗口",
          jp: "当日券を1枚お願いします。",
          note: "準備 ¥6,000 現金，入場後自由揀位（無劃位）。"
        }
      ];

      el.querySelectorAll("[data-special-idx]").forEach((card) => {
        card.addEventListener("click", () => {
          const item = specialPhrases[parseInt(card.getAttribute("data-special-idx"), 10)];
          if (item) {
            openZoomModal({
              tag: `🗣️ ${item.tag}`,
              html: `
                <div style="font-size:0.84rem;color:#475569;font-weight:700;">請將以下日文畫面出示畀店員睇：</div>
                <div class="m-zoom-jp-big">${esc(item.jp)}</div>
                <div style="font-size:0.82rem;color:#065f46;background:#f0fdf4;padding:10px;border-radius:10px;font-weight:700;">
                  💡 備註：${esc(item.note)}
                </div>
              `
            });
          }
        });
      });

      const allDishes = [];
      DATA.days.forEach((d) => {
        d.stops.forEach((s) => {
          if (s.foods) {
            s.foods.forEach((f) => {
              allDishes.push({ venue: s.name, title: f.name, jp: f.jpOrder, note: f.note, img: f.img });
            });
          }
        });
      });

      el.querySelectorAll("[data-alldish-idx]").forEach((card) => {
        card.addEventListener("click", () => {
          const dish = allDishes[parseInt(card.getAttribute("data-alldish-idx"), 10)];
          if (dish) openDishZoomModal(dish);
        });
      });
      return;
    }

    if (currentTab === "checklist") {
      el.innerHTML = buildChecklistHTML();
      el.querySelectorAll("[data-mcheck]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.getAttribute("data-mcheck");
          checklistItems = checklistItems.map((it) => (it.id === id ? { ...it, checked: cb.checked } : it));
          saveChecklist(checklistItems);
          renderContent();
        });
      });
      el.querySelectorAll("[data-mdel]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const id = btn.getAttribute("data-mdel");
          checklistItems = checklistItems.filter((it) => it.id !== id);
          saveChecklist(checklistItems);
          renderContent();
        });
      });
      const form = document.getElementById("m-cl-form");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const inp = document.getElementById("m-cl-input");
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
          renderContent();
          showToast("✅ 已新增清單項目");
        });
      }
      const btnAll = document.getElementById("m-cl-show-all");
      const btnOpen = document.getElementById("m-cl-show-open");
      const btnReset = document.getElementById("m-cl-reset");
      if (btnAll) {
        btnAll.addEventListener("click", () => {
          hideCompleted = false;
          renderContent();
        });
      }
      if (btnOpen) {
        btnOpen.addEventListener("click", () => {
          hideCompleted = true;
          renderContent();
        });
      }
      if (btnReset) {
        btnReset.addEventListener("click", () => {
          if (confirm("確定要重設 Checklist 回到預設狀態嗎？")) {
            localStorage.removeItem(STORAGE_KEY);
            checklistItems = loadChecklist();
            updateChecklistBadge();
            renderContent();
          }
        });
      }
      return;
    }

    if (currentTab === "budget") {
      el.innerHTML = buildBudgetHTML();
    }
  }

  // Horizontal Swipe Gesture for Switching Days inside Itinerary Tab
  function initSwipeGesture() {
    let touchStartX = 0;
    let touchStartY = 0;
    const mainEl = document.getElementById("m-content");
    if (!mainEl) return;

    mainEl.addEventListener(
      "touchstart",
      (e) => {
        if (currentTab !== "days" || !e.changedTouches[0]) return;
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
      },
      { passive: true }
    );

    mainEl.addEventListener(
      "touchend",
      (e) => {
        if (currentTab !== "days" || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].screenX - touchStartX;
        const dy = e.changedTouches[0].screenY - touchStartY;
        if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.8) {
          if (dx < 0 && currentDay < 5) {
            currentDay++;
            renderDayStrip();
            renderContent();
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else if (dx > 0 && currentDay > 1) {
            currentDay--;
            renderDayStrip();
            renderContent();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      },
      { passive: true }
    );
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    updateChecklistBadge();
    if (location.hash) {
      applyHashRoute();
    } else {
      renderDayStrip();
      renderContent();
    }
    window.addEventListener("popstate", applyHashRoute);
    window.addEventListener("hashchange", applyHashRoute);
    fetchWeather();
    initSwipeGesture();

    document.querySelectorAll(".m-nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-mtab")));
    });

    const homeBrand = document.getElementById("m-btn-home");
    if (homeBrand) homeBrand.addEventListener("click", () => switchTab("home"));

    const vegBtn = document.getElementById("m-open-veg-modal");
    if (vegBtn) vegBtn.addEventListener("click", openVegMasterModal);

    const closeBtn = document.getElementById("m-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeZoomModal);

    const modalBackdrop = document.getElementById("m-zoom-modal");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeZoomModal();
      });
    }

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
