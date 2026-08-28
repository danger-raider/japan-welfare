/*
 * Japan Welfare Research public UI v2.4.1.
 *
 * Publication rules:
 * - observations are loaded lazily from Dataset x Region shards;
 * - national values are never substituted for a regional scope;
 * - no-match scopes remain visible so absence of exact coverage is explicit;
 * - every visible series comes from validated public data and traceable source metadata.
 *
 * RAH::AOI
 * Developed by Dmytro Haponiuk / The Heart of Robot Aoi.
 */

const DATASET = "cpi";
const BUILD_VERSION = "2.4.1";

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
    scopeSearch:"地域・都市・コードを検索…", noScopeResults:"一致する地域がありません", country:"全国", prefecture:"都道府県", city:"都市",
    cpiCaveat:"CPIは事業所の実際のコストそのものではありません。外部の価格圧力を示す指標として使用しています。",
    mapTitle:"地域からデータを見る", mapSubtitle:"都道府県・都市を選択し、データの対象範囲と公開状況を確認できます。", allJapan:"全国",
    scopeLabel:"データ範囲", periodLabel:"期間", sourceLabel:"出典", baseLabel:"基準年",
    available:"データ公開中", preparing:"出典確認済み・未インポート", planned:"近日公開予定", checkedNoMatch:"正確なCPIソースなし", selectedRegion:"選択中",
    methodology:"この数字は何を意味するのか",
    methodologyText:"CPIは福祉事業所の実支出ではなく、外部の価格圧力を示すための公式統計です。地域・基準年は出典ごとに明示し、全国値で地域値を代用しません。",
    costPressure:"物価", costPressureSub:"コスト圧力", reimbursement:"報酬", reimbursementSub:"制度の対応", gap:"ギャップ", gapSub:"検証対象",
    provenance:"出典を追跡できます", sourceDetail:"詳細な出典情報を見る",
    footerData:"データについて", footerMethod:"方法論", footerTerms:"用語集", footerHistory:"更新履歴",
    notOfficial:"厚生労働省、e-Stat、日本政府の公式サイトではありません。", details:"詳細を表示",
    noData:"この範囲には公開済みの検証済みデータがありません。", preparingText:"公式データソースは確認済みですが、この地域の検証済み観測値はまだインポートされていません。",
    noExactText:"このデータセットでは、この地理レベルに完全一致する公式CPI系列が確認されていません。都市または広域系列が存在する場合がありますが、ここでは代用しません。",
    childScopes:"関連する地域範囲", observations:"検証済み観測値", version:"バージョン",
    periodSummary:"選択期間の要約", startValue:"開始", endValue:"終了", change:"変化", minimum:"最小", maximum:"最大", observationsShort:"観測数", indexPoints:"指数ポイント",
    loading:"データを読み込み中…", dataSnapshot:"データスナップショット",
    costEvidenceTitle:"選択指標のコンテキスト", costEvidenceSubtitle:"選択したCPI分類に関連する公式小売価格と最低賃金を、同じ選択期間で比較します。短い系列は部分カバレッジとして明示します。",
    minimumWage:"地域別最低賃金", ricePrice:"コシヒカリ 5kg", rentPrice:"民営家賃 3.3㎡", electricityPrice:"電気代 402kWh/月", gasolinePrice:"ガソリン 1L", evidenceScope:"適用範囲",
    capitalCityEvidence:"都道府県庁所在市の価格", parentPrefectureEvidence:"都道府県最低賃金", noCostEvidence:"この選択期間で利用できる追加指標はありません。", relatedScope:"直接関連する範囲",
    partialCoverage:"部分的な期間", selectedPeriod:"選択期間", availablePeriod:"利用可能期間",
    minimumWageExplain:"法定の地域別最低賃金（時間額）です。平均賃金でも福祉職員の賃金でもありません。", weightedWageExplain:"都道府県別最低賃金の全国加重平均です。全国一律の最低賃金ではありません。", fiscalYear:"年度", linkedTo:"対応するCPI分類", labourContext:"労働コストの参考", noExactPrefWithCity:"都道府県CPIなし · 県庁所在地の都市データあり", electricityComparable:"3511「電気代」は2025年1月に調査仕様が変わったため、比較可能性を守るため2025年以降のみ表示します（現行仕様: 月402kWh）。", indicatorInfo:"この指標について", dataCoverageTitle:"データカバレッジ", retailPrices:"小売価格", welfareReimbursement:"福祉報酬", welfareRules:"制度・加算ルール", exactSeries:"完全一致の系列", parentPrefCoverage:"親都道府県の値", capitalCityCoverage:"県庁所在地の価格コンテキスト", cityCoverage:"都市価格", notConnectedYet:"未接続", noCoverage:"この範囲ではデータなし", contextFor:"コンテキスト"
  },
  en: {
    title:"Japan disability welfare:<br>reimbursement and cost pressure",
    subtitle:"We compare published government statistics and policy materials with traceable provenance.",
    aoiLine1:"Small improvements, accumulated,", aoiLine2:"can gently change the future.", kaizen:"better, every day.",
    chartTitle:"CPI trend", display:"Display", fromYear:"From", toYear:"To", all:"All indicators", scopeSelector:"Data scope",
    scopeSearch:"Search region, city or code…", noScopeResults:"No matching region", country:"Country", prefecture:"Prefecture", city:"City",
    cpiCaveat:"CPI is not a provider's actual operating cost. It is used here as an indicator of external price pressure.",
    mapTitle:"Explore by region", mapSubtitle:"Choose a prefecture or city to inspect the exact data scope and publication status.", allJapan:"All Japan",
    scopeLabel:"Data scope", periodLabel:"Period", sourceLabel:"Source", baseLabel:"Base year",
    available:"Data available", preparing:"Source verified · data not imported", planned:"Coming soon", checkedNoMatch:"No exact CPI source", selectedRegion:"Selected region",
    methodology:"What do these numbers mean?",
    methodologyText:"CPI is an official indicator of external price pressure, not a welfare provider's actual expenses. Geographic scope and base year are shown explicitly; national values are never substituted for regional values.",
    costPressure:"Prices", costPressureSub:"cost pressure", reimbursement:"Reimbursement", reimbursementSub:"policy response", gap:"Gap", gapSub:"research target",
    provenance:"Traceable provenance", sourceDetail:"View detailed source information",
    footerData:"About the data", footerMethod:"Methodology", footerTerms:"Glossary", footerHistory:"Update history",
    notOfficial:"Not affiliated with MHLW, e-Stat or the Government of Japan.", details:"Open details",
    noData:"No validated public observations exist for this scope.", preparingText:"An official source is verified, but validated observations for this scope have not been imported yet.",
    noExactText:"No official CPI series matching this exact geographic level has been verified. A city or broader-area series may exist, but it is not substituted here.",
    childScopes:"Related regional scopes", observations:"validated observations", version:"Version",
    periodSummary:"Selected-period summary", startValue:"Start", endValue:"End", change:"Change", minimum:"Minimum", maximum:"Maximum", observationsShort:"Observations", indexPoints:"index points",
    loading:"Loading data…", dataSnapshot:"Data snapshot",
    costEvidenceTitle:"Context for the selected indicator", costEvidenceSubtitle:"Related official retail prices and the regional minimum wage are compared over the same selected period. Shorter source histories are marked as partial coverage.",
    minimumWage:"Regional minimum wage", ricePrice:"Koshihikari rice, 5 kg", rentPrice:"Private rent, 3.3 m²", electricityPrice:"Electricity, 402 kWh/month", gasolinePrice:"Gasoline, 1 L", evidenceScope:"Applies to",
    capitalCityEvidence:"Prefectural-capital city price", parentPrefectureEvidence:"Prefectural minimum wage", noCostEvidence:"No additional indicators are available inside this selected period.", relatedScope:"Directly related scope",
    partialCoverage:"Partial period", selectedPeriod:"Selected period", availablePeriod:"Available period",
    minimumWageExplain:"Statutory regional minimum hourly wage. It is neither the average wage nor the wage of welfare workers.", weightedWageExplain:"Population/worker-weighted national average of prefectural minimum wages. It is not one national statutory minimum wage.", fiscalYear:"FY", linkedTo:"Linked CPI category", labourContext:"Labour-cost context", noExactPrefWithCity:"No exact prefecture CPI · capital-city data available", electricityComparable:"The official 3511 electricity specification changed in January 2025, so JWR shows this evidence from 2025 onward only (current specification: 402 kWh/month).", indicatorInfo:"About this indicator", dataCoverageTitle:"Data coverage", retailPrices:"Retail prices", welfareReimbursement:"Welfare reimbursement", welfareRules:"Policy & add-on rules", exactSeries:"Exact series", parentPrefCoverage:"Parent-prefecture value", capitalCityCoverage:"Prefectural-capital price context", cityCoverage:"City prices", notConnectedYet:"Not connected yet", noCoverage:"No data for this scope", contextFor:"Context"
  },
  uk: {
    title:"Соціальні послуги Японії:<br>компенсації та тиск витрат",
    subtitle:"Порівнюємо державну статистику та нормативні матеріали зі збереженням походження кожного значення.",
    aoiLine1:"Малі покращення, накопичуючись,", aoiLine2:"можуть м'яко змінювати майбутнє.", kaizen:"щодня краще.",
    chartTitle:"Динаміка CPI", display:"Показувати", fromYear:"Від", toYear:"До", all:"Усі показники", scopeSelector:"Обсяг даних",
    scopeSearch:"Пошук регіону, міста або коду…", noScopeResults:"Нічого не знайдено", country:"Країна", prefecture:"Префектура", city:"Місто",
    cpiCaveat:"CPI не є реальними витратами конкретного закладу. Тут це показник зовнішнього цінового тиску.",
    mapTitle:"Перегляд за регіоном", mapSubtitle:"Оберіть префектуру або місто, щоб побачити точний обсяг даних і статус публікації.", allJapan:"Вся Японія",
    scopeLabel:"Обсяг даних", periodLabel:"Період", sourceLabel:"Джерело", baseLabel:"Базовий рік",
    available:"Дані доступні", preparing:"Джерело підтверджено · дані не імпортовані", planned:"Скоро", checkedNoMatch:"Немає точного CPI", selectedRegion:"Вибраний регіон",
    methodology:"Що означають ці цифри",
    methodologyText:"CPI є офіційним індикатором зовнішнього цінового тиску, а не фактичними витратами соціального закладу. Географічний рівень і базовий рік показуються явно; національні значення ніколи не підставляються замість регіональних.",
    costPressure:"Ціни", costPressureSub:"тиск витрат", reimbursement:"Компенсації", reimbursementSub:"реакція системи", gap:"Розрив", gapSub:"предмет аналізу",
    provenance:"Походження даних", sourceDetail:"Детальна інформація про джерела",
    footerData:"Про дані", footerMethod:"Методологія", footerTerms:"Глосарій", footerHistory:"Історія оновлень",
    notOfficial:"Не є офіційним ресурсом MHLW, e-Stat або уряду Японії.", details:"Відкрити деталі",
    noData:"Для цього обсягу ще немає опублікованих перевірених спостережень.", preparingText:"Офіційне джерело підтверджене, але перевірені спостереження для цього регіону ще не імпортовані.",
    noExactText:"Для цього географічного рівня не підтверджено офіційний CPI-ряд, що точно йому відповідає. Може існувати ряд для міста або ширшого регіону, але ми його тут не підставляємо.",
    childScopes:"Пов'язані регіональні обсяги", observations:"перевірених спостережень", version:"Версія",
    periodSummary:"Підсумок вибраного періоду", startValue:"Початок", endValue:"Кінець", change:"Зміна", minimum:"Мінімум", maximum:"Максимум", observationsShort:"Спостережень", indexPoints:"пунктів індексу",
    loading:"Завантаження даних…", dataSnapshot:"Зріз даних",
    costEvidenceTitle:"Контекст вибраного показника", costEvidenceSubtitle:"Пов’язані офіційні роздрібні ціни та регіональна мінімальна зарплата порівнюються в тому самому вибраному періоді. Коротші ряди позначаємо як часткове покриття.",
    minimumWage:"Регіональна мінімальна зарплата", ricePrice:"Рис Koshihikari, 5 кг", rentPrice:"Приватна оренда, 3,3 м²", electricityPrice:"Електроенергія, 402 кВт·год/міс", gasolinePrice:"Бензин, 1 л", evidenceScope:"Обсяг застосування",
    capitalCityEvidence:"Ціна у столиці префектури", parentPrefectureEvidence:"Мінімальна зарплата префектури", noCostEvidence:"У вибраному періоді немає додаткових імпортованих показників.", relatedScope:"Безпосередньо пов’язаний обсяг",
    partialCoverage:"Частковий період", selectedPeriod:"Вибраний період", availablePeriod:"Доступний період",
    minimumWageExplain:"Законодавчо встановлена регіональна мінімальна погодинна оплата. Це не середня зарплата і не зарплата працівників соціальної сфери.", weightedWageExplain:"Зважене середнє регіональних мінімальних ставок по Японії. Це не єдина загальнонаціональна мінімальна ставка.", fiscalYear:"FY", linkedTo:"Пов’язано з категорією CPI", labourContext:"Контекст вартості праці", noExactPrefWithCity:"Немає точного CPI префектури · є дані столиці префектури", electricityComparable:"Офіційна специфікація 3511 «Електроенергія» змінилася у січні 2025 року, тому для коректного порівняння JWR показує цей ряд лише з 2025 року (поточна специфікація: 402 кВт·год/міс).", indicatorInfo:"Про цей показник", dataCoverageTitle:"Покриття даними", retailPrices:"Роздрібні ціни", welfareReimbursement:"Компенсації welfare-сервісів", welfareRules:"Правила, add-ons і staffing", exactSeries:"Точний ряд", parentPrefCoverage:"Значення батьківської префектури", capitalCityCoverage:"Ціновий контекст столиці префектури", cityCoverage:"Міські ціни", notConnectedYet:"Ще не підключено", noCoverage:"Для цього scope даних немає", contextFor:"Контекст"
  }
};

Object.assign(I18N.ja,{navDashboard:"ダッシュボード",navData:"データ",navMethod:"方法論",navGlossary:"用語集",navHistory:"更新履歴",navStudio:"スタジオ ↗"});
Object.assign(I18N.en,{navDashboard:"Dashboard",navData:"Data",navMethod:"Methodology",navGlossary:"Glossary",navHistory:"History",navStudio:"Studio ↗"});
Object.assign(I18N.uk,{navDashboard:"Dashboard",navData:"Дані",navMethod:"Методологія",navGlossary:"Глосарій",navHistory:"Історія",navStudio:"Студія ↗"});

Object.assign(I18N.ja,{
  policyKicker:"MHLW POLICY × COST PRESSURE",policyComparisonTitle:"価格圧力と厚労省の全体改定",policyComparisonSubtitle:"Gap Proxy は選択地域の総合CPIだけを、同じ利用可能期間の厚労省全国ベンチマークと比較します。個別CPI分類を報酬と直接対応させません。",nationalPolicy:"全国ベンチマーク · 地域によらず共通",cpiPressureMetric:"総合CPIの変化",reimbursementMetric:"厚労省 全体改定ベンチマーク",gapProxyMetric:"価格圧力ギャップ（参考）",aboutGapProxy:"この指標について",gapProxyHelp:"選択地域の総合CPIの変化率から、同期間の厚労省全国ベンチマークの変化率を差し引きます。個別の食料・住居などのCPI分類は Gap Proxy に使いません。プラスは総合的な価格圧力の伸びが速かったことを示します。事業所の赤字・損失ではありません。",percentagePointHelp:"pt = パーセントポイント。例: 3.9% − 1.8% = 2.1 pt。",nationalBenchmarkHelp:"日本全国で共通です。制度全体の公表改定率であり、都市別・サービス別の支払単価ではありません。",
  policyDetailsKicker:"MHLW REIMBURSEMENT STRUCTURE",policyDetailsTitle:"障害福祉サービスの報酬構造",policyDetailsSubtitle:"全国ベンチマークとは別に、就労系4サービスの現行基本報酬表と主要な加算・減算を表示します。",currentPolicy2026:"現行構造 · FY2026",revisionHistoryTitle:"全体改定率の履歴",revisionHistoryExplain:"全体改定率は制度全体の変化を示す見出し値です。個別事業所の収入増減を保証するものではありません。",serviceReferenceTitle:"サービス別の現行基本報酬",serviceLabel:"サービス",feeCategoryLabel:"報酬区分",capacityLabel:"定員",keyRulesTitle:"主な加算・減算",keyRulesCaveat:"請求サービスコードの全件一覧ではなく、構造理解に重要な規則を掲載しています。",unitsCaveat:"厚労省の「単位」は円ではありません。実際の金額は地域区分・サービス別の1単位単価、加算・減算、実際の提供量などで決まります。JWRは未検証の地域換算を代入しません。",conditionLabel:"条件",unitsLabel:"単位数",sourceLabelShort:"公式出典",allFeeCategories:"すべて",policyNoData:"報酬制度データはまだインポートされていません。",policyCommonPeriod:"共通比較期間",policyPriceFaster:"選択した価格指標の伸びが、厚労省の全国ベンチマークを上回っています。",policyReimbursementFaster:"厚労省の全国ベンチマークの伸びが、選択した価格指標を上回っています。",policyNear:"選択期間では両者の変化率は近い水準です。",referenceIndexNote:"全国ベンチマークは厚労省公表の全体改定率を累積した分析用参照指数で、個別サービスの支払単価ではありません。",noServiceRates:"このサービスの現行参照表はインポートされていません。",visitCount:"閲覧数",visitCount30d:"過去30日の訪問",analyticsSynced:"最終同期"
});
Object.assign(I18N.en,{
  policyKicker:"MHLW POLICY × COST PRESSURE",policyComparisonTitle:"Price pressure vs MHLW system-wide revisions",policyComparisonSubtitle:"The Gap Proxy compares only General CPI for the selected region with the national MHLW benchmark over the same available period. Individual CPI categories are not treated as reimbursement categories.",nationalPolicy:"National benchmark · same across Japan",cpiPressureMetric:"General CPI change",reimbursementMetric:"MHLW system-wide revision benchmark",gapProxyMetric:"Indicative price-pressure gap",aboutGapProxy:"About this indicator",gapProxyHelp:"General CPI percentage change for the selected region minus the national MHLW benchmark change over the same period. Food, housing and other CPI categories are not used in the Gap Proxy. A positive value means broad price pressure rose faster. It is not a provider deficit or loss.",percentagePointHelp:"pp = percentage points. Example: 3.9% − 1.8% = 2.1 pp.",nationalBenchmarkHelp:"The same across Japan: these are published system-wide headline revisions, not a city-specific or service-specific payable tariff.",
  policyDetailsKicker:"MHLW REIMBURSEMENT STRUCTURE",policyDetailsTitle:"How MHLW welfare reimbursement is structured",policyDetailsSubtitle:"Separate from the national benchmark, JWR shows current base-fee tables for four employment-support services plus selected important add-ons and reductions.",currentPolicy2026:"Current structure · FY2026",revisionHistoryTitle:"System-wide revision history",revisionHistoryExplain:"Headline revision percentages describe the system as a whole. They do not guarantee the same revenue change for every provider.",serviceReferenceTitle:"Current base-fee structure by service",serviceLabel:"Service",feeCategoryLabel:"Fee category",capacityLabel:"Capacity",keyRulesTitle:"Key add-ons / reductions",keyRulesCaveat:"This is not the complete billing-code catalogue. It shows rules useful for understanding the structure.",unitsCaveat:"MHLW “units” are not yen. Actual payment depends on the official regional/service unit price, add-ons, reductions and actual service volume. JWR does not invent an unverified regional conversion.",conditionLabel:"Condition",unitsLabel:"Units",sourceLabelShort:"Official source",allFeeCategories:"All",policyNoData:"Reimbursement policy data have not been imported yet.",policyCommonPeriod:"Common comparison period",policyPriceFaster:"The selected price indicator rose faster than the national MHLW benchmark.",policyReimbursementFaster:"The national MHLW benchmark rose faster than the selected price indicator.",policyNear:"The two reference changes are close over the selected period.",referenceIndexNote:"The national benchmark is an analytical index compounded from MHLW headline system-wide revision rates, not a service-specific payable tariff.",noServiceRates:"No current reference table is imported for this service.",visitCount:"Views",visitCount30d:"Visits · 30 days",analyticsSynced:"Last synced"
});
Object.assign(I18N.uk,{
  policyKicker:"MHLW POLICY × COST PRESSURE",policyComparisonTitle:"Ціновий тиск і загальносистемні перегляди MHLW",policyComparisonSubtitle:"Gap Proxy порівнює лише загальний CPI вибраного регіону з національним орієнтиром MHLW на тому самому доступному проміжку. Окремі категорії CPI не трактуються як категорії reimbursement.",nationalPolicy:"Національний benchmark · однаковий для всієї Японії",cpiPressureMetric:"Зміна загального CPI",reimbursementMetric:"Загальносистемний орієнтир MHLW",gapProxyMetric:"Орієнтовний розрив цінового тиску",aboutGapProxy:"Про цей показник",gapProxyHelp:"Зміна загального CPI вибраного регіону мінус зміна національного орієнтира MHLW за той самий період. Food, Housing та інші окремі категорії CPI у Gap Proxy не використовуються. Додатне значення означає, що загальний ціновий тиск зростав швидше. Це не дефіцит або збиток закладу.",percentagePointHelp:"в.п. = відсоткові пункти. Наприклад, 3,9% − 1,8% = 2,1 в.п.",nationalBenchmarkHelp:"Один для всієї Японії: це опубліковані headline-перегляди системи, а не тариф конкретного міста чи конкретної послуги.",
  policyDetailsKicker:"MHLW REIMBURSEMENT STRUCTURE",policyDetailsTitle:"Як влаштовані welfare-тарифи MHLW",policyDetailsSubtitle:"Окремо від національного benchmark показуємо чинні базові таблиці для чотирьох employment-support services, а також ключові надбавки та зниження.",currentPolicy2026:"Чинна структура · FY2026",revisionHistoryTitle:"Історія системних переглядів",revisionHistoryExplain:"Headline-відсотки описують зміну системи в цілому. Вони не гарантують однакову зміну доходу кожного provider.",serviceReferenceTitle:"Чинна структура тарифів за послугою",serviceLabel:"Послуга",feeCategoryLabel:"Категорія тарифу",capacityLabel:"Місткість",keyRulesTitle:"Ключові надбавки / зниження",keyRulesCaveat:"Це не повний billing-code catalog. Показані правила, важливі для розуміння структури.",unitsCaveat:"MHLW «units» не є єнами. Фактична сума залежить від офіційної регіональної/сервісної вартості одиниці, add-ons, reductions та реального обсягу послуг. JWR не підставляє неперевірену регіональну конверсію.",conditionLabel:"Умова",unitsLabel:"Одиниці",sourceLabelShort:"Офіційне джерело",allFeeCategories:"Усі",policyNoData:"Дані про reimbursement policy ще не імпортовано.",policyCommonPeriod:"Спільний період порівняння",policyPriceFaster:"Вибраний ціновий показник зростав швидше за національний орієнтир MHLW.",policyReimbursementFaster:"Національний орієнтир MHLW зростав швидше за вибраний ціновий показник.",policyNear:"На вибраному проміжку темпи зміни двох довідкових показників близькі.",referenceIndexNote:"Національний benchmark є аналітичним індексом, складеним з опублікованих MHLW загальносистемних ставок перегляду. Це не тариф конкретної послуги.",noServiceRates:"Для цієї послуги чинну довідкову таблицю не імпортовано.",visitCount:"Переглядів",visitCount30d:"Відвідування · 30 днів",analyticsSynced:"Остання синхронізація"
});


Object.assign(I18N.ja,{
  addonEconomicsKicker:"MHLW ADD-ONS × RELATED COST PRESSURE",addonEconomicsTitle:"加算 × 関連コスト圧力",addonEconomicsSubtitle:"加算の現行単位数・算定要件と、選択地域・期間における関連する公的価格指標を並べて確認します。",addonEconomicsService:"最初のケース · 就労継続支援B型",addonEconomicsCaveat:"研究上の比較であり、事業所の損益計算ではありません。MHLWの単位は円ではなく、関連CPI・価格は個別事業所の実コストそのものではありません。",
  addonCurrent:"現行加算",addonHistory:"単位数の推移",addonRequirements:"主な算定要件",addonRelatedPressure:"関連コスト圧力",addonCpiEvidence:"関連CPI",addonRetailEvidence:"関連小売価格",addonNoExactCpi:"選択地域の正確な該当CPI系列はありません",addonNoRetail:"対応する都市小売価格は選択期間で利用できません",addonSource:"厚労省公式資料",addonValidThrough:"適用期限",addonSelectedPeriod:"選択期間",addonUnchanged:"選択期間で確認できる加算単位は据え置き",addonUnitsNotYen:"単位数と価格変化率は直接差し引きしません。",
  addonCpiFood:"食料CPI",addonCpiTransport:"交通・通信CPI",addonRice:"コシヒカリ米 5kg",addonGasoline:"ガソリン 1L",addonPartial:"利用可能期間のみ",addonHistoryKnown:"公式資料で確認できた主な節目",addonHistorySource:"改定履歴資料"
});
Object.assign(I18N.en,{
  addonEconomicsKicker:"MHLW ADD-ONS × RELATED COST PRESSURE",addonEconomicsTitle:"Add-on reimbursement × related cost pressure",addonEconomicsSubtitle:"Compare current add-on units and eligibility requirements with related official price indicators for the selected scope and period.",addonEconomicsService:"First cases · Employment Support Type B",addonEconomicsCaveat:"This is a research comparison, not provider profit/loss accounting. MHLW units are not yen, and related CPI/prices are not the actual costs of a specific provider.",
  addonCurrent:"Current add-on",addonHistory:"Unit history",addonRequirements:"Key eligibility requirements",addonRelatedPressure:"Related cost pressure",addonCpiEvidence:"Related CPI",addonRetailEvidence:"Related retail price",addonNoExactCpi:"No exact matching CPI series is available for the selected geography",addonNoRetail:"No matching city retail-price evidence is available in the selected period",addonSource:"Official MHLW source",addonValidThrough:"Valid through",addonSelectedPeriod:"Selected period",addonUnchanged:"The verified add-on unit reference is unchanged over the selected period",addonUnitsNotYen:"Units and price percentages are not subtracted from each other.",
  addonCpiFood:"Food CPI",addonCpiTransport:"Transport & communication CPI",addonRice:"Koshihikari rice 5 kg",addonGasoline:"Gasoline 1 L",addonPartial:"Available period only",addonHistoryKnown:"Key milestones verified in official materials",addonHistorySource:"Revision history source"
});
Object.assign(I18N.uk,{
  addonEconomicsKicker:"MHLW ADD-ONS × RELATED COST PRESSURE",addonEconomicsTitle:"Надбавки MHLW × пов’язані витрати",addonEconomicsSubtitle:"Порівнюємо чинні одиниці та вимоги до надбавок із пов’язаними офіційними показниками цінового тиску за вибраним регіоном і періодом.",addonEconomicsService:"Перші кейси · Employment Support Type B",addonEconomicsCaveat:"Це дослідницьке зіставлення, а не розрахунок прибутку/збитку закладу. MHLW units не є єнами, а пов’язані CPI/ціни не дорівнюють фактичним витратам конкретного provider.",
  addonCurrent:"Чинна надбавка",addonHistory:"Історія одиниць",addonRequirements:"Ключові вимоги",addonRelatedPressure:"Пов’язаний ціновий тиск",addonCpiEvidence:"Пов’язаний CPI",addonRetailEvidence:"Пов’язана роздрібна ціна",addonNoExactCpi:"Для вибраної географії немає точного відповідного CPI-ряду",addonNoRetail:"Для вибраного періоду немає відповідної міської роздрібної ціни",addonSource:"Офіційне джерело MHLW",addonValidThrough:"Чинне до",addonSelectedPeriod:"Вибраний період",addonUnchanged:"Перевірена кількість одиниць надбавки в межах вибраного періоду не змінювалася",addonUnitsNotYen:"Одиниці та відсотки зміни цін не віднімаються один від одного.",
  addonCpiFood:"CPI продуктів",addonCpiTransport:"CPI транспорту і зв’язку",addonRice:"Рис Koshihikari 5 кг",addonGasoline:"Бензин 1 л",addonPartial:"Лише доступний період",addonHistoryKnown:"Ключові етапи, підтверджені офіційними матеріалами",addonHistorySource:"Джерело історії переглядів"
});

let language = localStorage.getItem("jwr-language") || "ja";
let coverage = [];
let catalog = [];
let prefectures = [];
let currentObservations = [];
let productVersion = BUILD_VERSION;
let snapshotId = "—";
let policyData = {};
let analyticsConfig = {enabled:false};
let addonRenderSerial = 0;
const scopeCache = new Map();
const datasetScopeCache = new Map();
const rangeByScope = new Map();
let selectedScope = localStorage.getItem("jwr-selected-scope") || "JP";
let panelScope = selectedScope;
let chart = null;
let mapInstance = null;
let prefectureMarkers = new Map();
let cityMarkers = new Map();
let scopeLoadSerial = 0;
let evidenceRenderSerial = 0;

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

function coverageRows() { return coverage.filter(row => row.dataset === DATASET); }
function coverageFor(code) { return coverageRows().find(row => row.region === code || row.code === code) || null; }
function catalogFor(code) { return catalog.find(row => row.dataset === DATASET && row.region === code) || null; }
function catalogEntry(dataset, code) { return catalog.find(row => row.dataset === dataset && row.region === code) || null; }

function publicScopes() {
  const rows = coverageRows().filter(row => ["available", "preparing", "checked-no-match"].includes(row.status));
  const byCode = new Map(rows.map(row => [row.region, row]));
  if (!byCode.has("JP")) byCode.set("JP", {region:"JP", code:"JP", level:"country", name_ja:"全国", name_en:"Japan", name_uk:"Японія", status:"available"});
  const order = {country:0, prefecture:1, city:2};
  return [...byCode.values()].sort((a,b) =>
    (order[a.level] ?? 9) - (order[b.level] ?? 9) ||
    String(a.prefecture_code || "").localeCompare(String(b.prefecture_code || "")) ||
    String(a.region).localeCompare(String(b.region))
  );
}

function localizedName(row) {
  if (!row) return "—";
  if (language === "ja") return row.name_ja || row.name_en || row.region || row.code;
  if (language === "uk") return row.name_uk || row.name_en || row.name_ja || row.region || row.code;
  return row.name_en || row.name_ja || row.region || row.code;
}

function scopeName(code) {
  let row = coverageFor(code) || publicScopes().find(item => item.region === code);
  if (!row && /^JP-\d{2}$/.test(code)) {
    const pref = prefectures.find(item => String(item.code).padStart(2,"0") === code.slice(3));
    if (pref) row = pref;
  }
  return row ? localizedName(row) : code;
}

function parentRow(row) {
  if (!row || row.level !== "city") return null;
  const parentCode = row.parent || (row.prefecture_code ? `JP-${String(row.prefecture_code).padStart(2,"0")}` : null);
  return parentCode ? coverageFor(parentCode) : null;
}

function scopeDisplayName(code) {
  const row = coverageFor(code);
  if (!row || row.level !== "city") return scopeName(code);
  const parent = parentRow(row);
  return parent ? `${scopeName(code)}, ${localizedName(parent)}` : scopeName(code);
}

function scopeTypeLabel(row) {
  if (row?.level === "city") return tr("city");
  if (row?.level === "prefecture") return tr("prefecture");
  return tr("country");
}

function statusLabel(status) {
  if (status === "available") return tr("available");
  if (status === "preparing") return tr("preparing");
  if (status === "checked-no-match") return tr("checkedNoMatch");
  return tr("planned");
}

function scopeStatusDetail(row) {
  if (row?.status === "checked-no-match" && row?.level === "prefecture") {
    const city = coverageRows().find(item => item.level === "city" && item.status === "available" && (item.parent === row.region || `JP-${String(item.prefecture_code || "").padStart(2,"0")}` === row.region));
    if (city) return tr("noExactPrefWithCity");
  }
  return statusLabel(row?.status);
}

function statusClass(status) {
  return ["available","preparing","checked-no-match"].includes(status) ? status : "planned";
}

function searchableText(row) {
  const parent = parentRow(row);
  return [row.region,row.code,row.municipality_code,row.prefecture_code,row.name_ja,row.name_en,row.name_uk,parent?.name_ja,parent?.name_en,parent?.name_uk]
    .filter(Boolean).join(" ").toLocaleLowerCase();
}

function makeScopeOption(row, depth = 0) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `scope-option scope-depth-${depth} ${row.region === selectedScope ? "selected" : ""}`;
  button.dataset.region = row.region;

  const dot = document.createElement("i");
  dot.className = `scope-status-dot ${statusClass(row.status)}`;
  const copy = document.createElement("span");
  copy.className = "scope-option-copy";
  const name = document.createElement("strong");
  name.textContent = localizedName(row);
  const meta = document.createElement("small");
  meta.textContent = `${scopeTypeLabel(row)} · ${scopeStatusDetail(row)}`;
  copy.append(name, meta);
  const code = document.createElement("code");
  code.textContent = row.level === "city" && row.municipality_code ? row.municipality_code : row.region;
  button.append(dot, copy, code);
  button.addEventListener("click", () => { closeScopePicker(); void setSelectedScope(row.region, true); });
  return button;
}

function buildScopePickerList(query = "") {
  const host = $("scopeOptions");
  if (!host) return;
  host.innerHTML = "";
  const q = query.trim().toLocaleLowerCase();
  const scopes = publicScopes();
  const japan = scopes.find(row => row.region === "JP");
  const prefs = scopes.filter(row => row.level === "prefecture");
  const cities = scopes.filter(row => row.level === "city");
  let visible = 0;

  if (japan && (!q || searchableText(japan).includes(q))) {
    const countryGroup = document.createElement("div");
    countryGroup.className = "scope-group scope-country-group";
    countryGroup.append(makeScopeOption(japan));
    host.append(countryGroup);
    visible++;
  }

  const prefCodes = new Set([
    ...prefs.map(row => row.region),
    ...cities.map(row => row.parent || (row.prefecture_code ? `JP-${String(row.prefecture_code).padStart(2,"0")}` : null)).filter(Boolean)
  ]);

  [...prefCodes].sort().forEach(prefCode => {
    const pref = prefs.find(row => row.region === prefCode) || coverageFor(prefCode);
    const children = cities.filter(row => (row.parent || `JP-${String(row.prefecture_code || "").padStart(2,"0")}`) === prefCode);
    const prefMatch = pref && (!q || searchableText(pref).includes(q));
    const matchingChildren = children.filter(row => !q || searchableText(row).includes(q));
    if (!prefMatch && !matchingChildren.length) return;

    const group = document.createElement("section");
    group.className = "scope-group";
    const heading = document.createElement("div");
    heading.className = "scope-group-heading";
    const headingName = pref ? localizedName(pref) : prefCode;
    heading.textContent = `${headingName} · ${prefCode}`;
    group.append(heading);
    if (pref && prefMatch) { group.append(makeScopeOption(pref, 0)); visible++; }
    matchingChildren.forEach(city => { group.append(makeScopeOption(city, 1)); visible++; });
    host.append(group);
  });

  if (!visible) {
    const empty = document.createElement("div");
    empty.className = "scope-empty";
    empty.textContent = tr("noScopeResults");
    host.append(empty);
  }
}

function updateScopePickerButton() {
  const row = coverageFor(selectedScope) || publicScopes().find(item => item.region === selectedScope);
  if (!row || !$("scopePickerButton")) return;
  $("scopePickerName").textContent = scopeDisplayName(selectedScope);
  $("scopePickerStatus").textContent = `${scopeTypeLabel(row)} · ${scopeStatusDetail(row)}`;
  $("scopePickerDot").className = `scope-status-dot ${statusClass(row.status)}`;
}

function openScopePicker() {
  $("scopePickerMenu").hidden = false;
  $("scopePickerButton").setAttribute("aria-expanded","true");
  $("scopeSearch").value = "";
  buildScopePickerList();
  requestAnimationFrame(() => $("scopeSearch").focus());
}
function closeScopePicker() {
  if (!$("scopePickerMenu")) return;
  $("scopePickerMenu").hidden = true;
  $("scopePickerButton").setAttribute("aria-expanded","false");
}
function toggleScopePicker() { $("scopePickerMenu").hidden ? openScopePicker() : closeScopePicker(); }

async function loadScopeObservations(code) {
  if (scopeCache.has(code)) return scopeCache.get(code);
  const entry = catalogFor(code);
  if (!entry || entry.status !== "available" || !entry.series_file) {
    scopeCache.set(code, []);
    return [];
  }
  const payload = await loadJson(`./data/${entry.series_file}`, {observations:[]});
  const raw = Array.isArray(payload) ? payload : (payload.observations || []);
  const rows = raw.map(normalizeObservation)
    .filter(row => row.indicator && row.date && Number.isFinite(row.value) && (!row.quality_flag || ["official","validated"].includes(row.quality_flag)));
  scopeCache.set(code, rows);
  return rows;
}

async function loadDatasetObservations(dataset, code) {
  const key=`${dataset}|${code}`;
  if (datasetScopeCache.has(key)) return datasetScopeCache.get(key);
  const entry=catalogEntry(dataset,code);
  if(!entry || entry.status!=="available" || !entry.series_file){datasetScopeCache.set(key,[]);return [];}
  const payload=await loadJson(`./data/${entry.series_file}`,{observations:[]});
  const raw=Array.isArray(payload)?payload:(payload.observations||[]);
  const rows=raw.map(normalizeObservation).filter(row=>row.indicator&&row.date&&Number.isFinite(row.value)&&(!row.quality_flag||["official","validated"].includes(row.quality_flag)));
  datasetScopeCache.set(key,rows);return rows;
}

function costEvidenceTargets(){
  const scope=coverageFor(selectedScope)||publicScopes().find(row=>row.region===selectedScope);
  if(!scope)return {wage:null,retail:null,retailKind:null};
  if(scope.level==="country")return {wage:"JP",retail:null,retailKind:null};
  if(scope.level==="city"){
    const pref=scope.parent||(scope.prefecture_code?`JP-${String(scope.prefecture_code).padStart(2,"0")}`:null);
    return {wage:pref,retail:scope.region,retailKind:"city"};
  }
  const city=publicScopes().find(row=>row.level==="city"&&(row.parent===scope.region||`JP-${String(row.prefecture_code||"").padStart(2,"0")}`===scope.region));
  return {wage:scope.region,retail:city?.region||null,retailKind:city?"capital":null};
}

function costEvidenceSlice(rows,indicator){
  const from=$('fromYearSelect').value,to=$('toYearSelect').value;
  const all=rows.filter(row=>row.indicator===indicator).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  if(!all.length)return {series:[],from,to,partial:false};
  const series=all.filter(row=>{const year=String(row.date).slice(0,4);return (!from||year>=from)&&(!to||year<=to);});
  if(!series.length)return {series:[],from,to,partial:false};
  const actualFrom=String(series[0].date).slice(0,4),actualTo=String(series.at(-1).date).slice(0,4);
  return {series,from,to,actualFrom,actualTo,partial:Boolean((from&&actualFrom>from)||(to&&actualTo<to))};
}
function formatYen(value,unit){
  const rounded=Math.round(Number(value));
  if(unit==="JPY/hour")return `¥${rounded.toLocaleString()} / h`;
  if(unit==="JPY/5kg")return `¥${rounded.toLocaleString()} / 5kg`;
  if(unit==="JPY/L")return `¥${rounded.toLocaleString()} / L`;
  if(unit==="JPY/3.3m2-month")return `¥${rounded.toLocaleString()} / 3.3m²`;
  if(unit==="JPY/month-402kWh")return `¥${rounded.toLocaleString()} / 402kWh`;
  return `¥${rounded.toLocaleString()}`;
}
function evidencePeriodLabel(row,indicator){
  const year=String(row.date).slice(0,4);
  if(indicator.startsWith("minimum-wage"))return `${tr("fiscalYear")}${year}`;
  return String(row.date).slice(0,7);
}
function evidenceConfigForSelection(selected){
  const retail=[
    {cpi:'cpi-food', indicator:'retail-rice-koshihikari', title:tr('ricePrice')},
    {cpi:'cpi-housing', indicator:'retail-private-rent', title:tr('rentPrice')},
    {cpi:'cpi-fuel-light-water', indicator:'retail-electricity', title:tr('electricityPrice'), explanation:tr('electricityComparable')},
    {cpi:'cpi-transport-communication', indicator:'retail-gasoline', title:tr('gasolinePrice')}
  ];
  if(selected==='all'||selected==='cpi-total')return retail;
  return retail.filter(item=>item.cpi===selected);
}

function evidenceCard(key,title,rows,indicator,scopeText,explanation="",linkedCategory=""){
  const slice=costEvidenceSlice(rows,indicator);if(!slice.series.length)return null;
  const first=slice.series[0],last=slice.series.at(-1),pct=first.value?((last.value/first.value)-1)*100:null;
  const card=document.createElement('article');card.className='cost-evidence-card';card.dataset.evidenceKey=key;
  const partial=slice.partial?`<span class="cost-evidence-coverage">${tr("partialCoverage")}</span>`:"";
  const selected=slice.from&&slice.to?`${slice.from} → ${slice.to}`:"—";
  const available=`${evidencePeriodLabel(first,indicator)} → ${evidencePeriodLabel(last,indicator)}`;
  const partialLine=slice.partial?`<div class="cost-evidence-selected">${tr("selectedPeriod")}: ${selected}</div>`:"";
  const info=explanation?`<details class="cost-evidence-info"><summary>ⓘ ${tr("indicatorInfo")}</summary><p>${explanation}</p></details>`:"";
  card.innerHTML=`<div class="cost-evidence-top"><div><div class="cost-evidence-label">${title}</div>${linkedCategory?`<div class="cost-evidence-linked">${linkedCategory}</div>`:""}</div>${partial}</div><div class="cost-evidence-values"><strong>${formatYen(first.value,first.unit)}</strong><span>→</span><strong>${formatYen(last.value,last.unit)}</strong><span class="cost-evidence-change ${pct!=null&&pct>=0?'up':'down'}">${pct==null?'—':`${pct>=0?'+':''}${pct.toFixed(1)}%`}</span></div><div class="cost-evidence-meta"><strong>${scopeText}</strong><span>${available}</span></div>${partialLine}${info}`;
  return card;
}

async function renderCostEvidence(){
  const renderId=++evidenceRenderSerial;
  const section=$('costEvidenceSection'),host=$('costEvidenceGrid'),empty=$('costEvidenceEmpty');if(!host||!empty)return;
  host.replaceChildren();host.classList.remove('single');empty.hidden=true;if(section)section.hidden=false;
  const targets=costEvidenceTargets();
  const selected=$('indicatorSelect')?.value||'all';
  const title=$('costEvidenceTitle');if(title)title.textContent=`${tr('costEvidenceTitle')} · ${selected==='all'?tr('all'):nameFor(selected)}`;
  const cards=[];
  const seen=new Set();
  const addCard=(card)=>{if(!card)return;const key=card.dataset.evidenceKey||'';if(key&&seen.has(key))return;if(key)seen.add(key);cards.push(card);};

  // Labour cost context is intentionally shown for every CPI category.
  if(targets.wage){
    const wageRows=await loadDatasetObservations('minimum-wage',targets.wage);if(renderId!==evidenceRenderSerial)return;
    const wageIndicator=targets.wage==='JP'?'minimum-wage-weighted-average':'minimum-wage-hourly';
    const wageScope=targets.wage==='JP'?scopeName('JP'):`${scopeName(targets.wage)} · ${tr('parentPrefectureEvidence')}`;
    const explain=targets.wage==='JP'?tr('weightedWageExplain'):tr('minimumWageExplain');
    addCard(evidenceCard(`minimum-wage|${wageIndicator}|${targets.wage}`,tr('minimumWage'),wageRows,wageIndicator,wageScope,explain,tr('labourContext')));
  }

  if(targets.retail){
    const retailRows=await loadDatasetObservations('retail-prices',targets.retail);if(renderId!==evidenceRenderSerial)return;
    const retailScope=`${scopeDisplayName(targets.retail)} · ${targets.retailKind==='capital'?tr('capitalCityEvidence'):tr('city')}`;
    for(const cfg of evidenceConfigForSelection(selected)){
      const linked=`${tr('linkedTo')}: ${nameFor(cfg.cpi)}`;
      addCard(evidenceCard(`retail-prices|${cfg.indicator}|${targets.retail}`,cfg.title,retailRows,cfg.indicator,retailScope,cfg.explanation||"",linked));
    }
  }

  if(renderId!==evidenceRenderSerial)return;
  host.replaceChildren(...cards);
  host.classList.toggle('single',cards.length===1);
  if(!cards.length){empty.hidden=false;empty.textContent=tr('noCostEvidence');}
}

function rowsForScope(code = selectedScope) { return code === selectedScope ? currentObservations : (scopeCache.get(code) || []); }
function validRowsFor(indicator, code = selectedScope) {
  return rowsForScope(code).filter(row => row.indicator === indicator).sort((a,b) => String(a.date).localeCompare(String(b.date)));
}
function availableYears(code = selectedScope) {
  return [...new Set(rowsForScope(code).map(row => String(row.date).slice(0,4)).filter(year => /^\d{4}$/.test(year)))].sort();
}
function activeRange() {
  const years = availableYears();
  if (!years.length) return {from:null,to:null};
  return {from:$("fromYearSelect").value || years[0], to:$("toYearSelect").value || years.at(-1)};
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
    option.value = code; option.textContent = nameFor(code); select.appendChild(option);
  });
  if ([...select.options].some(opt => opt.value === current)) select.value = current;
}

function saveCurrentRange(code = selectedScope) {
  if (!code) return;
  const from = $("fromYearSelect")?.value;
  const to = $("toYearSelect")?.value;
  if (from && to) rangeByScope.set(code,{from,to});
}

function buildRangeSelectors() {
  const years = availableYears();
  const from = $("fromYearSelect"), to = $("toYearSelect");
  const saved = rangeByScope.get(selectedScope);
  from.innerHTML = ""; to.innerHTML = "";
  if (!years.length) {
    [from,to].forEach(select => { const option=document.createElement("option"); option.value=""; option.textContent="—"; select.appendChild(option); select.disabled=true; });
    return;
  }
  [from,to].forEach(select => { select.disabled=false; });
  years.forEach(year => {
    const a=document.createElement("option"); a.value=year; a.textContent=year; from.appendChild(a);
    const b=document.createElement("option"); b.value=year; b.textContent=year; to.appendChild(b);
  });
  const fromValue=saved?.from && years.includes(saved.from) ? saved.from : years[0];
  const toValue=saved?.to && years.includes(saved.to) ? saved.to : years.at(-1);
  from.value=fromValue <= toValue ? fromValue : years[0];
  to.value=toValue >= from.value ? toValue : years.at(-1);
  rangeByScope.set(selectedScope,{from:from.value,to:to.value});
}

function updateDataAlert() {
  const alert=$("dataAlert"), scope=coverageFor(selectedScope), hasData=currentObservations.length>0;
  if (hasData) { alert.hidden=true; return; }
  alert.hidden=false;
  if (scope?.status === "preparing") alert.textContent=tr("preparingText");
  else if (scope?.status === "checked-no-match") alert.textContent=tr("noExactText");
  else alert.textContent=tr("noData");
}

function renderKPIs() {
  const host=$("kpiGrid"); host.innerHTML="";
  for (const code of Object.keys(COLORS)) {
    const rows=rowsInRange(code), icon=ICONS[code], card=document.createElement("article"); card.className="card kpi-card";
    if (!rows.length) {
      card.innerHTML=`<div class="kpi-icon" style="background:${icon.soft};color:${COLORS[code]}">${icon.svg}</div><div class="kpi-label">${nameFor(code)}</div><div class="kpi-main"><div class="kpi-value">—</div></div><div class="kpi-meta">${scopeDisplayName(selectedScope)}</div>`;
    } else {
      const first=rows[0], latest=rows.at(-1), pct=first.value ? ((latest.value/first.value)-1)*100 : null;
      card.innerHTML=`<div class="kpi-icon" style="background:${icon.soft};color:${COLORS[code]}">${icon.svg}</div><div class="kpi-label">${nameFor(code)}</div><div class="kpi-main"><div class="kpi-value">${latest.value.toFixed(1)}</div><span class="delta-chip" style="background:${icon.soft};color:${COLORS[code]}">${pct==null?"—":`${pct>=0?"+":""}${pct.toFixed(1)}%`}</span></div><div class="kpi-meta">${String(first.date).slice(0,7)} → ${String(latest.date).slice(0,7)} · ${scopeDisplayName(selectedScope)}</div>`;
    }
    host.appendChild(card);
  }
}

function summaryMetric(label,value,meta="") {
  const item=document.createElement("div"); item.className="period-summary-item";
  const l=document.createElement("span"); l.textContent=label;
  const v=document.createElement("strong"); v.textContent=value;
  const m=document.createElement("small"); m.textContent=meta;
  item.append(l,v,m); return item;
}

function renderPeriodSummary() {
  const host=$("periodSummary"), title=$("periodSummaryTitle");
  const selected=$("indicatorSelect").value || "all";
  const code=selected === "all" ? "cpi-total" : selected;
  const rows=rowsInRange(code);
  title.textContent=`${tr("periodSummary")} · ${nameFor(code)}`;
  host.innerHTML="";
  if (!rows.length) { host.hidden=true; return; }
  host.hidden=false;
  const first=rows[0], latest=rows.at(-1);
  const min=rows.reduce((a,b)=>b.value<a.value?b:a,rows[0]);
  const max=rows.reduce((a,b)=>b.value>a.value?b:a,rows[0]);
  const pct=first.value ? ((latest.value/first.value)-1)*100 : null;
  const points=latest.value-first.value;
  host.append(
    summaryMetric(tr("startValue"),first.value.toFixed(1),String(first.date).slice(0,7)),
    summaryMetric(tr("endValue"),latest.value.toFixed(1),String(latest.date).slice(0,7)),
    summaryMetric(tr("change"),pct==null?"—":`${pct>=0?"+":""}${pct.toFixed(1)}%`,`${points>=0?"+":""}${points.toFixed(1)} ${tr("indexPoints")}`),
    summaryMetric(tr("minimum"),min.value.toFixed(1),String(min.date).slice(0,7)),
    summaryMetric(tr("maximum"),max.value.toFixed(1),String(max.date).slice(0,7)),
    summaryMetric(tr("observationsShort"),String(rows.length),`${String(first.date).slice(0,7)} → ${String(latest.date).slice(0,7)}`)
  );
}

function renderLegend(codes) {
  $("legend").innerHTML=codes.map(code=>`<span class="legend-item"><i class="legend-dot-line" style="background:${COLORS[code]}"></i>${nameFor(code)}</span>`).join("");
}

function renderChart() {
  $("chartTitle").textContent=`${scopeDisplayName(selectedScope)} · ${tr("chartTitle")}`;
  const selected=$("indicatorSelect").value || "all";
  const codes=selected === "all" ? Object.keys(COLORS) : [selected];
  renderLegend(codes); renderPeriodSummary();
  const {from,to}=activeRange(), scope=coverageFor(selectedScope);
  const baseYears=scope?.source_base_years?.length ? scope.source_base_years.join(", ") : (scope?.source_base_year || "—");
  $("baseBadge").textContent=`${tr("baseLabel")}: ${baseYears}`;
  $("rangeSummary").textContent=from&&to?`${from} → ${to} · ${scopeDisplayName(selectedScope)} · ${scopeTypeLabel(scope)}`:`${scopeDisplayName(selectedScope)} · ${scopeTypeLabel(scope)}`;

  if (typeof Chart === "undefined") return;
  const labels=[...new Set(codes.flatMap(code=>rowsInRange(code).map(row=>String(row.date).slice(0,7))))].sort();
  const datasets=codes.map(code=>{
    const byMonth=new Map(rowsInRange(code).map(row=>[String(row.date).slice(0,7),row.value]));
    return {label:nameFor(code),data:labels.map(month=>byMonth.has(month)?byMonth.get(month):null),borderColor:COLORS[code],backgroundColor:COLORS[code],borderWidth:2.7,pointRadius:labels.length<=36?2.2:1.1,pointHoverRadius:4,spanGaps:false,tension:.18};
  });
  if (chart) chart.destroy();
  chart=new Chart($("mainChart"),{type:"line",data:{labels,datasets},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{display:false},tooltip:{backgroundColor:"rgba(16,32,59,.94)",padding:10}},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:10,color:"#708097"}},y:{grid:{color:"#e7eef4"},ticks:{color:"#708097"}}}}});
}

function prefCodeFromRegion(row) {
  if (row?.prefecture_code) return String(row.prefecture_code).padStart(2,"0");
  const match=String(row?.region||"").match(/^JP-(\d{2})/); return match?match[1]:null;
}
function prefectureStatus(prefCode) {
  const direct=coverageRows().find(row=>row.region===`JP-${prefCode}`);
  const children=coverageRows().filter(row=>prefCodeFromRegion(row)===prefCode&&row.level==="city");
  const rows=[direct,...children].filter(Boolean);
  if(rows.some(row=>row.status==="available"))return"available";
  if(rows.some(row=>row.status==="preparing"))return"preparing";
  if(rows.some(row=>row.status==="checked-no-match"))return"checked-no-match";
  return"planned";
}
function markerClassForStatus(status){return statusClass(status);}
function hasCoordinates(row){return !!row&&row.lat!==null&&row.lat!==undefined&&row.lat!==""&&row.lon!==null&&row.lon!==undefined&&row.lon!==""&&Number.isFinite(Number(row.lat))&&Number.isFinite(Number(row.lon));}
function fitJapanMap(){if(mapInstance)mapInstance.fitBounds([[24.0,122.0],[46.2,146.0]],{padding:[10,10],maxZoom:5});}
function focusMapForScope(code){
  if(!mapInstance)return;if(code==="JP"){fitJapanMap();return;}
  const row=coverageFor(code);if(hasCoordinates(row)){mapInstance.setView([Number(row.lat),Number(row.lon)],row.level==="city"?8:6);return;}
  const prefCode=String(code||"").match(/^JP-(\d{2})$/)?.[1];const pref=prefCode?prefectures.find(item=>String(item.code).padStart(2,"0")===prefCode):null;if(pref&&hasCoordinates(pref))mapInstance.setView([Number(pref.lat),Number(pref.lon)],6);
}

async function renderJapanMap() {
  if(typeof L==="undefined")throw new Error("Leaflet is not available.");
  if(mapInstance)mapInstance.remove();
  mapInstance=L.map("japanMap",{center:[37.2,137.0],zoom:5,minZoom:4,maxZoom:11,scrollWheelZoom:true,attributionControl:false});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:""}).addTo(mapInstance);
  prefectureMarkers.clear();cityMarkers.clear();
  for(const pref of prefectures){
    const status=prefectureStatus(String(pref.code).padStart(2,"0"));
    const icon=L.divIcon({className:"",html:`<div class="pref-marker ${markerClassForStatus(status)}" data-pref="${String(pref.code).padStart(2,"0")}"></div>`,iconSize:[14,14],iconAnchor:[7,7]});
    const marker=L.marker([pref.lat,pref.lon],{icon}).addTo(mapInstance).bindTooltip(language==="ja"?pref.name_ja:language==="uk"?pref.name_uk:pref.name_en,{direction:"top",opacity:.95});
    marker.on("click",()=>void setSelectedScope(`JP-${String(pref.code).padStart(2,"0")}`,true));prefectureMarkers.set(String(pref.code).padStart(2,"0"),marker);
  }
  for(const row of coverageRows().filter(item=>item.level==="city"&&hasCoordinates(item))){
    const icon=L.divIcon({className:"",html:`<div class="city-marker ${markerClassForStatus(row.status)}" data-city="${row.region}"><span></span></div>`,iconSize:[22,26],iconAnchor:[2,24]});
    const marker=L.marker([Number(row.lat),Number(row.lon)],{icon,zIndexOffset:500}).addTo(mapInstance).bindTooltip(scopeDisplayName(row.region),{direction:"right",opacity:.97});
    marker.on("click",()=>void setSelectedScope(row.region,true));cityMarkers.set(row.region,marker);
  }
  updateMarkerSelection();focusMapForScope(selectedScope);
}

function updateMarkerSelection(){
  document.querySelectorAll(".pref-marker").forEach(node=>node.classList.remove("selected"));document.querySelectorAll(".city-marker").forEach(node=>node.classList.remove("selected"));
  const code=panelScope||selectedScope,row=coverageFor(code);
  if(row?.level==="city")document.querySelector(`.city-marker[data-city="${CSS.escape(code)}"]`)?.classList.add("selected");
  else if(code.startsWith("JP-")&&code.split("-").length===2)document.querySelector(`.pref-marker[data-pref="${code.slice(3)}"]`)?.classList.add("selected");
}

function datasetCoverageRow(label,status,scopeText,periodText=""){
  const cls=status==='available'?'available':status==='planned'?'planned':'checked-no-match';
  return `<div class="dataset-coverage-row"><i class="dataset-coverage-dot ${cls}"></i><div><strong>${label}</strong><span>${scopeText}</span>${periodText?`<small>${periodText}</small>`:""}</div></div>`;
}

function entryPeriod(entry){
  return entry?.first_period&&entry?.last_period?`${String(entry.first_period).slice(0,7)} → ${String(entry.last_period).slice(0,7)}`:"";
}

function renderDataCoverage(code=selectedScope){
  const host=$('datasetCoverageList');if(!host)return;
  const scope=coverageFor(code)||publicScopes().find(row=>row.region===code);
  const targets=costEvidenceTargets();
  const rows=[];

  const cpi=coverageFor(code);
  if(cpi?.status==='available')rows.push(datasetCoverageRow('CPI','available',`${tr('exactSeries')} · ${scopeDisplayName(code)}`,`${cpi.first_period?String(cpi.first_period).slice(0,7):'—'} → ${cpi.last_period?String(cpi.last_period).slice(0,7):'—'}`));
  else if(cpi)rows.push(datasetCoverageRow('CPI','missing',scopeStatusDetail(cpi)));
  else rows.push(datasetCoverageRow('CPI','missing',tr('noCoverage')));

  if(targets.wage){
    const wage=catalogEntry('minimum-wage',targets.wage);
    const mode=scope?.level==='city'?tr('parentPrefCoverage'):tr('exactSeries');
    rows.push(datasetCoverageRow(tr('minimumWage'),wage?.status==='available'?'available':'missing',`${mode} · ${scopeName(targets.wage)}`,entryPeriod(wage)));
  }else rows.push(datasetCoverageRow(tr('minimumWage'),'missing',tr('noCoverage')));

  if(targets.retail){
    const retail=catalogEntry('retail-prices',targets.retail);
    const mode=targets.retailKind==='capital'?tr('capitalCityCoverage'):tr('cityCoverage');
    rows.push(datasetCoverageRow(tr('retailPrices'),retail?.status==='available'?'available':'missing',`${mode} · ${scopeDisplayName(targets.retail)}`,entryPeriod(retail)));
  }else rows.push(datasetCoverageRow(tr('retailPrices'),'missing',tr('noCoverage')));

  rows.push(datasetCoverageRow(tr('welfareReimbursement'),'planned',tr('notConnectedYet')));
  rows.push(datasetCoverageRow(tr('welfareRules'),'planned',tr('notConnectedYet')));
  host.innerHTML=rows.join('');
}

function relatedScopesFor(regionCode){
  if(regionCode==="JP")return [];
  const row=coverageFor(regionCode);if(!row)return [];
  if(row.level==="city"){
    const parent=parentRow(row);return parent?[parent]:[];
  }
  if(row.level==="prefecture"){
    const children=coverageRows().filter(item=>item.level==="city"&&(item.parent===regionCode||`JP-${prefCodeFromRegion(item)}`===regionCode));
    children.sort((a,b)=>(a.status==="available"?0:1)-(b.status==="available"?0:1)||String(a.region).localeCompare(String(b.region)));
    return children.slice(0,1);
  }
  return [];
}
function updatePrefecturePanel(code){
  panelScope=code;const direct=coverageFor(code),related=relatedScopesFor(code);const row=direct||(code==="JP"?coverageFor("JP"):null);
  $("panelTitle").textContent=scopeDisplayName(code);$("panelScope").textContent=`${scopeDisplayName(code)} · ${scopeTypeLabel(row)}`;$("regionalScopeChoices").hidden=related.length===0;$("regionalScopeChoices").innerHTML="";
  if(related.length){const label=document.createElement("div");label.className="regional-scope-label";label.textContent=tr("relatedScope");$("regionalScopeChoices").appendChild(label);related.forEach(child=>{const button=document.createElement("button");button.type="button";button.className=`regional-scope-choice ${selectedScope===child.region?"active":""}`;button.textContent=`${localizedName(child)} · ${scopeTypeLabel(child)} · ${statusLabel(child.status)}`;button.addEventListener("click",()=>void setSelectedScope(child.region,true));$("regionalScopeChoices").appendChild(button);});}
  if(!row){$("panelStatus").textContent=tr("planned");$("panelDescription").textContent=tr("noData");$("panelPeriod").textContent="—";$("panelSource").textContent="—";$("panelMetric").innerHTML="";$("panelDetails").disabled=true;return;}
  $("panelStatus").textContent=statusLabel(row.status);$("panelStatus").className=`panel-status ${statusClass(row.status)}`;
  if(row.status==="available")$("panelDescription").textContent=`${row.observation_count||0} ${tr("observations")}.`;else if(row.status==="preparing")$("panelDescription").textContent=tr("preparingText");else $("panelDescription").textContent=tr("noExactText");
  $("panelPeriod").textContent=row.first_period&&row.last_period?`${String(row.first_period).slice(0,7)} → ${String(row.last_period).slice(0,7)}`:"—";$("panelSource").textContent=row.official_area||row.source_titles?.[0]||row.stats_data_id||"—";
  const bases=row.source_base_years?.length?row.source_base_years.join(", "):(row.source_base_year||"—");$("panelMetric").innerHTML=`<strong>${tr("baseLabel")}: ${bases}</strong>${row.stats_data_id?`<br><span>e-Stat: ${row.stats_data_id}</span>`:""}`;$("panelDetails").disabled=false;
}

function renderProvenance(){
  const first=currentObservations.find(row=>row.source_title||row.publisher||row.sha256);if(!first){$("provenanceBody").textContent=tr("noData");return;}
  const labels=language==="ja"?["出典","Dataset","取得日","SHA-256"]:language==="uk"?["Джерело","Набір даних","Отримано","SHA-256"]:["Publisher","Dataset","Retrieved","SHA-256"];
  const values=[first.publisher||"—",first.source_title||"—",first.actual_as_of||first.retrieved_at||"—",first.sha256||"—"];
  $("provenanceBody").innerHTML=labels.map((label,index)=>`<div class="provenance-row"><strong>${label}</strong><code>${values[index]}</code></div>`).join("");
}


function _pct(start,end){return start&&Number.isFinite(start)&&Number.isFinite(end)?((end-start)/start)*100:null;}
function _dateValue(row){return String(row?.date||row?.period_start||"").slice(0,10);}
function _firstOnOrAfter(rows,date){return rows.find(row=>_dateValue(row)>=date)||null;}
function _lastOnOrBefore(rows,date){return [...rows].reverse().find(row=>_dateValue(row)<=date)||null;}
function _formatSigned(value,suffix="%"){
  if(value===null||!Number.isFinite(value))return "—";
  return `${value>=0?"+":""}${value.toFixed(1)}${suffix}`;
}
function _policyLabel(row){
  if(language==='ja')return row.label_ja||row.revision_name||row.label_en||row.effective_date;
  if(language==='uk')return row.label_uk||row.label_en||row.label_ja||row.effective_date;
  return row.label_en||row.label_ja||row.revision_name||row.effective_date;
}
function _esc(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function _gapSuffix(){return language==='uk'?' в.п.':language==='ja'?' pt':' pp';}
function _serviceName(service){
  if(!service)return '—';
  if(language==='ja')return service.name_ja||service.name_en||service.code;
  if(language==='uk')return service.name_uk||service.name_en||service.name_ja||service.code;
  return service.name_en||service.name_ja||service.code;
}
function _serviceDescription(service){
  if(!service)return '';
  return language==='ja'?(service.description_ja||service.description_en||''):language==='uk'?(service.description_uk||service.description_en||''):(service.description_en||service.description_ja||'');
}
function _rateCondition(rate){
  const key=rate?.rule_key||{};
  return language==='ja'?(key.condition_ja||rate.label_ja||rate.source_reference||'—'):language==='uk'?(key.condition_uk||rate.label_uk||rate.source_reference||'—'):(key.condition_en||rate.label_en||rate.source_reference||'—');
}
function _ruleTitle(rule){
  return language==='ja'?(rule.title_ja||rule.title_en||rule.code):language==='uk'?(rule.title_uk||rule.title_en||rule.code):(rule.title_en||rule.title_ja||rule.code);
}
function _ruleSummary(rule){
  return language==='ja'?(rule.summary_ja||rule.summary_en||''):language==='uk'?(rule.summary_uk||rule.summary_en||''):(rule.summary_en||rule.summary_ja||'');
}
function _capacityToken(key){return `${key?.capacity_min??''}|${key?.capacity_max??''}`;}
function _capacityLabelFromKey(key){
  const lo=key?.capacity_min,hi=key?.capacity_max;
  if(lo==null&&hi==null)return '—';
  if(language==='ja')return lo==null?`≤ ${hi}人`:hi==null?`≥ ${lo}人`:`${lo}–${hi}人`;
  if(language==='uk')return lo==null?`≤ ${hi} місць`:hi==null?`≥ ${lo} місць`:`${lo}–${hi} місць`;
  return lo==null?`≤ ${hi}`:hi==null?`≥ ${lo}`:`${lo}–${hi}`;
}
function _billingUnit(service){
  const unit=service?.billing_unit||'units/day';
  if(language==='ja')return unit==='units/month'?'単位/月':unit==='units/occurrence'?'単位/回':'単位/日';
  if(language==='uk')return unit==='units/month'?'од./місяць':unit==='units/occurrence'?'од./випадок':'од./день';
  return unit;
}
function renderPolicyServiceBrowser(options={}){
  const serviceSelect=$("policyServiceSelect"),categorySelect=$("policyFeeCategorySelect"),capacitySelect=$("policyCapacitySelect");
  const tableHost=$("policyRateTable"),metaHost=$("policyServiceMeta"),rulesHost=$("policyRulesList");
  if(!serviceSelect||!categorySelect||!capacitySelect||!tableHost||!metaHost||!rulesHost)return;
  const services=policyData.services||[];
  const allRates=policyData.reference_rates||[];
  if(!services.length){tableHost.textContent=tr('policyNoData');return;}

  const previousService=serviceSelect.value;
  serviceSelect.innerHTML=services.map(service=>`<option value="${_esc(service.code)}">${_esc(_serviceName(service))}</option>`).join('');
  let serviceCode=(!options.resetService&&services.some(s=>s.code===previousService))?previousService:(services.some(s=>s.code==='employment-support-b')?'employment-support-b':services[0].code);
  serviceSelect.value=serviceCode;
  const service=services.find(row=>row.code===serviceCode)||services[0];
  const serviceRates=allRates.filter(row=>row.service_code===serviceCode);

  const categoryOrder=['I','II','III','IV','V','VI','base'];
  const categories=[...new Set(serviceRates.map(row=>String(row.rule_key?.fee_category||'base')))];
  categories.sort((a,b)=>categoryOrder.indexOf(a)-categoryOrder.indexOf(b));
  const previousCategory=categorySelect.value;
  categorySelect.innerHTML=categories.map(cat=>`<option value="${_esc(cat)}">${cat==='base'?(language==='ja'?'基本報酬':language==='uk'?'Базовий тариф':'Base fee'):`${tr('feeCategoryLabel')} ${_esc(cat)}`}</option>`).join('');
  let category=(!options.resetCategory&&categories.includes(previousCategory))?previousCategory:(categories.includes(service.default_fee_category)?service.default_fee_category:(categories[0]||'base'));
  categorySelect.value=category;
  categorySelect.disabled=categories.length<=1;
  const categoryRates=serviceRates.filter(row=>String(row.rule_key?.fee_category||'base')===category);

  const capacityRows=[]; const seenCaps=new Set();
  for(const rate of categoryRates){
    const key=rate.rule_key||{}; if(key.capacity_min==null&&key.capacity_max==null)continue;
    const token=_capacityToken(key); if(seenCaps.has(token))continue; seenCaps.add(token);capacityRows.push({token,key});
  }
  capacityRows.sort((a,b)=>(a.key.capacity_min??0)-(b.key.capacity_min??0));
  const previousCapacity=capacitySelect.value;
  if(capacityRows.length){
    capacitySelect.innerHTML=capacityRows.map(row=>`<option value="${_esc(row.token)}">${_esc(_capacityLabelFromKey(row.key))}</option>`).join('');
    capacitySelect.disabled=false;
    const capacity=(!options.resetCapacity&&capacityRows.some(r=>r.token===previousCapacity))?previousCapacity:capacityRows[0].token;
    capacitySelect.value=capacity;
  }else{
    capacitySelect.innerHTML='<option value="">—</option>'; capacitySelect.disabled=true;
  }

  let rows=categoryRates;
  if(capacityRows.length)rows=rows.filter(row=>_capacityToken(row.rule_key||{})===capacitySelect.value);
  rows=[...rows].sort((a,b)=>Number(a.rule_key?.sort_order||0)-Number(b.rule_key?.sort_order||0));

  const dates=[...new Set(serviceRates.map(row=>row.effective_date).filter(Boolean))].sort();
  const firstSource=rows.find(row=>row.source_url)||serviceRates.find(row=>row.source_url);
  const sha=firstSource?.sha256?String(firstSource.sha256).slice(0,16)+'…':'';
  metaHost.innerHTML=`<strong>${_esc(_serviceName(service))}</strong><p>${_esc(_serviceDescription(service))}</p><small>${dates.length?_esc(dates.at(-1)):'FY2026'} · ${_esc(_billingUnit(service))}${sha?` · SHA-256 ${_esc(sha)}`:''}</small>`;

  if(!rows.length){tableHost.innerHTML=`<div class="policy-rate-empty">${_esc(tr('noServiceRates'))}</div>`;}
  else{
    const fallbackSource=policyData.sources?.current_structure_2026?.url||'';
    tableHost.innerHTML=`<table class="policy-rate-table"><thead><tr><th>${_esc(tr('conditionLabel'))}</th><th>${_esc(tr('unitsLabel'))}</th><th>${_esc(tr('sourceLabelShort'))}</th></tr></thead><tbody>${rows.map(rate=>{
      const source=rate.source_url||fallbackSource;
      return `<tr><td>${_esc(_rateCondition(rate))}</td><td><strong>${Number(rate.units).toLocaleString()}</strong> <span>${_esc(_billingUnit(service))}</span></td><td>${source?`<a href="${_esc(source)}" target="_blank" rel="noopener">MHLW ↗</a>`:'—'}</td></tr>`;
    }).join('')}</tbody></table>`;
  }

  const rules=(policyData.rules||[]).filter(rule=>rule.service_code===serviceCode);
  rulesHost.innerHTML=rules.length?rules.map(rule=>`<article class="policy-rule-item"><div><strong>${_esc(_ruleTitle(rule))}</strong><span>${_esc(rule.kind||'rule')}</span></div><p>${_esc(_ruleSummary(rule))}</p></article>`).join(''):`<div class="policy-rate-empty">—</div>`;
}
function _localizedField(row,base){
  if(!row)return '';
  return language==='ja'?(row[`${base}_ja`]||row[`${base}_en`]||''):language==='uk'?(row[`${base}_uk`]||row[`${base}_en`]||''):(row[`${base}_en`]||row[`${base}_ja`]||'');
}
function _addonPctRows(rows,indicator){
  const slice=costEvidenceSlice(rows,indicator);
  if(!slice.series.length)return {slice,pct:null,first:null,last:null};
  const first=slice.series[0],last=slice.series.at(-1);
  return {slice,pct:_pct(first.value,last.value),first,last};
}
function _addonHistoryLabel(row,caseCode){
  const label=_localizedField(row,'label')||String(row.effective_date||row.as_of||'').slice(0,7);
  if(caseCode==='transportation')return `${label} · I ${Number(row.units_i).toLocaleString()} / II ${Number(row.units_ii).toLocaleString()}`;
  return `${label} · ${Number(row.units).toLocaleString()}`;
}
function _addonEvidenceMetric(title,data,formatter){
  if(!data.first||!data.last)return `<div class="addon-evidence-metric addon-evidence-empty"><span>${_esc(title)}</span><strong>—</strong></div>`;
  const partial=data.slice.partial?`<small>${_esc(tr('addonPartial'))}</small>`:'';
  return `<div class="addon-evidence-metric"><span>${_esc(title)}</span><strong>${_esc(formatter(data.first))} → ${_esc(formatter(data.last))}</strong><b class="${data.pct!=null&&data.pct>=0?'up':'down'}">${_esc(_formatSigned(data.pct))}</b><small>${_esc(String(data.first.date).slice(0,7))} → ${_esc(String(data.last.date).slice(0,7))}</small>${partial}</div>`;
}
async function renderAddonEconomics(){
  const host=$('addonEconomicsGrid');if(!host)return;
  const serial=++addonRenderSerial;
  const cases=policyData?.add_on_economics?.cases||[];
  if(!cases.length){host.innerHTML=`<div class="policy-rate-empty">${_esc(tr('policyNoData'))}</div>`;return;}
  const targets=costEvidenceTargets();
  let retailRows=[];
  if(targets.retail)retailRows=await loadDatasetObservations('retail-prices',targets.retail);
  if(serial!==addonRenderSerial)return;
  const cards=[];
  for(const item of cases){
    const linked=item.linked_evidence||{};
    const cpiData=_addonPctRows(currentObservations,linked.cpi_indicator);
    const retailData=_addonPctRows(retailRows,linked.retail_indicator);
    const title=_localizedField(item,'title')||item.code;
    const current=_localizedField(item,'current_label')||'—';
    const caveat=_localizedField(item,'caveat');
    const requirements=(item.requirements||[]).map(row=>language==='ja'?(row.ja||row.en||''):language==='uk'?(row.uk||row.en||''):(row.en||row.ja||''));
    const history=(item.history||[]).map(row=>`<span>${_esc(_addonHistoryLabel(row,item.code))}</span>`).join('');
    const cpiTitle=item.code==='meal-provision'?tr('addonCpiFood'):tr('addonCpiTransport');
    const retailTitle=item.code==='meal-provision'?tr('addonRice'):tr('addonGasoline');
    const cpiMetric=cpiData.first?_addonEvidenceMetric(cpiTitle,cpiData,row=>Number(row.value).toFixed(1)):`<div class="addon-evidence-metric addon-evidence-empty"><span>${_esc(cpiTitle)}</span><strong>${_esc(tr('addonNoExactCpi'))}</strong></div>`;
    const retailMetric=retailData.first?_addonEvidenceMetric(retailTitle,retailData,row=>formatYen(row.value,row.unit)):`<div class="addon-evidence-metric addon-evidence-empty"><span>${_esc(retailTitle)}</span><strong>${_esc(tr('addonNoRetail'))}</strong></div>`;
    const source=policyData?.sources?.[item.source_key]?.url||'';
    const reqSource=policyData?.sources?.[item.requirements_source_key]?.url||source;
    const historySources=[...new Set((item.history_source_keys||[]).map(key=>policyData?.sources?.[key]?.url).filter(Boolean))].filter(url=>url!==source&&url!==reqSource);
    const historyLinks=historySources.map((url,index)=>`<a href="${_esc(url)}" target="_blank" rel="noopener">${_esc(tr('addonHistorySource'))}${historySources.length>1?` ${index+1}`:''} ↗</a>`).join('');
    const validity=item.valid_through?`<span>${_esc(tr('addonValidThrough'))}: <strong>${_esc(item.valid_through)}</strong></span>`:'';
    cards.push(`<article class="addon-case-card">
      <div class="addon-case-head"><div><p class="addon-case-jp">${_esc(item.title_ja||title)}</p><h3>${_esc(title)}</h3></div><div class="addon-current"><span>${_esc(tr('addonCurrent'))}</span><strong>${_esc(current)}</strong>${validity}</div></div>
      <div class="addon-history"><strong>${_esc(tr('addonHistoryKnown'))}</strong><div>${history}</div></div>
      <div class="addon-case-body"><div class="addon-requirements"><h4>${_esc(tr('addonRequirements'))}</h4><ul>${requirements.map(v=>`<li>${_esc(v)}</li>`).join('')}</ul></div><div class="addon-evidence"><h4>${_esc(tr('addonRelatedPressure'))}</h4>${cpiMetric}${retailMetric}<p>${_esc(tr('addonUnitsNotYen'))}</p></div></div>
      <div class="addon-case-foot"><p>${_esc(caveat)}</p><div>${source?`<a href="${_esc(source)}" target="_blank" rel="noopener">${_esc(tr('addonSource'))} ↗</a>`:''}${reqSource&&reqSource!==source?`<a href="${_esc(reqSource)}" target="_blank" rel="noopener">${_esc(tr('addonRequirements'))} ↗</a>`:''}${historyLinks}</div></div>
    </article>`);
  }
  if(serial===addonRenderSerial)host.innerHTML=cards.join('');
}

async function renderPolicyAnalysis(){
  const section=$("policyAnalysisSection"); if(!section)return;
  const reimbursementRows=(await loadDatasetObservations('welfare-reimbursement','JP')).filter(row=>row.indicator==='reimbursement-reference-index').sort((a,b)=>_dateValue(a).localeCompare(_dateValue(b)));
  const clearComparison=()=>{
    $("policyCpiChange").textContent="—";$("policyReimbursementChange").textContent="—";$("policyGapValue").textContent="—";
    $("policyInterpretation").textContent=tr('policyNoData');
  };
  if(!reimbursementRows.length){clearComparison();$("policyRevisionTimeline").innerHTML="";renderPolicyServiceBrowser();return;}
  // The national MHLW benchmark has no category-specific counterpart.
  // Therefore the Gap Proxy deliberately uses General CPI only. Category-level
  // CPI remains visible elsewhere as cost-pressure evidence but is never
  // presented as though MHLW reimburses food, housing, energy, etc. separately.
  const indicator='cpi-total';
  const cpiRows=validRowsFor(indicator).sort((a,b)=>_dateValue(a).localeCompare(_dateValue(b)));
  const range=activeRange();
  if(!range.from||!range.to||!cpiRows.length){clearComparison();renderPolicyServiceBrowser();return;}
  const selectedStart=`${range.from}-01-01`, selectedEnd=`${range.to}-12-31`;
  const commonStart=[selectedStart,_dateValue(cpiRows[0]),_dateValue(reimbursementRows[0])].sort().at(-1);
  const commonEnd=[selectedEnd,_dateValue(cpiRows.at(-1)),_dateValue(reimbursementRows.at(-1))].sort()[0];
  const cpiStart=_firstOnOrAfter(cpiRows,commonStart), cpiEnd=_lastOnOrBefore(cpiRows,commonEnd);
  if(!cpiStart||!cpiEnd){clearComparison();renderPolicyServiceBrowser();return;}
  const actualStart=_dateValue(cpiStart), actualEnd=_dateValue(cpiEnd);
  const reimbStart=_lastOnOrBefore(reimbursementRows,actualStart)||reimbursementRows[0];
  const reimbEnd=_lastOnOrBefore(reimbursementRows,actualEnd)||reimbStart;
  const cpiChange=_pct(cpiStart.value,cpiEnd.value), reimbChange=_pct(reimbStart.value,reimbEnd.value);
  const gap=(cpiChange===null||reimbChange===null)?null:cpiChange-reimbChange;
  const period=`${actualStart.slice(0,7)} → ${actualEnd.slice(0,7)}`;
  $("policyCpiChange").textContent=_formatSigned(cpiChange);$("policyCpiPeriod").textContent=`${nameFor(indicator)} · ${period}`;
  $("policyReimbursementChange").textContent=_formatSigned(reimbChange);$("policyReimbursementPeriod").textContent=`${tr('policyCommonPeriod')} · ${period}`;
  $("policyGapValue").textContent=_formatSigned(gap,_gapSuffix());$("policyGapPeriod").textContent=period;
  $("policyInterpretation").innerHTML=`<strong>${gap===null?'—':gap>0.5?tr('policyPriceFaster'):gap<-0.5?tr('policyReimbursementFaster'):tr('policyNear')}</strong><span>${tr('referenceIndexNote')}</span>`;
  const revisions=(policyData.revision_reference||[]).slice(-8);
  $("policyRevisionTimeline").innerHTML=revisions.map(row=>`<div class="policy-revision-item"><time>${String(row.effective_date).slice(0,7)}</time><strong>${_esc(_policyLabel(row))}</strong><b>${Number(row.rate_percent)>=0?'+':''}${Number(row.rate_percent).toFixed(2)}%</b></div>`).join('');
  renderPolicyServiceBrowser();
}

async function initAnalytics(){
  const counter=$("visitCounter");
  if(!counter){return;}
  if(!analyticsConfig?.enabled){counter.hidden=true;return;}

  const provider=String(analyticsConfig.provider||'jwr-worker');
  // Cloudflare GraphQL mode is intentionally server-side only. The local Admin
  // writes a non-secret cached aggregate into public/data/analytics.json after sync.
  // The browser never receives the Cloudflare API token and sends no tracking event.
  if(provider==='cloudflare-graphql'){
    const cached=analyticsConfig.cached_summary||null;
    const visits=Number(cached?.visits_30d);
    if(Number.isFinite(visits)){
      counter.textContent=`${tr('visitCount30d')}: ${visits.toLocaleString()}`;
      if(cached?.synced_at)counter.title=`${tr('analyticsSynced')}: ${String(cached.synced_at)}`;
      counter.hidden=false;
    }else{counter.hidden=true;}
    return;
  }

  if(provider==='jwr-worker'&&analyticsConfig.endpoint){
    const endpoint=String(analyticsConfig.endpoint).replace(/\/$/,'');
    try{
      const response=await fetch(`${endpoint}/api/visit`,{method:'POST',headers:{'Content-Type':'application/json'}});
      if(!response.ok)throw new Error(`analytics HTTP ${response.status}`);
      const payload=await response.json();
      if(Number.isFinite(Number(payload.total_views))){counter.textContent=`${tr('visitCount')}: ${Number(payload.total_views).toLocaleString()}`;counter.hidden=false;return;}
    }catch(error){console.warn('[RAH::AOI] analytics unavailable',error);}
  }
  counter.hidden=true;
}

async function setSelectedScope(code,focusMap=false){
  if(selectedScope&&selectedScope!==code)saveCurrentRange(selectedScope);
  selectedScope=code;panelScope=code;localStorage.setItem("jwr-selected-scope",code);updateScopePickerButton();$("selectJapan").classList.toggle("active",code==="JP");
  const serial=++scopeLoadSerial;$("rangeSummary").textContent=tr("loading");
  const rows=await loadScopeObservations(code);if(serial!==scopeLoadSerial)return;currentObservations=rows;
  buildRangeSelectors();updateDataAlert();renderKPIs();renderChart();renderProvenance();updatePrefecturePanel(code);await renderCostEvidence();await renderPolicyAnalysis();await renderAddonEconomics();updateMarkerSelection();buildScopePickerList($("scopeSearch")?.value||"");
  if(focusMap)focusMapForScope(code);
}

function setLanguage(lang){
  language=lang;localStorage.setItem("jwr-language",language);document.documentElement.lang=lang;document.querySelectorAll(".lang-pill").forEach(btn=>btn.classList.toggle("active",btn.dataset.lang===lang));
  document.querySelectorAll("[data-i18n]").forEach(node=>{const value=tr(node.dataset.i18n);if(value.includes("<br>"))node.innerHTML=value;else node.textContent=value;});
  $("scopeSearch").placeholder=tr("scopeSearch");buildIndicatorSelect();buildScopePickerList($("scopeSearch").value);updateScopePickerButton();renderKPIs();renderChart();renderProvenance();updatePrefecturePanel(panelScope);void renderCostEvidence();void renderPolicyAnalysis();void renderAddonEconomics();updateFooterVersion();
  if(mapInstance)renderJapanMap().catch(console.error);
}

function updateFooterVersion(){
  if($("productVersion"))$("productVersion").textContent=`JWR v${productVersion} · ${tr("dataSnapshot")}: ${snapshotId}`;
}

const FONT_SCALES=[0.90,1.00,1.125,1.25,1.40];
let fontScaleIndex=Number(localStorage.getItem("jwr-font-scale-index")??1);if(!Number.isInteger(fontScaleIndex)||fontScaleIndex<0||fontScaleIndex>=FONT_SCALES.length)fontScaleIndex=1;
function applyFontScale(){const scale=FONT_SCALES[fontScaleIndex];document.documentElement.style.setProperty("--font-scale",scale);document.documentElement.dataset.fontScale=String(fontScaleIndex);$("fontDecrease").disabled=fontScaleIndex===0;$("fontIncrease").disabled=fontScaleIndex===FONT_SCALES.length-1;$("fontReset").classList.toggle("active",fontScaleIndex===1);localStorage.setItem("jwr-font-scale-index",String(fontScaleIndex));if(chart){const tickSize=Math.round(12*scale);chart.options.scales.x.ticks.font={size:tickSize};chart.options.scales.y.ticks.font={size:tickSize};chart.options.plugins.tooltip.bodyFont={size:Math.round(12*scale)};chart.options.plugins.tooltip.titleFont={size:Math.round(13*scale)};chart.update("none");}}

async function boot(){
  $("fontDecrease").addEventListener("click",()=>{if(fontScaleIndex>0)fontScaleIndex--;applyFontScale();});$("fontIncrease").addEventListener("click",()=>{if(fontScaleIndex<FONT_SCALES.length-1)fontScaleIndex++;applyFontScale();});$("fontReset").addEventListener("click",()=>{fontScaleIndex=1;applyFontScale();});applyFontScale();
  document.querySelectorAll(".lang-pill").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));
  $("indicatorSelect").addEventListener("change",()=>{renderChart();void renderCostEvidence();void renderPolicyAnalysis();void renderAddonEconomics();});
  $("policyServiceSelect").addEventListener("change",()=>renderPolicyServiceBrowser({resetCategory:true,resetCapacity:true}));
  $("policyFeeCategorySelect").addEventListener("change",()=>renderPolicyServiceBrowser({resetCapacity:true}));
  $("policyCapacitySelect").addEventListener("change",()=>renderPolicyServiceBrowser());
  $("scopePickerButton").addEventListener("click",toggleScopePicker);$("scopeSearch").addEventListener("input",()=>buildScopePickerList($("scopeSearch").value));
  document.addEventListener("click",event=>{if(!$("scopePicker").contains(event.target))closeScopePicker();});document.addEventListener("keydown",event=>{if(event.key==="Escape")closeScopePicker();});
  $("selectJapan").addEventListener("click",()=>void setSelectedScope("JP",true));$("panelDetails").addEventListener("click",()=>{window.location.href=`./details.html?region=${encodeURIComponent(panelScope||selectedScope)}`;});$("openDetail").addEventListener("click",()=>{window.location.href=`./details.html?region=${encodeURIComponent(selectedScope)}`;});
  $("fromYearSelect").addEventListener("change",()=>{if(Number($("fromYearSelect").value)>Number($("toYearSelect").value))$("toYearSelect").value=$("fromYearSelect").value;saveCurrentRange();renderKPIs();renderChart();updatePrefecturePanel(panelScope);void renderCostEvidence();void renderPolicyAnalysis();void renderAddonEconomics();});
  $("toYearSelect").addEventListener("change",()=>{if(Number($("toYearSelect").value)<Number($("fromYearSelect").value))$("fromYearSelect").value=$("toYearSelect").value;saveCurrentRange();renderKPIs();renderChart();updatePrefecturePanel(panelScope);void renderCostEvidence();void renderPolicyAnalysis();void renderAddonEconomics();});

  const [rawCoverage,rawCatalog,version,snapshot,rawPrefectures,rawPolicy,rawAnalytics]=await Promise.all([
    loadJson("./data/coverage.json",[]),loadJson("./data/catalog.json",[]),loadJson("./version.json",{version:BUILD_VERSION}),loadJson("./data/snapshot.json",{}),loadJson("./data/prefectures.json",[]),loadJson("./data/policy.json",{}),loadJson("./data/analytics.json",{enabled:false})
  ]);
  coverage=Array.isArray(rawCoverage)?rawCoverage:[];catalog=Array.isArray(rawCatalog)?rawCatalog:[];prefectures=Array.isArray(rawPrefectures)?rawPrefectures:[];policyData=rawPolicy||{};analyticsConfig=rawAnalytics||{enabled:false};productVersion=version.version&&version.version!=="unknown"?version.version:BUILD_VERSION;snapshotId=snapshot.snapshot_id||version.data_snapshot||"—";
  if(!publicScopes().some(row=>row.region===selectedScope))selectedScope=publicScopes().find(row=>row.region==="JP")?.region||publicScopes()[0]?.region||"JP";panelScope=selectedScope;
  buildIndicatorSelect();buildScopePickerList();updateScopePickerButton();setLanguage(language);updateFooterVersion();
  currentObservations=await loadScopeObservations(selectedScope);buildRangeSelectors();updateDataAlert();renderKPIs();renderChart();renderProvenance();updatePrefecturePanel(selectedScope);await renderCostEvidence();await renderPolicyAnalysis();await renderAddonEconomics();await initAnalytics();
  try{await renderJapanMap();focusMapForScope(selectedScope);}catch(error){console.error("[RAH::AOI] Map load error:",error);$("japanMap").innerHTML='<div class="map-error">Japan map could not be loaded. See browser console.</div>';}
}

boot().catch(error=>{console.error("[RAH::AOI] Boot error:",error);$("dataAlert").hidden=false;$("dataAlert").textContent="Validated public data could not be loaded. No demonstration values are substituted.";});
