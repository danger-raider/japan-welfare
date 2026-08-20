/*
 * Japan Welfare Research public UI v1.15.3.
 *
 * Data rules:
 * - never substitute national values for a regional scope;
 * - a scope is selectable only when public coverage metadata says it is
 *   available or preparing;
 * - map discovery state and validated observations are separate;
 * - raw research/API material never reaches the public bundle.
 *
 * RAH::AOI
 * Developed by Dmytro Haponiuk / The Heart of Robot Aoi.
 */

const DATASET = "cpi";

const COLORS = {
  "cpi-total": "#2f8bd8",
  "cpi-food": "#ff7b3f",
  "cpi-fuel-light-water": "#53b7de",
  "cpi-housing": "#31aa78",
  "cpi-transport-communication": "#875fd6"
};

const ICONS = {
  "cpi-total": {soft:"#e7f3ff", svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V6M4 18h16M7 15l3-4 3 2 5-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
  "cpi-food": {soft:"#fff0e7", svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7M10 3v7M7 7h3M8.5 10v11M16 3c-2 4-2 7 0 10v8M16 3c3 2 3 8 0 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`},
  "cpi-fuel-light-water": {soft:"#e8f7fc", svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 7 6 12a6 6 0 1 1-12 0c0-5 6-12 6-12Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`},
  "cpi-housing": {soft:"#e9f8f1", svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`},
  "cpi-transport-communication": {soft:"#f1ecfb", svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7h8M8 13h8M8 18l-2 3M16 18l2 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/></svg>`}
};

const NAMES = {
  ja: {
    "cpi-total":"総合（すべての品目）", "cpi-food":"食料", "cpi-fuel-light-water":"光熱・水道",
    "cpi-housing":"住居", "cpi-transport-communication":"交通・通信"
  },
  en: {
    "cpi-total":"All items", "cpi-food":"Food", "cpi-fuel-light-water":"Fuel, light & water",
    "cpi-housing":"Housing", "cpi-transport-communication":"Transport & communication"
  },
  uk: {
    "cpi-total":"Загальний CPI", "cpi-food":"Продукти", "cpi-fuel-light-water":"Енергія та вода",
    "cpi-housing":"Житло", "cpi-transport-communication":"Транспорт і зв'язок"
  }
};

const I18N = {
  ja: {
    title:"日本の障害福祉サービスにおける<br>報酬とコストの変化",
    subtitle:"公開された政府統計と制度資料を、出典を追跡できる形で比較・可視化します。",
    aoiLine1:"小さな改善の積み重ねが、", aoiLine2:"未来をやさしく変えていく。", kaizen:"毎日、より良く。",
    chartTitle:"CPIの推移", display:"表示", fromYear:"開始", toYear:"終了", all:"すべての指標", scopeSelector:"データ範囲",
    cpiCaveat:"CPIは事業所の実際のコストそのものではありません。外部の価格圧力を示す指標として使用しています。",
    mapTitle:"地域からデータを見る", mapSubtitle:"都道府県・都市を選択し、データの対象範囲と公開状況を確認できます。", allJapan:"全国",
    scopeLabel:"データ範囲", periodLabel:"期間", sourceLabel:"出典", baseLabel:"基準年",
    available:"データ公開中", preparing:"データ準備中", planned:"近日公開予定", checkedNoMatch:"正確な地域データ未確認",
    methodology:"この数字は何を意味するのか",
    methodologyText:"CPIは福祉事業所の実支出ではなく、外部の価格圧力を示すための公式統計です。地域・基準年は出典ごとに明示し、全国値で地域値を代用しません。",
    costPressure:"物価", costPressureSub:"コスト圧力", reimbursement:"報酬", reimbursementSub:"制度の対応", gap:"ギャップ", gapSub:"検証対象",
    provenance:"出典を追跡できます", sourceDetail:"詳細な出典情報を見る",
    footerData:"データについて", footerMethod:"方法論", footerTerms:"用語集", footerHistory:"更新履歴",
    notOfficial:"厚生労働省、e-Stat、日本政府の公式サイトではありません。", details:"詳細を表示",
    noData:"この範囲には公開済みの検証済みデータがありません。", preparingText:"公式データソースは確認済みですが、公開用データはまだ準備中です。",
    noExactText:"このカテゴリでは、この地域に一致する公式データソースをまだ確認できていません。",
    childScopes:"利用可能な地域範囲", observations:"検証済み観測値", version:"バージョン"
  },
  en: {
    title:"Japan disability welfare:<br>reimbursement and cost pressure",
    subtitle:"We compare published government statistics and policy materials with traceable provenance.",
    aoiLine1:"Small improvements, accumulated,", aoiLine2:"can gently change the future.", kaizen:"better, every day.",
    chartTitle:"CPI trend", display:"Display", fromYear:"From", toYear:"To", all:"All indicators", scopeSelector:"Data scope",
    cpiCaveat:"CPI is not a provider's actual operating cost. It is used here as an indicator of external price pressure.",
    mapTitle:"Explore by region", mapSubtitle:"Choose a prefecture or city to inspect the exact data scope and publication status.", allJapan:"All Japan",
    scopeLabel:"Data scope", periodLabel:"Period", sourceLabel:"Source", baseLabel:"Base year",
    available:"Data available", preparing:"Preparing", planned:"Coming soon", checkedNoMatch:"No exact regional source verified",
    methodology:"What do these numbers mean?",
    methodologyText:"CPI is an official indicator of external price pressure, not a welfare provider's actual expenses. Geographic scope and base year are shown explicitly; national values are never substituted for regional values.",
    costPressure:"Prices", costPressureSub:"cost pressure", reimbursement:"Reimbursement", reimbursementSub:"policy response", gap:"Gap", gapSub:"research target",
    provenance:"Traceable provenance", sourceDetail:"View detailed source information",
    footerData:"About the data", footerMethod:"Methodology", footerTerms:"Glossary", footerHistory:"Update history",
    notOfficial:"Not affiliated with MHLW, e-Stat or the Government of Japan.", details:"Open details",
    noData:"No validated public observations exist for this scope.", preparingText:"An official source is verified, but the public data layer is still being prepared.",
    noExactText:"No official source matching this exact geographic scope has been verified for this dataset yet.",
    childScopes:"Available regional scopes", observations:"validated observations", version:"Version"
  },
  uk: {
    title:"Соціальні послуги Японії:<br>компенсації та тиск витрат",
    subtitle:"Порівнюємо державну статистику та нормативні матеріали зі збереженням походження кожного значення.",
    aoiLine1:"Малі покращення, накопичуючись,", aoiLine2:"можуть м'яко змінювати майбутнє.", kaizen:"щодня краще.",
    chartTitle:"Динаміка CPI", display:"Показувати", fromYear:"Від", toYear:"До", all:"Усі показники", scopeSelector:"Обсяг даних",
    cpiCaveat:"CPI не є реальними витратами конкретного закладу. Тут це показник зовнішнього цінового тиску.",
    mapTitle:"Перегляд за регіоном", mapSubtitle:"Оберіть префектуру або місто, щоб побачити точний обсяг даних і статус публікації.", allJapan:"Вся Японія",
    scopeLabel:"Обсяг даних", periodLabel:"Період", sourceLabel:"Джерело", baseLabel:"Базовий рік",
    available:"Дані доступні", preparing:"Готуються", planned:"Скоро", checkedNoMatch:"Точного регіонального джерела не підтверджено",
    methodology:"Що означають ці цифри",
    methodologyText:"CPI є офіційним індикатором зовнішнього цінового тиску, а не фактичними витратами соціального закладу. Географічний рівень і базовий рік показуються явно; національні значення ніколи не підставляються замість регіональних.",
    costPressure:"Ціни", costPressureSub:"тиск витрат", reimbursement:"Компенсації", reimbursementSub:"реакція системи", gap:"Розрив", gapSub:"предмет аналізу",
    provenance:"Походження даних", sourceDetail:"Детальна інформація про джерела",
    footerData:"Про дані", footerMethod:"Методологія", footerTerms:"Глосарій", footerHistory:"Історія оновлень",
    notOfficial:"Не є офіційним ресурсом MHLW, e-Stat або уряду Японії.", details:"Відкрити деталі",
    noData:"Для цього обсягу ще немає опублікованих перевірених спостережень.", preparingText:"Офіційне джерело вже підтверджене, але публічний шар даних ще готується.",
    noExactText:"Для цієї категорії ще не підтверджено офіційне джерело, що точно відповідає цьому географічному рівню.",
    childScopes:"Доступні регіональні обсяги", observations:"перевірених спостережень", version:"Версія"
  }
};

let language = localStorage.getItem("jwr-language") || "ja";
let observations = [];
let coverage = [];
let prefectures = [];
let productVersion = "—";
let selectedScope = "JP";
let panelScope = "JP";
let chart = null;
let mapInstance = null;
let prefectureMarkers = new Map();
let cityMarkers = new Map();

function $(id) { return document.getElementById(id); }
function tr(key) { return I18N[language]?.[key] || I18N.ja[key] || key; }
function nameFor(code) { return NAMES[language]?.[code] || NAMES.ja[code] || code; }

async function loadJson(url, fallback = null) {
  try {
    const response = await fetch(url, {cache:"no-store"});
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    if (fallback !== null) return fallback;
    throw error;
  }
}

function normalizeObservation(x) {
  return {
    ...x,
    indicator: x.indicator || x.indicator_code || x.code,
    date: x.period_start || x.period || x.date || x.observation_date,
    value: Number(x.value),
    region: x.region || x.region_code || null
  };
}

function coverageRows() {
  return coverage.filter(row => row.dataset === DATASET);
}

function coverageFor(code) {
  return coverageRows().find(row => row.region === code || row.code === code) || null;
}

function publicScopes() {
  const rows = coverageRows().filter(row => ["available", "preparing", "checked-no-match"].includes(row.status));
  const byCode = new Map(rows.map(row => [row.region, row]));
  if (!byCode.has("JP")) {
    byCode.set("JP", {region:"JP", code:"JP", level:"country", name_ja:"全国", name_en:"Japan", name_uk:"Японія", status:"available"});
  }
  const order = {country:0, prefecture:1, city:2};
  return [...byCode.values()].sort((a,b) =>
    (order[a.level] ?? 9) - (order[b.level] ?? 9) || String(a.region).localeCompare(String(b.region))
  );
}

function scopeName(code) {
  let row = coverageFor(code) || publicScopes().find(item => item.region === code);
  if (!row && /^JP-\d{2}$/.test(code)) {
    const pref = prefectures.find(item => item.code === code.slice(3));
    if (pref) row = pref;
  }
  if (!row) return code;
  if (language === "ja") return row.name_ja || row.name_en || code;
  if (language === "uk") return row.name_uk || row.name_en || row.name_ja || code;
  return row.name_en || row.name_ja || code;
}

function statusLabel(status) {
  if (status === "available") return tr("available");
  if (status === "preparing") return tr("preparing");
  if (status === "checked-no-match") return tr("checkedNoMatch");
  return tr("planned");
}

function rowsForScope(code = selectedScope) {
  return observations.filter(row => row.region === code && row.date && Number.isFinite(row.value));
}

function validRowsFor(indicator, code = selectedScope) {
  return rowsForScope(code)
    .filter(row => row.indicator === indicator)
    .sort((a,b) => String(a.date).localeCompare(String(b.date)));
}

function availableYears(code = selectedScope) {
  return [...new Set(rowsForScope(code)
    .map(row => String(row.date).slice(0,4))
    .filter(year => /^\d{4}$/.test(year))
  )].sort();
}

function activeRange() {
  const years = availableYears();
  if (!years.length) return {from:null, to:null};
  return {
    from: $("fromYearSelect").value || years[0],
    to: $("toYearSelect").value || years.at(-1)
  };
}

function rowsInRange(indicator) {
  const {from,to} = activeRange();
  if (!from || !to) return [];
  return validRowsFor(indicator).filter(row => {
    const year = String(row.date).slice(0,4);
    return year >= from && year <= to;
  });
}

function buildIndicatorSelect() {
  const select = $("indicatorSelect");
  const current = select.value || "all";
  select.innerHTML = `<option value="all">${tr("all")}</option>`;
  Object.keys(COLORS).forEach(code => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = nameFor(code);
    select.appendChild(option);
  });
  if ([...select.options].some(opt => opt.value === current)) select.value = current;
}

function buildScopeSelect() {
  const select = $("scopeSelect");
  const scopes = publicScopes();
  select.innerHTML = "";
  scopes.forEach(scope => {
    const option = document.createElement("option");
    option.value = scope.region;
    const prefix = scope.level === "city" ? "↳ " : "";
    option.textContent = `${prefix}${scopeName(scope.region)} · ${statusLabel(scope.status)}`;
    select.appendChild(option);
  });
  if (!scopes.some(row => row.region === selectedScope)) selectedScope = "JP";
  select.value = selectedScope;
}

function buildRangeSelectors() {
  const years = availableYears();
  const from = $("fromYearSelect");
  const to = $("toYearSelect");
  const previousFrom = from.value;
  const previousTo = to.value;

  from.innerHTML = "";
  to.innerHTML = "";

  if (!years.length) {
    [from,to].forEach(select => {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "—";
      select.appendChild(option);
      select.disabled = true;
    });
    return;
  }

  [from,to].forEach(select => { select.disabled = false; });
  years.forEach(year => {
    const a = document.createElement("option");
    a.value = year; a.textContent = year; from.appendChild(a);
    const b = document.createElement("option");
    b.value = year; b.textContent = year; to.appendChild(b);
  });

  from.value = years.includes(previousFrom) ? previousFrom : years[0];
  to.value = years.includes(previousTo) ? previousTo : years.at(-1);
}

function updateDataAlert() {
  const alert = $("dataAlert");
  const scope = coverageFor(selectedScope);
  const hasData = rowsForScope().length > 0;
  if (hasData) {
    alert.hidden = true;
    return;
  }

  alert.hidden = false;
  if (scope?.status === "preparing") alert.textContent = tr("preparingText");
  else if (scope?.status === "checked-no-match") alert.textContent = tr("noExactText");
  else alert.textContent = tr("noData");
}

function renderKPIs() {
  const host = $("kpiGrid");
  host.innerHTML = "";

  for (const code of Object.keys(COLORS)) {
    const rows = rowsInRange(code);
    const icon = ICONS[code];
    const card = document.createElement("article");
    card.className = "card kpi-card";

    if (!rows.length) {
      card.innerHTML = `
        <div class="kpi-icon" style="background:${icon.soft};color:${COLORS[code]}">${icon.svg}</div>
        <div class="kpi-label">${nameFor(code)}</div>
        <div class="kpi-main"><div class="kpi-value">—</div></div>
        <div class="kpi-meta">${scopeName(selectedScope)}</div>`;
      host.appendChild(card);
      continue;
    }

    const first = rows[0];
    const latest = rows.at(-1);
    const pct = first.value ? ((latest.value / first.value) - 1) * 100 : null;
    card.innerHTML = `
      <div class="kpi-icon" style="background:${icon.soft};color:${COLORS[code]}">${icon.svg}</div>
      <div class="kpi-label">${nameFor(code)}</div>
      <div class="kpi-main">
        <div class="kpi-value">${latest.value.toFixed(1)}</div>
        <span class="delta-chip" style="background:${icon.soft};color:${COLORS[code]}">${pct == null ? "—" : `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`}</span>
      </div>
      <div class="kpi-meta">${String(first.date).slice(0,7)} → ${String(latest.date).slice(0,7)} · ${scopeName(selectedScope)}</div>`;
    host.appendChild(card);
  }
}

function renderLegend(codes) {
  $("legend").innerHTML = codes.map(code =>
    `<span class="legend-item"><i class="legend-dot-line" style="background:${COLORS[code]}"></i>${nameFor(code)}</span>`
  ).join("");
}

function renderChart() {
  $("chartTitle").textContent = `${scopeName(selectedScope)} · ${tr("chartTitle")}`;
  const selected = $("indicatorSelect").value || "all";
  const codes = selected === "all" ? Object.keys(COLORS) : [selected];
  renderLegend(codes);

  const {from,to} = activeRange();
  const scope = coverageFor(selectedScope);
  const baseYears = scope?.source_base_years?.length ? scope.source_base_years.join(", ") : (scope?.source_base_year || "—");
  $("baseBadge").textContent = `${tr("baseLabel")}: ${baseYears}`;
  $("rangeSummary").textContent = from && to ? `${from} → ${to} · ${scopeName(selectedScope)}` : scopeName(selectedScope);

  if (typeof Chart === "undefined") return;
  const labels = [...new Set(codes.flatMap(code => rowsInRange(code).map(row => String(row.date).slice(0,7))))].sort();
  const datasets = codes.map(code => {
    const byMonth = new Map(rowsInRange(code).map(row => [String(row.date).slice(0,7), row.value]));
    return {
      label:nameFor(code),
      data:labels.map(month => byMonth.has(month) ? byMonth.get(month) : null),
      borderColor:COLORS[code], backgroundColor:COLORS[code], borderWidth:2.7,
      pointRadius:labels.length <= 36 ? 2.2 : 1.1, pointHoverRadius:4, spanGaps:false, tension:.18
    };
  });

  if (chart) chart.destroy();
  chart = new Chart($("mainChart"), {
    type:"line", data:{labels,datasets},
    options:{
      responsive:true, maintainAspectRatio:false, interaction:{mode:"index",intersect:false},
      plugins:{legend:{display:false}, tooltip:{backgroundColor:"rgba(16,32,59,.94)",padding:10}},
      scales:{x:{grid:{display:false},ticks:{maxTicksLimit:10,color:"#708097"}}, y:{grid:{color:"#e7eef4"},ticks:{color:"#708097"}}}
    }
  });
}

function prefCodeFromRegion(row) {
  if (row?.prefecture_code) return String(row.prefecture_code).padStart(2,"0");
  const match = String(row?.region || "").match(/^JP-(\d{2})/);
  return match ? match[1] : null;
}

function prefectureStatus(prefCode) {
  const direct = coverageRows().find(row => row.region === `JP-${prefCode}`);
  const children = coverageRows().filter(row => prefCodeFromRegion(row) === prefCode && row.level === "city");
  const rows = [direct, ...children].filter(Boolean);
  if (rows.some(row => row.status === "available")) return "available";
  if (rows.some(row => row.status === "preparing")) return "preparing";
  if (rows.some(row => row.status === "checked-no-match")) return "checked-no-match";
  return "planned";
}

function markerClassForStatus(status) {
  if (status === "available") return "available";
  if (status === "preparing") return "preparing";
  if (status === "checked-no-match") return "checked-no-match";
  return "planned";
}

async function renderJapanMap() {
  if (typeof L === "undefined") throw new Error("Leaflet is not available.");
  prefectures = await loadJson("./data/prefectures.json", []);

  if (mapInstance) mapInstance.remove();
  mapInstance = L.map("japanMap", {center:[37.2,137.0],zoom:5,minZoom:4,maxZoom:11,scrollWheelZoom:true});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).addTo(mapInstance);

  prefectureMarkers.clear();
  cityMarkers.clear();

  for (const pref of prefectures) {
    const status = prefectureStatus(pref.code);
    const icon = L.divIcon({
      className:"",
      html:`<div class="pref-marker ${markerClassForStatus(status)}" data-pref="${pref.code}"></div>`,
      iconSize:[14,14], iconAnchor:[7,7]
    });
    const marker = L.marker([pref.lat,pref.lon],{icon}).addTo(mapInstance)
      .bindTooltip(language === "ja" ? pref.name_ja : language === "uk" ? pref.name_uk : pref.name_en, {direction:"top",opacity:.95});
    marker.on("click", () => selectMapRegion(`JP-${pref.code}`));
    prefectureMarkers.set(pref.code,marker);
  }

  for (const row of coverageRows().filter(item => item.level === "city" && Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lon)))) {
    const icon = L.divIcon({
      className:"",
      html:`<div class="city-marker ${markerClassForStatus(row.status)}" data-city="${row.region}"><span></span></div>`,
      iconSize:[22,26], iconAnchor:[2,24]
    });
    const marker = L.marker([Number(row.lat),Number(row.lon)],{icon,zIndexOffset:500}).addTo(mapInstance)
      .bindTooltip(scopeName(row.region), {direction:"right",opacity:.97});
    marker.on("click", () => {
      if (["available","preparing"].includes(row.status)) {
        setSelectedScope(row.region, true);
      } else {
        panelScope = row.region;
        updatePrefecturePanel(row.region);
        updateMarkerSelection();
      }
    });
    cityMarkers.set(row.region,marker);
  }

  updateMarkerSelection();
}

function updateMarkerSelection() {
  document.querySelectorAll(".pref-marker").forEach(node => node.classList.remove("selected"));
  document.querySelectorAll(".city-marker").forEach(node => node.classList.remove("selected"));
  const highlightCode = panelScope || selectedScope;
  const row = coverageFor(highlightCode);
  if (row?.level === "city") {
    document.querySelector(`.city-marker[data-city="${CSS.escape(highlightCode)}"]`)?.classList.add("selected");
  } else if (highlightCode.startsWith("JP-") && highlightCode.split("-").length === 2) {
    document.querySelector(`.pref-marker[data-pref="${highlightCode.slice(3)}"]`)?.classList.add("selected");
  }
}

function selectMapRegion(regionCode) {
  panelScope = regionCode;
  const direct = coverageFor(regionCode);
  if (direct && ["available","preparing"].includes(direct.status)) {
    setSelectedScope(regionCode, false);
  } else {
    updatePrefecturePanel(regionCode);
    updateMarkerSelection();
  }
}

function setSelectedScope(code, focusMap = false) {
  selectedScope = code;
  panelScope = code;
  $("scopeSelect").value = code;
  $("selectJapan").classList.toggle("active", code === "JP");
  buildRangeSelectors();
  updateDataAlert();
  renderKPIs();
  renderChart();
  renderProvenance();
  updatePrefecturePanel(code);
  updateMarkerSelection();

  if (focusMap && mapInstance) {
    const row = coverageFor(code);
    if (row && Number.isFinite(Number(row.lat)) && Number.isFinite(Number(row.lon))) {
      mapInstance.setView([Number(row.lat),Number(row.lon)], row.level === "city" ? 8 : 6);
    } else if (code === "JP") {
      mapInstance.setView([37.2,137.0],5);
    }
  }
}

function childScopesFor(regionCode) {
  return coverageRows().filter(row => row.parent === regionCode || (row.level === "city" && `JP-${prefCodeFromRegion(row)}` === regionCode));
}

function updatePrefecturePanel(code) {
  panelScope = code;
  const direct = coverageFor(code);
  const children = childScopesFor(code).filter(row => ["available","preparing","checked-no-match"].includes(row.status));
  const row = direct || (code === "JP" ? coverageFor("JP") : null);

  $("panelTitle").textContent = scopeName(code);
  $("panelScope").textContent = scopeName(code);
  $("regionalScopeChoices").hidden = children.length === 0;
  $("regionalScopeChoices").innerHTML = "";

  if (children.length) {
    const label = document.createElement("div");
    label.className = "regional-scope-label";
    label.textContent = tr("childScopes");
    $("regionalScopeChoices").appendChild(label);
    children.forEach(child => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `regional-scope-choice ${selectedScope === child.region ? "active" : ""}`;
      button.textContent = `${scopeName(child.region)} · ${statusLabel(child.status)}`;
      button.addEventListener("click", () => setSelectedScope(child.region, true));
      $("regionalScopeChoices").appendChild(button);
    });
  }

  if (!row) {
    const status = children.some(item => item.status === "available") ? "available" : children.some(item => item.status === "preparing") ? "preparing" : "planned";
    $("panelStatus").textContent = statusLabel(status);
    $("panelDescription").textContent = children.length ? tr("childScopes") : tr("noData");
    $("panelPeriod").textContent = "—";
    $("panelSource").textContent = "—";
    $("panelMetric").innerHTML = "";
    $("panelDetails").disabled = true;
    return;
  }

  $("panelStatus").textContent = statusLabel(row.status);
  if (row.status === "available") $("panelDescription").textContent = `${row.observation_count || 0} ${tr("observations")}.`;
  else if (row.status === "preparing") $("panelDescription").textContent = tr("preparingText");
  else $("panelDescription").textContent = tr("noExactText");

  $("panelPeriod").textContent = row.first_period && row.last_period ? `${String(row.first_period).slice(0,7)} → ${String(row.last_period).slice(0,7)}` : "—";
  $("panelSource").textContent = row.official_area || row.source_titles?.[0] || row.stats_data_id || "—";
  const bases = row.source_base_years?.length ? row.source_base_years.join(", ") : (row.source_base_year || "—");
  $("panelMetric").innerHTML = `<strong>${tr("baseLabel")}: ${bases}</strong>${row.stats_data_id ? `<br><span>e-Stat: ${row.stats_data_id}</span>` : ""}`;
  $("panelDetails").disabled = row.status !== "available";
}

function renderProvenance() {
  const rows = rowsForScope();
  const first = rows.find(row => row.source_title || row.publisher || row.sha256);
  if (!first) {
    $("provenanceBody").textContent = tr("noData");
    return;
  }
  const labels = language === "ja"
    ? ["出典","Dataset","取得日","SHA-256"]
    : language === "uk" ? ["Джерело","Набір даних","Отримано","SHA-256"] : ["Publisher","Dataset","Retrieved","SHA-256"];
  const values = [first.publisher || "—", first.source_title || "—", first.actual_as_of || first.retrieved_at || "—", first.sha256 || "—"];
  $("provenanceBody").innerHTML = labels.map((label,index) => `<div class="provenance-row"><strong>${label}</strong><code>${values[index]}</code></div>`).join("");
}

function setLanguage(lang) {
  language = lang;
  localStorage.setItem("jwr-language",language);
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-pill").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = tr(node.dataset.i18n);
    if (value.includes("<br>")) node.innerHTML = value; else node.textContent = value;
  });
  buildIndicatorSelect();
  buildScopeSelect();
  renderKPIs();
  renderChart();
  renderProvenance();
  updatePrefecturePanel(panelScope);
  if ($("productVersion")) $("productVersion").textContent = `JWR v${productVersion}`;
  if (mapInstance) {
    // Leaflet tooltip text is easiest to refresh by rebuilding this lightweight layer.
    renderJapanMap().catch(console.error);
  }
}

const FONT_SCALES = [0.90,1.00,1.125,1.25,1.40];
let fontScaleIndex = Number(localStorage.getItem("jwr-font-scale-index") ?? 1);
if (!Number.isInteger(fontScaleIndex) || fontScaleIndex < 0 || fontScaleIndex >= FONT_SCALES.length) fontScaleIndex = 1;

function applyFontScale() {
  document.documentElement.style.setProperty("--font-scale", FONT_SCALES[fontScaleIndex]);
  $("fontDecrease").disabled = fontScaleIndex === 0;
  $("fontIncrease").disabled = fontScaleIndex === FONT_SCALES.length - 1;
  $("fontReset").classList.toggle("active", fontScaleIndex === 1);
  localStorage.setItem("jwr-font-scale-index",String(fontScaleIndex));
}

async function boot() {
  $("fontDecrease").addEventListener("click", () => { if (fontScaleIndex > 0) fontScaleIndex--; applyFontScale(); });
  $("fontIncrease").addEventListener("click", () => { if (fontScaleIndex < FONT_SCALES.length - 1) fontScaleIndex++; applyFontScale(); });
  $("fontReset").addEventListener("click", () => { fontScaleIndex = 1; applyFontScale(); });
  applyFontScale();

  document.querySelectorAll(".lang-pill").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
  $("indicatorSelect").addEventListener("change", renderChart);
  $("scopeSelect").addEventListener("change", () => setSelectedScope($("scopeSelect").value, true));
  $("selectJapan").addEventListener("click", () => setSelectedScope("JP", true));
  $("panelDetails").addEventListener("click", () => { window.location.href = `./details.html?region=${encodeURIComponent(selectedScope)}`; });
  $("openDetail").addEventListener("click", () => { window.location.href = `./details.html?region=${encodeURIComponent(selectedScope)}`; });

  $("fromYearSelect").addEventListener("change", () => {
    if (Number($("fromYearSelect").value) > Number($("toYearSelect").value)) $("toYearSelect").value = $("fromYearSelect").value;
    renderKPIs(); renderChart(); updatePrefecturePanel(panelScope);
  });
  $("toYearSelect").addEventListener("change", () => {
    if (Number($("toYearSelect").value) < Number($("fromYearSelect").value)) $("fromYearSelect").value = $("toYearSelect").value;
    renderKPIs(); renderChart(); updatePrefecturePanel(panelScope);
  });

  const [rawObservations, rawCoverage, version] = await Promise.all([
    loadJson("./data/observations.json", []),
    loadJson("./data/coverage.json", []),
    loadJson("./version.json", {version:"—"})
  ]);

  observations = (Array.isArray(rawObservations) ? rawObservations : rawObservations.observations || [])
    .map(normalizeObservation)
    .filter(row => row.indicator && row.date && Number.isFinite(row.value) && (!row.quality_flag || ["official","validated"].includes(row.quality_flag)));
  coverage = Array.isArray(rawCoverage) ? rawCoverage : [];
  productVersion = version.version || "—";

  buildIndicatorSelect();
  buildScopeSelect();
  if (!publicScopes().some(row => row.region === selectedScope)) selectedScope = publicScopes()[0]?.region || "JP";
  buildRangeSelectors();
  setLanguage(language);
  updateDataAlert();
  renderKPIs();
  renderChart();
  renderProvenance();

  try {
    await renderJapanMap();
    setSelectedScope(selectedScope, false);
  } catch (error) {
    console.error("[RAH::AOI] Map load error:", error);
    $("japanMap").innerHTML = '<div class="map-error">Japan map could not be loaded. See browser console.</div>';
  }
}

boot().catch(error => {
  console.error("[RAH::AOI] Boot error:", error);
  $("dataAlert").hidden = false;
  $("dataAlert").textContent = "Validated public data could not be loaded. No demonstration values are substituted.";
});
