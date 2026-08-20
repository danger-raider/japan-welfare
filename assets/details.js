/*
 * JWR v1.15 source-details view.
 * Reads only the validated public layer. No research RAW or private metadata.
 * RAH::AOI
 */
const I18N = {
  ja:{back:"← ダッシュボードに戻る",title:"出典とデータ範囲の詳細",subtitle:"公開されている値について、地域、基準年、出典、取得時点を確認できます。",dataset:"データセット",scope:"データ範囲",period:"期間",base:"基準年",count:"検証済み観測値",sourceTitle:"公式ソース",officialArea:"公式地域表記",publisher:"発行機関",retrieved:"取得時点",interpretation:"解釈上の注意",caveat:"CPIは福祉事業所の実際の運営費そのものではなく、外部の価格圧力を示す公式統計です。全国値を地域値の代わりに使用しません。",series:"公開系列",notOfficial:"厚生労働省、e-Stat、日本政府の公式サイトではありません。",available:"データ公開中",preparing:"データ準備中",checked:"正確な地域ソース未確認",planned:"近日公開予定",none:"この範囲には公開済みの検証済み観測値がありません。",sourceVerified:"公式ソースは確認済みですが、公開データのインポートはまだ完了していません。",indicator:"指標",first:"開始",last:"最新",observations:"観測数"},
  en:{back:"← Back to dashboard",title:"Source and data-scope details",subtitle:"Inspect the exact region, base year, provenance and retrieval state behind published values.",dataset:"Dataset",scope:"Data scope",period:"Period",base:"Base year",count:"Validated observations",sourceTitle:"Official source",officialArea:"Official area label",publisher:"Publisher",retrieved:"Retrieved",interpretation:"Interpretation note",caveat:"CPI is an official indicator of external price pressure, not a welfare provider's actual operating cost. National values are never substituted for regional values.",series:"Published series",notOfficial:"Not affiliated with MHLW, e-Stat or the Government of Japan.",available:"Data available",preparing:"Preparing",checked:"No exact regional source verified",planned:"Coming soon",none:"No validated public observations exist for this scope.",sourceVerified:"An official source is verified, but public data import has not completed yet.",indicator:"Indicator",first:"First",last:"Latest",observations:"Observations"},
  uk:{back:"← Назад до dashboard",title:"Деталі джерела та обсягу даних",subtitle:"Точний регіон, базовий рік, походження та стан отримання для опублікованих значень.",dataset:"Категорія даних",scope:"Обсяг даних",period:"Період",base:"Базовий рік",count:"Перевірених спостережень",sourceTitle:"Офіційне джерело",officialArea:"Офіційне позначення регіону",publisher:"Видавець",retrieved:"Отримано",interpretation:"Примітка щодо інтерпретації",caveat:"CPI є офіційним індикатором зовнішнього цінового тиску, а не фактичними витратами соціального закладу. Національні значення ніколи не підставляються замість регіональних.",series:"Опубліковані ряди",notOfficial:"Не є офіційним ресурсом MHLW, e-Stat або уряду Японії.",available:"Дані доступні",preparing:"Готуються",checked:"Точного регіонального джерела не підтверджено",planned:"Скоро",none:"Для цього обсягу немає опублікованих перевірених спостережень.",sourceVerified:"Офіційне джерело підтверджене, але імпорт публічних даних ще не завершений.",indicator:"Показник",first:"Початок",last:"Останнє",observations:"Спостережень"}
};
const NAMES={
  ja:{"cpi-total":"総合（すべての品目）","cpi-food":"食料","cpi-fuel-light-water":"光熱・水道","cpi-housing":"住居","cpi-transport-communication":"交通・通信"},
  en:{"cpi-total":"All items","cpi-food":"Food","cpi-fuel-light-water":"Fuel, light & water","cpi-housing":"Housing","cpi-transport-communication":"Transport & communication"},
  uk:{"cpi-total":"Загальний CPI","cpi-food":"Продукти","cpi-fuel-light-water":"Енергія та вода","cpi-housing":"Житло","cpi-transport-communication":"Транспорт і зв'язок"}
};
let language=localStorage.getItem("jwr-language")||"ja";
let coverage=[]; let observations=[]; let scope=null;
const $=id=>document.getElementById(id);
const tr=k=>I18N[language]?.[k]||I18N.ja[k]||k;
const indicatorName=c=>NAMES[language]?.[c]||NAMES.en[c]||c;
function scopeName(row){if(!row)return "—"; if(language==="ja")return row.name_ja||row.name_en||row.region; if(language==="uk")return row.name_uk||row.name_en||row.name_ja||row.region; return row.name_en||row.name_ja||row.region;}
function datasetName(row){if(!row)return "—"; if(language==="ja")return row.dataset_name_ja||row.dataset_name_en||row.dataset; if(language==="uk")return row.dataset_name_uk||row.dataset_name_en||row.dataset_name_ja||row.dataset; return row.dataset_name_en||row.dataset_name_ja||row.dataset;}
function statusLabel(s){return s==="available"?tr("available"):s==="preparing"?tr("preparing"):s==="checked-no-match"?tr("checked"):tr("planned");}
async function json(url,fallback){try{const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw new Error(String(r.status));return await r.json();}catch{return fallback;}}
function scopeRows(){const code=scope?.region;return observations.filter(x=>(x.region||x.region_code)===code);}
function renderSeries(){const rows=scopeRows();const grouped=new Map(); for(const row of rows){const code=row.indicator||row.indicator_code; const date=row.period_start||row.period||row.date; if(!code||!date)continue; if(!grouped.has(code))grouped.set(code,[]);grouped.get(code).push(String(date));}
  $("seriesCount").textContent=String(grouped.size);
  if(!grouped.size){$("seriesTable").innerHTML=`<p>${tr("none")}</p>`;return;}
  const body=[...grouped.entries()].sort().map(([code,dates])=>{dates.sort();return `<tr><td>${indicatorName(code)}</td><td><code>${code}</code></td><td>${dates[0].slice(0,7)}</td><td>${dates.at(-1).slice(0,7)}</td><td>${dates.length}</td></tr>`;}).join("");
  $("seriesTable").innerHTML=`<table class="details-table"><thead><tr><th>${tr("indicator")}</th><th>Code</th><th>${tr("first")}</th><th>${tr("last")}</th><th>${tr("observations")}</th></tr></thead><tbody>${body}</tbody></table>`;
}
function render(){document.documentElement.lang=language;document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=tr(el.dataset.i18n));document.querySelectorAll(".lang-pill").forEach(b=>b.classList.toggle("active",b.dataset.lang===language));
  if(!scope){$("scopeTitle").textContent="—";$("scopeStatus").textContent=tr("none");return;}
  $("scopeTitle").textContent=scopeName(scope);$("scopeStatus").textContent=statusLabel(scope.status);$("scopeStatus").className=`details-status ${scope.status||"planned"}`;
  $("datasetValue").textContent=datasetName(scope);$("scopeValue").textContent=`${scopeName(scope)} [${scope.region}]`;$("periodValue").textContent=scope.first_period&&scope.last_period?`${String(scope.first_period).slice(0,7)} → ${String(scope.last_period).slice(0,7)}`:"—";
  const bases=scope.source_base_years?.length?scope.source_base_years.join(", "):(scope.source_base_year||"—");$("baseValue").textContent=String(bases);$("countValue").textContent=String(scope.observation_count||0);$("officialAreaValue").textContent=scope.official_area||"—";$("statsIdValue").textContent=scope.stats_data_id||"—";
  const first=scopeRows().find(x=>x.publisher||x.source_title||x.retrieved_at||x.sha256)||{};$("publisherValue").textContent=first.publisher||"—";$("retrievedValue").textContent=first.actual_as_of||first.retrieved_at||scope.discovered_at||"—";$("shaValue").textContent=first.sha256||"—";
  $("availabilityNote").textContent=scope.status==="preparing"?tr("sourceVerified"):scope.status==="available"?"":tr("none");renderSeries();
}
async function boot(){const code=new URLSearchParams(location.search).get("region")||"JP";[coverage,observations]=await Promise.all([json("./data/coverage.json",[]),json("./data/observations.json",[])]);scope=coverage.find(r=>r.region===code||r.code===code)||null;const v=await json("./version.json",{});$("detailsVersion").textContent=`JWR v${v.version||"—"}`;document.querySelectorAll(".lang-pill").forEach(b=>b.addEventListener("click",()=>{language=b.dataset.lang;localStorage.setItem("jwr-language",language);render();}));render();}
boot();
