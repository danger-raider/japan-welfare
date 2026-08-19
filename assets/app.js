/*
 * Japan Welfare Research public UI v1.7.
 *
 * IMPORTANT DATA CONTRACT
 * -----------------------
 * The validated exporter currently produces fields such as:
 *   indicator, region, period_start, value, source_title, publisher,
 *   source_url, sha256, retrieved_at, actual_as_of, source_base_year.
 *
 * v1.6 incorrectly expected `period`/`date`, which caused valid exported data
 * to appear as zero rows. v1.7 accepts the exporter schema explicitly.
 *
 * RAH::AOI
 * Developed by Dmytro Haponiuk / The Heart of Robot Aoi.
 */

const COLORS = {
  "cpi-total": "#2f8bd8",
  "cpi-food": "#ff7b3f",
  "cpi-fuel-light-water": "#53b7de",
  "cpi-housing": "#31aa78",
  "cpi-transport-communication": "#875fd6"
};

const ICONS = {
  "cpi-total": {
    soft:"#e7f3ff",
    svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V6M4 18h16M7 15l3-4 3 2 5-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  "cpi-food": {
    soft:"#fff0e7",
    svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7M10 3v7M7 7h3M8.5 10v11M16 3c-2 4-2 7 0 10v8M16 3c3 2 3 8 0 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  "cpi-fuel-light-water": {
    soft:"#e8f7fc",
    svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 7 6 12a6 6 0 1 1-12 0c0-5 6-12 6-12Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
  },
  "cpi-housing": {
    soft:"#e9f8f1",
    svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`
  },
  "cpi-transport-communication": {
    soft:"#f1ecfb",
    svg:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7h8M8 13h8M8 18l-2 3M16 18l2 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/></svg>`
  }
};

const NAMES = {
  ja: {
    "cpi-total": "総合（すべての品目）",
    "cpi-food": "食料",
    "cpi-fuel-light-water": "光熱・水道",
    "cpi-housing": "住居",
    "cpi-transport-communication": "交通・通信"
  },
  en: {
    "cpi-total": "All items",
    "cpi-food": "Food",
    "cpi-fuel-light-water": "Fuel, light & water",
    "cpi-housing": "Housing",
    "cpi-transport-communication": "Transport & communication"
  },
  uk: {
    "cpi-total": "Загальний CPI",
    "cpi-food": "Продукти",
    "cpi-fuel-light-water": "Енергія та вода",
    "cpi-housing": "Житло",
    "cpi-transport-communication": "Транспорт і зв'язок"
  }
};

const PREF_NAMES = {
  "01":"北海道","02":"青森県","03":"岩手県","04":"宮城県","05":"秋田県","06":"山形県",
  "07":"福島県","08":"茨城県","09":"栃木県","10":"群馬県","11":"埼玉県","12":"千葉県",
  "13":"東京都","14":"神奈川県","15":"新潟県","16":"富山県","17":"石川県","18":"福井県",
  "19":"山梨県","20":"長野県","21":"岐阜県","22":"静岡県","23":"愛知県","24":"三重県",
  "25":"滋賀県","26":"京都府","27":"大阪府","28":"兵庫県","29":"奈良県","30":"和歌山県",
  "31":"鳥取県","32":"島根県","33":"岡山県","34":"広島県","35":"山口県","36":"徳島県",
  "37":"香川県","38":"愛媛県","39":"高知県","40":"福岡県","41":"佐賀県","42":"長崎県",
  "43":"熊本県","44":"大分県","45":"宮崎県","46":"鹿児島県","47":"沖縄県"
};

const I18N = {
  ja: {
    title:"日本の障害福祉サービスにおける<br>報酬とコストの変化",
    subtitle:"公開された政府統計と制度資料を、出典を追跡できる形で比較・可視化します。",
    aoiLine1:"小さな改善の積み重ねが、", aoiLine2:"未来をやさしく変えていく。", kaizen:"毎日、より良く。",
    chartTitle:"全国CPIの推移", display:"表示", fromYear:"開始", toYear:"終了", all:"すべての指標",
    cpiCaveat:"CPIは事業所の実際のコストそのものではありません。外部の価格圧力を示す指標として使用しています。",
    mapTitle:"地域からデータを見る", mapSubtitle:"日本全国または都道府県を選択して、データの対象範囲と公開状況を確認できます。", allJapan:"全国", scopeLabel:"データ範囲", periodLabel:"期間", sourceLabel:"出典",
    available:"データ公開中", preparing:"データ準備中", planned:"近日公開予定", untouched:"未着手",
    methodology:"この数字は何を意味するのか",
    methodologyText:"この段階では2020年平均を100とする全国CPIを表示しています。福祉事業所の実支出や報酬改定との差は、今後のデータ層で別々に検証します。",
    costPressure:"物価", costPressureSub:"コスト圧力", reimbursement:"報酬", reimbursementSub:"制度の対応",
    gap:"ギャップ", gapSub:"検証対象", provenance:"出典を追跡できます", sourceDetail:"詳細な出典情報を見る",
    footerData:"データについて", footerMethod:"方法論", footerTerms:"用語集", footerHistory:"更新履歴",
    notOfficial:"厚生労働省、e-Stat、日本政府の公式サイトではありません。",
    noRegional:"この都道府県の検証済み地域データはまだありません。",
    nationalAvailable:"全国CPIは公開済みです。地域データは今後追加します。",
    details:"詳細を表示"
  },
  en: {
    title:"Japan disability welfare:<br>reimbursement and cost pressure",
    subtitle:"We compare published government statistics and policy materials with traceable provenance.",
    aoiLine1:"Small improvements, accumulated,", aoiLine2:"can gently change the future.", kaizen:"better, every day.",
    chartTitle:"Japan CPI trend", display:"Display", fromYear:"From", toYear:"To", all:"All indicators",
    cpiCaveat:"CPI is not a provider's actual operating cost. It is used here as an indicator of external price pressure.",
    mapTitle:"Explore by region", mapSubtitle:"Select all Japan or a prefecture to inspect the exact data scope and publication status.", allJapan:"All Japan", scopeLabel:"Data scope", periodLabel:"Period", sourceLabel:"Source",
    available:"Data available", preparing:"Preparing", planned:"Coming soon", untouched:"Not started",
    methodology:"What do these numbers mean?",
    methodologyText:"This stage shows national CPI with the 2020 annual average equal to 100. Provider operating expenses and reimbursement changes will be validated as separate layers.",
    costPressure:"Prices", costPressureSub:"cost pressure", reimbursement:"Reimbursement", reimbursementSub:"policy response",
    gap:"Gap", gapSub:"research target", provenance:"Traceable provenance", sourceDetail:"View detailed source information",
    footerData:"About the data", footerMethod:"Methodology", footerTerms:"Glossary", footerHistory:"Update history",
    notOfficial:"Not affiliated with MHLW, e-Stat or the Government of Japan.",
    noRegional:"No validated prefecture-level dataset is available yet.",
    nationalAvailable:"National CPI is available; regional data will be added next.",
    details:"Open details"
  },
  uk: {
    title:"Соціальні послуги Японії:<br>компенсації та тиск витрат",
    subtitle:"Порівнюємо державну статистику та нормативні матеріали зі збереженням походження кожного значення.",
    aoiLine1:"Малі покращення, накопичуючись,", aoiLine2:"можуть м'яко змінювати майбутнє.", kaizen:"щодня краще.",
    chartTitle:"Динаміка CPI Японії", display:"Показувати", fromYear:"Від", toYear:"До", all:"Усі показники",
    cpiCaveat:"CPI не є реальними витратами конкретного закладу. Тут це показник зовнішнього цінового тиску.",
    mapTitle:"Перегляд за регіоном", mapSubtitle:"Оберіть всю Японію або префектуру, щоб побачити точний обсяг даних і статус публікації.", allJapan:"Вся Японія", scopeLabel:"Обсяг даних", periodLabel:"Період", sourceLabel:"Джерело",
    available:"Дані доступні", preparing:"Готуються", planned:"Скоро", untouched:"Не розпочато",
    methodology:"Що означають ці цифри",
    methodologyText:"На цьому етапі показано національний CPI, де середнє за 2020 рік дорівнює 100. Реальні витрати провайдерів і зміни компенсацій будуть окремими шарами.",
    costPressure:"Ціни", costPressureSub:"тиск витрат", reimbursement:"Компенсації", reimbursementSub:"реакція системи",
    gap:"Розрив", gapSub:"предмет аналізу", provenance:"Походження даних", sourceDetail:"Детальна інформація про джерела",
    footerData:"Про дані", footerMethod:"Методологія", footerTerms:"Глосарій", footerHistory:"Історія оновлень",
    notOfficial:"Не є офіційним ресурсом MHLW, e-Stat або уряду Японії.",
    noRegional:"Перевірених даних на рівні цієї префектури ще немає.",
    nationalAvailable:"Національний CPI уже доступний, регіональні дані додамо наступними.",
    details:"Відкрити деталі"
  }
};


let prefectures = [];
let mapInstance = null;
let prefectureMarkers = new Map();
let currentScope = "JP";

function regionName(code) {
  if (code === "JP") {
    return language === "ja" ? "全国" : language === "uk" ? "Вся Японія" : "All Japan";
  }
  const pref = prefectures.find(p => p.code === code);
  if (!pref) return code;
  return language === "ja" ? pref.name_ja : language === "uk" ? pref.name_uk : pref.name_en;
}

function currentPeriodLabel() {
  const {from, to} = activeRange();
  return `${from} → ${to}`;
}

let language = localStorage.getItem("jwr-language") || "ja";
let observations = [];
let chart = null;
let selectedPref = "01";

function $(id) { return document.getElementById(id); }
function tr(key) { return I18N[language][key] || I18N.ja[key] || key; }
function nameFor(code) { return NAMES[language]?.[code] || NAMES.ja[code] || code; }

async function loadJson(url) {
  const response = await fetch(url, {cache:"no-store"});
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

function normalizeObservation(x) {
  const date = x.period_start || x.period || x.date || x.observation_date;
  const indicator = x.indicator || x.indicator_code || x.code;
  return {
    ...x,
    indicator,
    date,
    value: Number(x.value),
    region: x.region || x.region_code || null
  };
}

function setLanguage(lang) {
  language = lang;
  localStorage.setItem("jwr-language", language);

  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-pill").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.lang === lang)
  );

  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = tr(node.dataset.i18n);
    if (value.includes("<br>")) node.innerHTML = value;
    else node.textContent = value;
  });

  buildIndicatorSelect();

  // During early boot the range selectors may not yet have options.
  // Only rerender data widgets when the range controls are initialized.
  if ($("fromYearSelect")?.options.length && $("toYearSelect")?.options.length) {
    renderKPIs();
    renderChart();
  }

  updatePrefecturePanel(currentScope);
}

function activeDataRegion() {
  // Hokkaido map selection currently resolves to Sapporo City because that is
  // the validated regional scope we actually possess.
  if (selectedPref === "01" &&
      observations.some(row => row.region === "JP-01-SAPPORO")) {
    return "JP-01-SAPPORO";
  }
  return "JP";
}

function validRowsFor(code) {
  const region = activeDataRegion();
  return observations.filter(x =>
    x.indicator === code &&
    x.region === region &&
    Number.isFinite(x.value) &&
    x.date
  ).sort((a,b) => String(a.date).localeCompare(String(b.date)));
}

function buildIndicatorSelect() {
  const select = $("indicatorSelect");
  const current = select.value || "all";
  select.innerHTML = `<option value="all">${tr("all")}</option>`;

  Object.keys(COLORS).forEach(code => {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = nameFor(code);
    select.appendChild(opt);
  });

  select.value = current;
}


function availableYears() {
  return [...new Set(
    observations
      .map(row => String(row.date).slice(0, 4))
      .filter(year => /^\d{4}$/.test(year))
  )].sort();
}

function buildRangeSelectors() {
  const years = availableYears();
  const from = $("fromYearSelect");
  const to = $("toYearSelect");

  if (!from || !to || !years.length) {
    return;
  }

  const previousFrom = from.value;
  const previousTo = to.value;

  from.innerHTML = years
    .map(year => `<option value="${year}">${year}</option>`)
    .join("");

  to.innerHTML = years
    .map(year => `<option value="${year}">${year}</option>`)
    .join("");

  from.value = years.includes(previousFrom) ? previousFrom : years[0];
  to.value = years.includes(previousTo) ? previousTo : years.at(-1);

  if (Number(from.value) > Number(to.value)) {
    from.value = to.value;
  }
}

function activeRange() {
  const years = availableYears();

  if (!years.length) {
    return { from: "", to: "" };
  }

  return {
    from: $("fromYearSelect")?.value || years[0],
    to: $("toYearSelect")?.value || years.at(-1)
  };
}

function rowsInRange(code) {
  const { from, to } = activeRange();

  return validRowsFor(code).filter(row => {
    const year = String(row.date).slice(0, 4);
    return (!from || year >= from) && (!to || year <= to);
  });
}

function renderKPIs() {
  const host = $("kpiGrid");
  host.innerHTML = "";

  for (const code of Object.keys(COLORS)) {
    const rows = rowsInRange(code);
    if (!rows.length) continue;

    const first = rows[0];
    const latest = rows.at(-1);

    // Rebase the selected interval to 100. This makes the headline respond to
    // BOTH the start and end period. Example: selecting 2023→2026 answers
    // "how much did this category rise during the selected interval?"
    const normalizedEnd = first.value === 0 ? null : (latest.value / first.value) * 100;
    const intervalPct = normalizedEnd == null ? null : normalizedEnd - 100;
    const icon = ICONS[code];

    const card = document.createElement("article");
    card.className = "card kpi-card";
    card.innerHTML = `
      <div class="kpi-icon" style="background:${icon.soft};color:${COLORS[code]}">${icon.svg}</div>
      <div class="kpi-label">${nameFor(code)}</div>
      <div class="kpi-main">
        <div class="kpi-value">${normalizedEnd == null ? "—" : normalizedEnd.toFixed(1)}</div>
        <span class="delta-chip" style="background:${icon.soft};color:${COLORS[code]}">
          ${intervalPct == null ? "—" : `${intervalPct >= 0 ? "+" : ""}${intervalPct.toFixed(1)}%`}
        </span>
      </div>
      <div class="kpi-meta">
        ${String(first.date).slice(0,7)} → ${String(latest.date).slice(0,7)}
        · ${language === "ja" ? "選択開始=100" : language === "uk" ? "початок=100" : "selected start=100"}
      </div>`;
    host.appendChild(card);
  }
}

function renderLegend(codes) {
  $("legend").innerHTML = codes.map(code =>
    `<span class="legend-item"><i class="legend-dot-line" style="background:${COLORS[code]}"></i>${nameFor(code)}</span>`
  ).join("");
}

function renderChart() {
  if (typeof Chart === "undefined") return;

  const selected = $("indicatorSelect")?.value || "all";
  const codes = selected === "all" ? Object.keys(COLORS) : [selected];
  renderLegend(codes);

  const {from, to} = activeRange();
  $("rangeSummary").textContent = `${from} → ${to} · 2020=100`;

  // Build one explicit shared label axis. This avoids the category/parsing
  // ambiguity that made v1.7 lines appear almost flat despite correct KPIs.
  const labels = [...new Set(
    codes.flatMap(code => rowsInRange(code).map(row => String(row.date).slice(0,7)))
  )].sort();

  const datasets = codes.map(code => {
    const byMonth = new Map(
      rowsInRange(code).map(row => [String(row.date).slice(0,7), row.value])
    );
    return {
      label: nameFor(code),
      data: labels.map(month => byMonth.has(month) ? byMonth.get(month) : null),
      borderColor: COLORS[code],
      backgroundColor: COLORS[code],
      borderWidth: 2.7,
      pointRadius: labels.length <= 36 ? 2.2 : 1.1,
      pointHoverRadius: 4,
      spanGaps: false,
      tension: .18
    };
  });

  if (chart) chart.destroy();

  chart = new Chart($("mainChart"), {
    type: "line",
    data: {labels, datasets},
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {mode:"index", intersect:false},
      plugins: {
        legend: {display:false},
        tooltip: {
          backgroundColor: "rgba(16,32,59,.94)",
          padding: 10,
          callbacks: {
            label(ctx) {
              if (ctx.parsed.y == null) return "";
              return `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {display:false},
          ticks: {maxTicksLimit: 10, color:"#708097"}
        },
        y: {
          suggestedMin: 90,
          suggestedMax: 135,
          grid: {color:"#e7eef4"},
          ticks: {color:"#708097"}
        }
      }
    }
  });
}

function prefectureStatus(code) {
  if (code === "01") {
    return observations.some(row => row.region === "JP-01-SAPPORO")
      ? "available"
      : "preparing";
  }
  return "planned";
}

async function renderJapanMap() {
  if (typeof L === "undefined") {
    throw new Error("Leaflet is not available.");
  }

  prefectures = await loadJson("./data/prefectures.json");

  if (mapInstance) {
    mapInstance.remove();
  }

  mapInstance = L.map("japanMap", {
    center: [37.2, 137.0],
    zoom: 5,
    minZoom: 4,
    maxZoom: 10,
    scrollWheelZoom: true
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).addTo(mapInstance);

  prefectureMarkers.clear();

  for (const pref of prefectures) {
    const status = pref.code === "01" ? "preparing" : "planned";
    const icon = L.divIcon({
      className: "",
      html: `<div class="pref-marker ${pref.code === "01" ? "hokkaido" : ""}" data-pref="${pref.code}"></div>`,
      iconSize: [14,14],
      iconAnchor: [7,7]
    });

    const marker = L.marker([pref.lat, pref.lon], {icon})
      .addTo(mapInstance)
      .bindTooltip(regionName(pref.code), {direction:"top", opacity:.95});

    marker.on("click", () => selectRegion(pref.code));
    prefectureMarkers.set(pref.code, marker);
  }

  $("selectJapan").addEventListener("click", () => selectRegion("JP"));

  selectRegion("JP");
}

function selectRegion(code) {
  currentScope = code;

  $("selectJapan").classList.toggle("active", code === "JP");

  document.querySelectorAll(".pref-marker").forEach(node => {
    node.classList.toggle("selected", code !== "JP" && node.dataset.pref === code);
  });

  updatePrefecturePanel(code);
}

function updatePrefecturePanel(code) {
  const hasSapporo = observations.some(row => row.region === "JP-01-SAPPORO");
  $("panelTitle").textContent = PREF_NAMES[code] || code;

  if (code === "01" && hasSapporo) {
    $("panelStatus").textContent = tr("available");

    const regionalRows = observations.filter(row => row.region === "JP-01-SAPPORO");
    const dates = regionalRows.map(row => String(row.date)).sort();
    const first = dates[0]?.slice(0,7) || "—";
    const last = dates.at(-1)?.slice(0,7) || "—";

    $("panelDescription").textContent =
      language === "ja"
        ? "北海道の地域表示では、現在は札幌市の公式CPIを利用できます。北海道全体の値としては扱いません。"
        : language === "uk"
          ? "Для Хоккайдо зараз доступний офіційний CPI міста Саппоро. Він не трактується як показник усієї префектури."
          : "For Hokkaido, official Sapporo City CPI is currently available. It is not treated as a prefecture-wide Hokkaido value.";

    $("panelMetric").innerHTML = `
      <strong>${language === "ja" ? "利用可能範囲: 札幌市" :
        language === "uk" ? "Доступне покриття: місто Саппоро" :
        "Available scope: Sapporo City"}</strong>
      <br><span>${regionalRows.length} validated observations · ${first} → ${last}</span>`;

    $("panelDetails").disabled = false;
  } else {
    $("panelStatus").textContent = code === "01" ? tr("preparing") : tr("planned");
    $("panelDescription").textContent =
      language === "ja"
        ? "この都道府県の検証済み地域データはまだありません。"
        : language === "uk"
          ? "Перевірених регіональних даних для цієї префектури ще немає."
          : "No validated regional dataset is available for this prefecture yet.";
    $("panelMetric").innerHTML = "";
    $("panelDetails").disabled = true;
  }
}

function renderProvenance() {
  const first = observations.find(x => x.source_title || x.publisher || x.sha256);
  if (!first) {
    $("provenanceBody").textContent = "No provenance metadata found in public export.";
    return;
  }

  const rows = [
    ["出典", first.publisher || first.source_title || "—"],
    ["Dataset", first.source_title || "—"],
    ["取得日", first.actual_as_of || first.retrieved_at || "—"],
    ["SHA-256", first.sha256 || "—"]
  ];

  $("provenanceBody").innerHTML = rows.map(([k,v]) =>
    `<div class="provenance-row"><strong>${k}</strong><code>${v}</code></div>`
  ).join("");
}


const FONT_SCALES = [0.90, 1.00, 1.125, 1.25, 1.40];
let fontScaleIndex = Number(localStorage.getItem("jwr-font-scale-index") ?? 1);
if (!Number.isInteger(fontScaleIndex) || fontScaleIndex < 0 || fontScaleIndex >= FONT_SCALES.length) {
  fontScaleIndex = 1;
}

function applyFontScale() {
  const scale = FONT_SCALES[fontScaleIndex];
  document.documentElement.style.setProperty("--font-scale", scale);

  $("fontDecrease").disabled = fontScaleIndex === 0;
  $("fontIncrease").disabled = fontScaleIndex === FONT_SCALES.length - 1;
  $("fontReset").classList.toggle("active", fontScaleIndex === 1);

  localStorage.setItem("jwr-font-scale-index", String(fontScaleIndex));
}

async function boot() {
  $("fontDecrease").addEventListener("click", () => {
    if (fontScaleIndex > 0) fontScaleIndex -= 1;
    applyFontScale();
  });

  $("fontIncrease").addEventListener("click", () => {
    if (fontScaleIndex < FONT_SCALES.length - 1) fontScaleIndex += 1;
    applyFontScale();
  });

  $("fontReset").addEventListener("click", () => {
    fontScaleIndex = 1;
    applyFontScale();
  });

  applyFontScale();

  document.querySelectorAll(".lang-pill").forEach(btn =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang))
  );

  $("indicatorSelect").addEventListener("change", () => {
    renderChart();
  });

  $("fromYearSelect").addEventListener("change", () => {
    if (Number($("fromYearSelect").value) > Number($("toYearSelect").value)) {
      $("toYearSelect").value = $("fromYearSelect").value;
    }
    renderKPIs();
    renderChart();
    updatePrefecturePanel(currentScope);
  });

  $("toYearSelect").addEventListener("change", () => {
    if (Number($("toYearSelect").value) < Number($("fromYearSelect").value)) {
      $("fromYearSelect").value = $("toYearSelect").value;
    }
    renderKPIs();
    renderChart();
    updatePrefecturePanel(currentScope);
  });

  try {
    const raw = await loadJson("./data/observations.json");
    const sourceRows = Array.isArray(raw) ? raw : (raw.observations || []);

    observations = sourceRows
      .map(normalizeObservation)
      .filter(x =>
        x.indicator &&
        x.date &&
        Number.isFinite(x.value) &&
        (!x.quality_flag || ["official", "validated"].includes(x.quality_flag))
      );

    if (!observations.length) {
      throw new Error("Validated public export contains zero usable observations.");
    }
  } catch (error) {
    console.error("[RAH::AOI] Data load error:", error);
    $("dataAlert").hidden = false;
    $("dataAlert").textContent =
      "Validated CPI data could not be loaded. Run the local export/update pipeline; no demonstration values are substituted.";
  }

  // Strict initialization order: data -> selectors -> language -> widgets.
  buildRangeSelectors();
  setLanguage(language);
  renderKPIs();
  renderChart();
  renderProvenance();

  try {
    await renderJapanMap();
  } catch (error) {
    console.error("[RAH::AOI] Map load error:", error);
    $("japanMap").innerHTML =
      '<div style="padding:20px;color:#8a4b43">Japan prefecture map could not be loaded. See browser console.</div>';
  }
}

boot();
