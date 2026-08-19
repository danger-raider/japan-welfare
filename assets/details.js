/*
 * Dedicated detail view for one region + indicator.
 * Opens from the main chart or map popup in a new browser tab.
 *
 * RAH::AOI
 */

const params = new URLSearchParams(location.search);
const region = params.get("region") || "JP";
const indicator = params.get("indicator") || "cpi-food";
let language = params.get("lang") || localStorage.getItem("jwr-language") || "ja";

const NAMES = {
  "cpi-total": { ja: "総合", en: "All items", uk: "Загальний CPI" },
  "cpi-food": { ja: "食料", en: "Food", uk: "Продукти" },
  "cpi-housing": { ja: "住居", en: "Housing", uk: "Житло" },
  "cpi-fuel-light-water": { ja: "光熱・水道", en: "Fuel, light & water", uk: "Енергія та вода" },
  "cpi-transport-communication": { ja: "交通・通信", en: "Transport & communication", uk: "Транспорт і зв'язок" }
};

const UI = {
  ja: { back:"ダッシュボードへ戻る", detail:"データ詳細", monthly:"月次データ", period:"期間", value:"指数", source:"出典", noData:"この地域・指標の検証済みデータはまだありません。", japan:"全国" },
  en: { back:"Back to dashboard", detail:"Data detail", monthly:"Monthly observations", period:"Period", value:"Index", source:"Source", noData:"No validated data is available for this region/indicator yet.", japan:"Japan" },
  uk: { back:"Назад до панелі", detail:"Деталізація даних", monthly:"Щомісячні значення", period:"Період", value:"Індекс", source:"Джерело", noData:"Для цього регіону/показника ще немає перевірених даних.", japan:"Японія" }
};

const $ = id => document.getElementById(id);

function name() { return NAMES[indicator]?.[language] || indicator; }
function u(key) { return UI[language]?.[key] || UI.ja[key]; }

function formatPeriod(iso) {
  const [y,m] = iso.split("-");
  if (language === "ja") return `${y}年${Number(m)}月`;
  if (language === "uk") return `${m}.${y}`;
  return new Intl.DateTimeFormat("en",{month:"short",year:"numeric"}).format(new Date(`${iso}T00:00:00Z`));
}

async function render() {
  $("detailLanguage").value = language;
  $("backText").textContent = u("back");
  $("detailTitle").textContent = `${u("detail")} · ${name()}`;
  $("detailSubtitle").textContent = `${u("japan")} · 2020=100`;
  $("tableTitle").textContent = u("monthly");
  $("thPeriod").textContent = u("period");
  $("thValue").textContent = u("value");
  $("thSource").textContent = u("source");

  const response = await fetch("./data/observations.json", {cache:"no-store"});
  const all = await response.json();
  const rows = all
    .filter(r => r.region === region && r.indicator === indicator &&
      (r.quality_flag === "official" || r.quality_flag === "validated"))
    .sort((a,b) => a.period_start.localeCompare(b.period_start));

  if (!rows.length) {
    $("detailSubtitle").textContent = u("noData");
    return;
  }

  const ctx = $("detailChart");
  new Chart(ctx, {
    type:"line",
    data:{
      labels: rows.map(r => r.period_start),
      datasets:[{
        label:name(),
        data:rows.map(r => Number(r.value)),
        borderWidth:3,
        pointRadius:0,
        pointHoverRadius:4,
        tension:.22
      }]
    },
    options:{
      maintainAspectRatio:false,
      responsive:true,
      interaction:{mode:"index",intersect:false},
      plugins:{
        legend:{display:false},
        tooltip:{callbacks:{
          title(items){ return formatPeriod(rows[items[0].dataIndex].period_start); }
        }}
      },
      scales:{
        x:{grid:{display:false},ticks:{maxTicksLimit:10,callback(value){ return this.getLabelForValue(value).slice(0,4); }}},
        y:{grid:{color:"rgba(102,112,133,.12)"},title:{display:true,text:"Index (2020=100)"}}
      }
    }
  });

  $("detailRows").innerHTML = [...rows].reverse().map(r => `
    <tr>
      <td>${formatPeriod(r.period_start)}</td>
      <td><strong>${Number(r.value).toFixed(1)}</strong></td>
      <td>${r.source_reference || r.source_title || "—"}</td>
    </tr>
  `).join("");

  const first = rows[0];
  $("detailSourceMeta").innerHTML = `
    <div class="source-meta-row"><strong>Publisher</strong><span>${first.publisher || "—"}</span></div>
    <div class="source-meta-row"><strong>Dataset</strong><span>${first.source_title || "—"}</span></div>
    <div class="source-meta-row"><strong>SHA-256</strong><code>${first.sha256 || "—"}</code></div>
    <div class="source-meta-row"><strong>Actual as of</strong><span>${first.actual_as_of || first.retrieved_at || "—"}</span></div>
    ${first.source_url ? `<div class="source-meta-row"><strong>URL</strong><a href="${first.source_url}" target="_blank" rel="noopener">Official source ↗</a></div>` : ""}
  `;
}

$("detailLanguage").addEventListener("change", (event) => {
  language = event.target.value;
  localStorage.setItem("jwr-language", language);
  location.search = new URLSearchParams({region, indicator, lang:language}).toString();
});

render().catch(console.error);
