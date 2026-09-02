/* RAH::AOI JWR v3.1.7 — 就労継続支援B型 平均工賃
 * Provider resolver uses the existing canonical JWR policy catalog:
 *   ./data/policy.json -> reference_rates + unit_economics
 * No duplicated B-Type wage-bracket table is maintained in this UI layer.
 */
(() => {
'use strict';
const BASE='./data/kouchin';
const POLICY_URL='./data/policy.json';
const COVERAGE_URL='./data/coverage.json';
const V='3.1.7';
const PROVIDER_STORE='jwr-v31-kouchin-provider';
const ADDON_STORE='jwr-v240-addon-balance';
const PREF_STORE='jwr-kouchin-pref';
let index, jp, methodology, revisions, hourly, policy, coverage=[], allPref=null;
let selected='JP-01', selectedFY=2024, prefData=null, syncSerial=0;

const C={
uk:{
 kicker:'MHLW B-TYPE 工賃 × REIMBURSEMENT REFERENCE',title:'就労継続支援B型 · середня 工賃',
 sub:'Офіційна історія MHLW, усі 47 префектур і practical provider-layer. Average 工賃 не є тарифом або доходом конкретного закладу.',
 pref:'Префектура',year:'FY для рейтингу',trend:'Префектура проти Японії',prefLatest:'Префектура FY2024',japanLatest:'Японія FY2024',delta:'Відхилення від Японії',rank:'Місце з 47',
 break:'Methodology break FY2023',breakText:'FY2012–FY2022 та FY2023+ мають різні основи розрахунку. Лінія навмисно розірвана між FY2022 та FY2023.',
 ranking:'Рейтинг 47 префектур',rRank:'№',rPref:'Префектура',rValue:'平均工賃',
 provider:'Практичний provider-layer',providerSub:'Використовує canonical FY2026 B型 reference_rates JWR: fee category + staffing + capacity + власна 工賃 → bracket → units/day → ¥ через офіційний MHLW regional grade.',
 feeConfig:'Категорія тарифу / staffing',capacity:'Місткість закладу',wage:'Поточна середня 工賃, ¥/міс',target:'Target 工賃, ¥/міс',
 grade:'MHLW regional grade',chooseGrade:'Оберіть офіційний клас…',customGrade:'Власна перевірена ціна',customUnit:'Власна ціна 1 unit, ¥',serviceDays:'Service days / month (необов’язково)',
 currentBracket:'Поточний bracket',currentUnits:'Поточні units/day',currentYen:'Поточні ¥/day',targetBracket:'Target bracket',targetUnits:'Target units/day',
 deltaUnits:'Δ units/day',deltaYen:'Δ ¥/day',deltaMonth:'Δ ¥/month',next:'Наступний threshold',needToNext:'Бракує до threshold',useNext:'Поставити target',
 comparison:'Provider vs prefecture vs Japan',providerVal:'Provider',prefVal:'Префектура',jpVal:'Японія',
 hourly:'Національна погодинна 工賃',hourlyNote:'MHLW публікував national hourly FY2012–FY2022. FY2023+ у primary annual report не публікується; prefectural hourly не домальовується.',
 sources:'Методологія та джерела',sourceMhlw:'MHLW 工賃 source archive',sourcePolicy:'Canonical FY2026 policy',sourceUnit:'Official one-unit prices',sourceDoc:'Повна примітка JWR',
 policyNote:'Average 工賃 statistics і reimbursement brackets пов’язані лише як policy reference. Prefecture/Japan average не визначає причинно тариф конкретного provider.',
 gradeNote:'Regional grade MHLW не дорівнює prefecture selector JWR. Оберіть офіційний клас муніципалітету закладу.',
 noUnit:'Оберіть MHLW regional grade або введіть власну перевірену one-unit price для ¥-розрахунку.',
 noDays:'Вкажіть service days/month, якщо потрібна сценарна місячна Δ.',
 globalSynced:'Синхронізовано з global region',manualCompare:'Ручне порівняння',globalJapan:'Global region: Japan',loading:'Завантаження…'
},
en:{
 kicker:'MHLW B-TYPE 工賃 × REIMBURSEMENT REFERENCE',title:'Employment Support Type B · Average 工賃',
 sub:'Official MHLW history, all 47 prefectures and a practical provider layer. Average 工賃 is not a provider tariff or provider revenue.',
 pref:'Prefecture',year:'Ranking FY',trend:'Prefecture vs Japan',prefLatest:'Prefecture FY2024',japanLatest:'Japan FY2024',delta:'vs Japan',rank:'Rank of 47',
 break:'Methodology break FY2023',breakText:'FY2012–FY2022 and FY2023+ use different calculation bases. The line is deliberately broken between FY2022 and FY2023.',
 ranking:'All 47 prefectures',rRank:'#',rPref:'Prefecture',rValue:'Average 工賃',
 provider:'Practical provider layer',providerSub:'Uses the canonical FY2026 B-Type JWR reference_rates: fee category + staffing + capacity + provider 工賃 → bracket → units/day → yen through the official MHLW regional grade.',
 feeConfig:'Fee category / staffing',capacity:'Provider capacity',wage:'Current average 工賃, ¥/month',target:'Target 工賃, ¥/month',
 grade:'MHLW regional grade',chooseGrade:'Choose the official grade…',customGrade:'Custom verified price',customUnit:'Custom one-unit price, ¥',serviceDays:'Service days / month (optional)',
 currentBracket:'Current bracket',currentUnits:'Current units/day',currentYen:'Current ¥/day',targetBracket:'Target bracket',targetUnits:'Target units/day',
 deltaUnits:'Δ units/day',deltaYen:'Δ ¥/day',deltaMonth:'Δ ¥/month',next:'Next threshold',needToNext:'Needed to reach threshold',useNext:'Use as target',
 comparison:'Provider vs prefecture vs Japan',providerVal:'Provider',prefVal:'Prefecture',jpVal:'Japan',
 hourly:'National hourly 工賃',hourlyNote:'MHLW publishes the national hourly series for FY2012–FY2022. FY2023+ is not published in the primary annual report; prefectural hourly values are not invented.',
 sources:'Methodology & sources',sourceMhlw:'MHLW 工賃 source archive',sourcePolicy:'Canonical FY2026 policy',sourceUnit:'Official one-unit prices',sourceDoc:'Full JWR note',
 policyNote:'Average 工賃 statistics and reimbursement brackets are linked only as a policy reference. Prefecture/Japan averages do not causally determine a provider tariff.',
 gradeNote:'The MHLW regional grade is not the JWR prefecture selector. Choose the official grade applying to the provider municipality.',
 noUnit:'Choose the MHLW regional grade or enter a custom verified one-unit price for yen calculations.',
 noDays:'Enter service days/month only if a monthly scenario delta is needed.',
 globalSynced:'Synced from global region',manualCompare:'Manual comparison',globalJapan:'Global region: Japan',loading:'Loading…'
},
ja:{
 kicker:'MHLW B-TYPE 工賃 × REIMBURSEMENT REFERENCE',title:'就労継続支援B型 · 平均工賃',
 sub:'厚生労働省の公式履歴、47都道府県比較、事業所向け実務レイヤー。平均工賃は個別事業所の報酬単価や収入そのものではありません。',
 pref:'都道府県',year:'ランキング年度',trend:'都道府県 vs 全国',prefLatest:'都道府県 FY2024',japanLatest:'全国 FY2024',delta:'全国との差',rank:'47都道府県中',
 break:'FY2023 算定方法の変更',breakText:'FY2012–FY2022 と FY2023以降では算定の分母が異なります。FY2022→FY2023の線は意図的に接続していません。',
 ranking:'47都道府県ランキング',rRank:'順位',rPref:'都道府県',rValue:'平均工賃',
 provider:'実務 provider layer',providerSub:'JWR の canonical FY2026 B型 reference_rates を使用：報酬区分 + 人員配置 + 定員 + 自事業所の平均工賃 → bracket → units/day → 公式地域区分による円換算。',
 feeConfig:'報酬区分 / 人員配置',capacity:'利用定員',wage:'現在の平均工賃 ¥/月',target:'目標工賃 ¥/月',
 grade:'MHLW 地域区分',chooseGrade:'公式地域区分を選択…',customGrade:'確認済み単価を入力',customUnit:'独自確認済み1単位単価 ¥',serviceDays:'月のサービス日数（任意）',
 currentBracket:'現在の区分',currentUnits:'現在の単位/日',currentYen:'現在の円/日',targetBracket:'目標区分',targetUnits:'目標単位/日',
 deltaUnits:'Δ 単位/日',deltaYen:'Δ 円/日',deltaMonth:'Δ 円/月',next:'次のしきい値',needToNext:'しきい値まで',useNext:'目標に設定',
 comparison:'事業所 vs 都道府県 vs 全国',providerVal:'事業所',prefVal:'都道府県',jpVal:'全国',
 hourly:'全国・時間額工賃',hourlyNote:'時間額はFY2012–FY2022の全国値のみ掲載。FY2023以降は主要年次資料に掲載がなく、都道府県別時間額も公式確認なしに補完しません。',
 sources:'方法論・出典',sourceMhlw:'厚生労働省 工賃出典',sourcePolicy:'Canonical FY2026 policy',sourceUnit:'公式1単位単価',sourceDoc:'JWR 詳細説明',
 policyNote:'平均工賃統計と報酬区分の接続は policy reference です。都道府県・全国平均が個別事業所の報酬を因果的に決定するものではありません。',
 gradeNote:'MHLW地域区分はJWRの都道府県セレクターとは別です。事業所所在地の自治体に適用される公式級地を選択してください。',
 noUnit:'円換算には MHLW 地域区分を選択するか、確認済み1単位単価を入力してください。',
 noDays:'月額差を出す場合のみサービス日数/月を入力してください。',
 globalSynced:'Global region と同期',manualCompare:'手動比較',globalJapan:'Global region: 全国',loading:'読み込み中…'
}};

function lang(){
 const l=(document.documentElement.lang||localStorage.getItem('jwr-language')||'ja').toLowerCase();
 return l.startsWith('uk')?'uk':l.startsWith('en')?'en':'ja';
}
function t(k){return C[lang()][k]||C.en[k]||k}
function yen(v,decimals=0){
 const n=Number(v); if(!Number.isFinite(n))return '—';
 return '¥'+n.toLocaleString(undefined,{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
}
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
async function j(path){const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw new Error(path+' '+r.status);return r.json()}
function prefName(p){return lang()==='ja'?p.name_ja:lang()==='uk'?p.name_uk:p.name_en}
function localized(row,key='label'){
 const v=row?.[`${key}_${lang()}`]??row?.[`${key}_en`]??row?.[key];
 return v==null?'':String(v);
}

function canonicalRows(){
 return (policy?.reference_rates||[]).filter(r=>{
  const k=r?.rule_key||{};
  const hasWage=Object.prototype.hasOwnProperty.call(k,'average_monthly_wage_min_jpy')||
                Object.prototype.hasOwnProperty.call(k,'average_monthly_wage_max_jpy');
  return r?.service_code==='employment-support-b'&&k.r8_revised_band===true&&
         ['I','II','III'].includes(String(k.fee_category||''))&&hasWage;
 });
}
function feeConfigs(){
 const map=new Map();
 canonicalRows().forEach(r=>{
  const k=r.rule_key||{}, key=`${k.fee_category}|${k.staffing_ratio}`;
  if(!map.has(key))map.set(key,{key,fee_category:String(k.fee_category),staffing_ratio:String(k.staffing_ratio)});
 });
 return [...map.values()].sort((a,b)=>a.fee_category.localeCompare(b.fee_category));
}
function providerState(){
 const d={feeKey:'I|6:1',capacity:'20',wage:'24000',target:'25000',grade:'',customUnit:'',days:''};
 let provider={};let addon={};
 try{provider=JSON.parse(localStorage.getItem(PROVIDER_STORE)||'{}')}catch{}
 try{addon=JSON.parse(localStorage.getItem(ADDON_STORE)||'{}')}catch{}
 const merged={...d,...provider};
 // Reuse the regional-grade choice already made in the practical add-on tool
 // unless the provider tool has its own explicit saved choice.
 if(!provider.grade&&addon.grade)merged.grade=addon.grade;
 if(!provider.customUnit&&addon.customUnit)merged.customUnit=addon.customUnit;
 return merged;
}
function syncGradeToAddonState(vals){
 try{
  const addon=JSON.parse(localStorage.getItem(ADDON_STORE)||'{}');
  addon.grade=vals.grade;addon.customUnit=vals.customUnit;
  localStorage.setItem(ADDON_STORE,JSON.stringify(addon));
 }catch{
  try{localStorage.setItem(ADDON_STORE,JSON.stringify({grade:vals.grade,customUnit:vals.customUnit}))}catch{}
 }
}
function saveProviderState(){
 const ids=['kFeeConfig','kCapacity','kWage','kTarget','kGrade','kCustomUnit','kDays'];
 const vals={feeKey:'',capacity:'',wage:'',target:'',grade:'',customUnit:'',days:''};
 vals.feeKey=document.getElementById(ids[0])?.value||'';
 vals.capacity=document.getElementById(ids[1])?.value||'';
 vals.wage=document.getElementById(ids[2])?.value||'';
 vals.target=document.getElementById(ids[3])?.value||'';
 vals.grade=document.getElementById(ids[4])?.value||'';
 vals.customUnit=document.getElementById(ids[5])?.value||'';
 vals.days=document.getElementById(ids[6])?.value||'';
 localStorage.setItem(PROVIDER_STORE,JSON.stringify(vals));
 syncGradeToAddonState(vals);
}
function selectedFee(){
 const v=document.getElementById('kFeeConfig')?.value||'I|6:1';
 const [fee,staffing]=v.split('|'); return {fee,staffing};
}
function capacityMatches(k,cap){
 const min=k.capacity_min==null?1:Number(k.capacity_min);
 const max=k.capacity_max==null?Infinity:Number(k.capacity_max);
 return cap>=min&&cap<=max;
}
function wageMatches(k,w){
 const min=k.average_monthly_wage_min_jpy==null?0:Number(k.average_monthly_wage_min_jpy);
 const max=k.average_monthly_wage_max_jpy==null?Infinity:Number(k.average_monthly_wage_max_jpy);
 return w>=min&&w<max;
}
function rowsForConfig(){
 const {fee,staffing}=selectedFee(),cap=Number(document.getElementById('kCapacity')?.value||0);
 if(!(cap>0))return [];
 return canonicalRows().filter(r=>{
  const k=r.rule_key||{};
  return String(k.fee_category)===fee&&String(k.staffing_ratio)===staffing&&capacityMatches(k,cap);
 });
}
function resolvePolicy(w){
 const n=Number(w); if(!(n>=0))return null;
 return rowsForConfig().find(r=>wageMatches(r.rule_key||{},n))||null;
}
function bracketLabel(r){
 if(!r)return '—';
 const k=r.rule_key||{},min=k.average_monthly_wage_min_jpy,max=k.average_monthly_wage_max_jpy;
 const band=max==null?`${yen(min)}+`:min==null?`< ${yen(max)}`:`${yen(min)}–<${yen(max)}`;
 return `${k.fee_category} · ${k.staffing_ratio} · ${band}`;
}
function unitPrice(){
 const grade=document.getElementById('kGrade')?.value||'';
 if(grade==='custom'){
  const v=Number(document.getElementById('kCustomUnit')?.value||0);return v>0?v:null;
 }
 const row=(policy?.unit_economics?.regional_unit_prices||[]).find(r=>String(r.code)===String(grade));
 return row&&Number(row.yen_per_unit)>0?Number(row.yen_per_unit):null;
}
function gradeRow(){
 const grade=document.getElementById('kGrade')?.value||'';
 return (policy?.unit_economics?.regional_unit_prices||[]).find(r=>String(r.code)===String(grade))||null;
}

function shell(){
 const s=document.createElement('section');s.id='jwrKouchinResearch';s.className='card jwr-kouchin-section';
 s.innerHTML=`<div class="jwr-k-head"><div><div class="jwr-k-kicker"></div><h2></h2><p class="jwr-k-sub"></p></div><div class="jwr-k-badge">JWR v${V} · MHLW</div></div>
 <div class="jwr-k-grid">
  <div class="jwr-k-card">
   <div class="jwr-k-controls">
    <div class="jwr-k-field"><label id="kPrefLabel"></label><select id="kPref"></select><small id="kSyncBadge" class="jwr-k-sync"></small></div>
    <div class="jwr-k-field"><label id="kFYLabel"></label><select id="kFY"></select></div>
   </div>
   <h3 id="kTrendTitle"></h3>
   <div id="kMetrics" class="jwr-k-metrics"></div><div id="kChart" class="jwr-k-chart"></div>
   <div class="jwr-k-legend"><span><i class="jwr-k-dot pref"></i><span id="kLegPref"></span></span><span><i class="jwr-k-dot jp"></i><span id="kLegJP"></span></span></div>
   <div class="jwr-k-break"><strong id="kBreakTitle"></strong><br><span id="kBreakText"></span></div>
  </div>
  <div class="jwr-k-card"><h3 id="kRankingTitle"></h3><div id="kRank" class="jwr-k-rank"></div></div>
 </div>
 <div class="jwr-k-lower-grid">
  <div class="jwr-k-card jwr-k-provider">
   <h3 id="kProviderTitle"></h3><p class="jwr-k-small" id="kProviderSub"></p>
   <div class="jwr-k-provider-grid">
    <div class="jwr-k-field"><label id="kFeeLabel"></label><select id="kFeeConfig"></select></div>
    <div class="jwr-k-field"><label id="kCapacityLabel"></label><input id="kCapacity" type="number" min="1" step="1"></div>
    <div class="jwr-k-field"><label id="kWageLabel"></label><input id="kWage" type="number" min="0" step="100"></div>
    <div class="jwr-k-field"><label id="kTargetLabel"></label><input id="kTarget" type="number" min="0" step="100"></div>
    <div class="jwr-k-field"><label id="kGradeLabel"></label><select id="kGrade"></select><small id="kGradeHelp" class="jwr-k-small"></small></div>
    <div class="jwr-k-field" id="kCustomWrap" hidden><label id="kCustomUnitLabel"></label><input id="kCustomUnit" type="number" min="0" step="0.01"></div>
    <div class="jwr-k-field"><label id="kDaysLabel"></label><input id="kDays" type="number" min="1" max="31" step="1"></div>
   </div>
   <div id="kProviderResult" class="jwr-k-result"></div>
   <div id="kNext" class="jwr-k-next"></div>
   <h3 id="kCompareTitle" class="jwr-k-compare-title"></h3><div id="kCompare" class="jwr-k-compare"></div>
   <p class="jwr-k-small jwr-k-warn" id="kPolicyNote"></p>
  </div>
  <div class="jwr-k-side-stack">
   <div class="jwr-k-card"><h3 id="kHourlyTitle"></h3><div id="kHourly" class="jwr-k-hourly"></div><p class="jwr-k-small" id="kHourlyNote"></p></div>
   <div class="jwr-k-card"><h3 id="kSourcesTitle"></h3>
    <div class="jwr-k-links">
     <a href="${esc(index.official_archive_url)}" target="_blank" rel="noopener" id="kSourceMhlw"></a>
     <a href="./data/policy.json" target="_blank" rel="noopener" id="kSourcePolicy"></a>
     <a href="${esc(policy?.sources?.b_type_unit_price_reference?.url||'')}" target="_blank" rel="noopener" id="kSourceUnit"></a>
     <a href="./docs/kouchin.html" id="kSourceDoc"></a>
    </div>
    <p class="jwr-k-small">MHLW · canonical JWR policy.json · RAW provenance + SHA-256</p>
   </div>
  </div>
 </div>`;
 const addonSection=document.getElementById('addonEconomicsSection');
 const analysisDashboard=document.getElementById('analysisDashboard');
 const pageShell=document.querySelector('.page-shell');
 const infoGrid=pageShell?.querySelector('.info-grid');
 const footer=pageShell?.querySelector('.site-footer');
 if(addonSection&&addonSection.parentNode)addonSection.insertAdjacentElement('afterend',s);
 else if(analysisDashboard)analysisDashboard.appendChild(s);
 else if(infoGrid&&infoGrid.parentNode)infoGrid.parentNode.insertBefore(s,infoGrid);
 else if(footer&&footer.parentNode)footer.parentNode.insertBefore(s,footer);
 else if(pageShell)pageShell.appendChild(s);else document.body.appendChild(s);
 return s;
}

function fillPrefOptions(){
 const el=document.getElementById('kPref');if(!el)return;
 el.innerHTML=index.prefectures.map(p=>`<option value="${p.code}" ${p.code===selected?'selected':''}>${esc(prefName(p))} · ${p.code}</option>`).join('');
 const p=index.prefectures.find(x=>x.code===selected);
 document.getElementById('kLegPref').textContent=p?prefName(p):selected;
 document.getElementById('kLegJP').textContent=lang()==='ja'?'全国':lang()==='uk'?'Японія':'Japan';
}
function fillFeeOptions(){
 const el=document.getElementById('kFeeConfig');if(!el)return;
 const keep=el.value||providerState().feeKey;
 el.innerHTML=feeConfigs().map(x=>`<option value="${esc(x.key)}">${esc(x.fee_category)} · ${esc(x.staffing_ratio)}</option>`).join('');
 if([...el.options].some(o=>o.value===keep))el.value=keep;
}
function fillGradeOptions(){
 const el=document.getElementById('kGrade');if(!el)return;
 const keep=el.value||providerState().grade;
 const rows=policy?.unit_economics?.regional_unit_prices||[];
 el.innerHTML=`<option value="">${esc(t('chooseGrade'))}</option>`+rows.map(r=>`<option value="${esc(r.code)}">${esc(localized(r))} · ${yen(r.yen_per_unit,2)}</option>`).join('')+`<option value="custom">${esc(t('customGrade'))}</option>`;
 if([...el.options].some(o=>o.value===keep))el.value=keep;
}
function translate(){
 const q=s=>document.querySelector(s);
 q('#jwrKouchinResearch .jwr-k-kicker').textContent=t('kicker');q('#jwrKouchinResearch h2').textContent=t('title');q('#jwrKouchinResearch .jwr-k-sub').textContent=t('sub');
 q('#kPrefLabel').textContent=t('pref');q('#kFYLabel').textContent=t('year');q('#kTrendTitle').textContent=t('trend');q('#kBreakTitle').textContent=t('break');q('#kBreakText').textContent=t('breakText');q('#kRankingTitle').textContent=t('ranking');
 q('#kProviderTitle').textContent=t('provider');q('#kProviderSub').textContent=t('providerSub');q('#kFeeLabel').textContent=t('feeConfig');q('#kCapacityLabel').textContent=t('capacity');
 q('#kWageLabel').textContent=t('wage');q('#kTargetLabel').textContent=t('target');q('#kGradeLabel').textContent=t('grade');q('#kCustomUnitLabel').textContent=t('customUnit');q('#kDaysLabel').textContent=t('serviceDays');
 q('#kCompareTitle').textContent=t('comparison');q('#kPolicyNote').textContent=t('policyNote');q('#kHourlyTitle').textContent=t('hourly');q('#kHourlyNote').textContent=t('hourlyNote');q('#kSourcesTitle').textContent=t('sources');
 q('#kSourceMhlw').textContent=t('sourceMhlw');q('#kSourcePolicy').textContent=t('sourcePolicy');q('#kSourceUnit').textContent=t('sourceUnit');q('#kSourceDoc').textContent=t('sourceDoc');
 fillPrefOptions();fillFeeOptions();fillGradeOptions();updateSyncBadge();renderAll();
}

function buildChart(){
 const host=document.getElementById('kChart');if(!host||!prefData)return;
 const a=prefData.observations,b=jp.observations,years=a.map(x=>x.fiscal_year);
 const vals=a.concat(b).map(x=>x.value_jpy),mn=Math.min(...vals)*.92,mx=Math.max(...vals)*1.06;
 const W=900,H=300,L=58,R=22,T=22,B=42,x=i=>L+i*(W-L-R)/(years.length-1),y=v=>T+(mx-v)*(H-T-B)/(mx-mn);
 const path=(arr,start,end)=>arr.slice(start,end+1).map((o,k)=>(k?'L':'M')+x(start+k).toFixed(1)+' '+y(o.value_jpy).toFixed(1)).join(' ');
 const gapX=(x(10)+x(11))/2;let axes='';
 for(let i=0;i<years.length;i++){if(i%2===0||i>=10)axes+=`<text x="${x(i)}" y="${H-14}" text-anchor="middle" font-size="10" fill="#6b8190">${years[i]}</text>`}
 for(let k=0;k<4;k++){const v=mn+(mx-mn)*k/3,yy=y(v);axes+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" stroke="#e6eef3"/><text x="${L-8}" y="${yy+3}" text-anchor="end" font-size="9" fill="#789">${Math.round(v/1000)}k</text>`}
 host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('trend'))}" style="width:100%;height:100%;display:block">
 <rect x="${gapX-8}" y="${T}" width="16" height="${H-T-B}" fill="#fff3ce"/><line x1="${gapX}" x2="${gapX}" y1="${T}" y2="${H-B}" stroke="#c18b18" stroke-dasharray="4 4"/>
 ${axes}<path d="${path(b,0,10)}" fill="none" stroke="#ff7b3f" stroke-width="3"/><path d="${path(b,11,12)}" fill="none" stroke="#ff7b3f" stroke-width="3"/>
 <path d="${path(a,0,10)}" fill="none" stroke="#2f8bd8" stroke-width="3"/><path d="${path(a,11,12)}" fill="none" stroke="#2f8bd8" stroke-width="3"/>
 ${a.map((o,i)=>`<circle cx="${x(i)}" cy="${y(o.value_jpy)}" r="3.1" fill="#2f8bd8"><title>FY${o.fiscal_year}: ${yen(o.value_jpy)}</title></circle>`).join('')}
 ${b.map((o,i)=>`<circle cx="${x(i)}" cy="${y(o.value_jpy)}" r="2.7" fill="#ff7b3f"><title>Japan FY${o.fiscal_year}: ${yen(o.value_jpy)}</title></circle>`).join('')}
 <text x="${gapX+6}" y="${T+12}" font-size="9" fill="#8b660d">FY2023 methodology break</text></svg>`;
}
async function ensureAll(){if(allPref)return allPref;allPref=await Promise.all(index.prefectures.map(p=>j(`${BASE}/prefectures/${p.code}.json`)));return allPref}
async function renderRanking(){
 const data=await ensureAll();
 const rows=data.map(d=>({p:index.prefectures.find(x=>x.code===d.geography.code),code:d.geography.code,v:d.observations.find(o=>o.fiscal_year===selectedFY)?.value_jpy})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v);
 document.getElementById('kRank').innerHTML=`<table><thead><tr><th>${t('rRank')}</th><th>${t('rPref')}</th><th>${t('rValue')}</th></tr></thead><tbody>`+rows.map((r,i)=>`<tr class="${r.code===selected?'sel':''}"><td>${i+1}</td><td>${esc(prefName(r.p))}</td><td>${yen(r.v)}</td></tr>`).join('')+'</tbody></table>';
 return rows.findIndex(x=>x.code===selected)+1;
}

function renderProvider(){
 const wage=Number(document.getElementById('kWage')?.value||0),target=Number(document.getElementById('kTarget')?.value||0),days=Number(document.getElementById('kDays')?.value||0);
 const cur=resolvePolicy(wage),tar=resolvePolicy(target),price=unitPrice();
 const cu=cur?Number(cur.units):null,tu=tar?Number(tar.units):null,du=cu!=null&&tu!=null?tu-cu:null;
 const cy=cu!=null&&price?cu*price:null,ty=tu!=null&&price?tu*price:null,dy=du!=null&&price?du*price:null,dm=dy!=null&&days>0?dy*days:null;
 const fields=[
  [t('currentBracket'),bracketLabel(cur)],[t('currentUnits'),cu==null?'—':cu.toLocaleString()],[t('currentYen'),cy==null?'—':yen(cy,2)],
  [t('targetBracket'),bracketLabel(tar)],[t('targetUnits'),tu==null?'—':tu.toLocaleString()],[t('deltaUnits'),du==null?'—':`${du>=0?'+':''}${du}`],
  [t('deltaYen'),dy==null?'—':`${dy>=0?'+':''}${yen(dy,2)}`],[t('deltaMonth'),dm==null?'—':`${dm>=0?'+':''}${yen(dm,2)}`]
 ];
 document.getElementById('kProviderResult').innerHTML=fields.map(x=>`<div><span class="jwr-k-small">${x[0]}</span><strong>${x[1]}</strong></div>`).join('');
 const rows=rowsForConfig().filter(r=>r.rule_key?.average_monthly_wage_min_jpy!=null).sort((a,b)=>Number(a.rule_key.average_monthly_wage_min_jpy)-Number(b.rule_key.average_monthly_wage_min_jpy));
 const next=rows.find(r=>Number(r.rule_key.average_monthly_wage_min_jpy)>wage);
 let nextHtml='';
 if(next){
  const th=Number(next.rule_key.average_monthly_wage_min_jpy),need=Math.max(0,th-wage);
  nextHtml=`<span>${t('next')}: <strong>${yen(th)}</strong> → ${Number(next.units).toLocaleString()} units/day · ${t('needToNext')}: <strong>+${yen(need)}</strong></span>
  <button class="jwr-k-mini-button" type="button" data-use-next="${th}">${t('useNext')}</button>`;
 }
 if(!price)nextHtml+=`<span class="jwr-k-warn">${t('noUnit')}</span>`;
 else if(!(days>0))nextHtml+=`<span class="jwr-k-small">${t('noDays')}</span>`;
 document.getElementById('kNext').innerHTML=nextHtml;
 const gr=gradeRow(),custom=document.getElementById('kGrade')?.value==='custom';
 document.getElementById('kCustomWrap').hidden=!custom;
 document.getElementById('kGradeHelp').textContent=gr?`${localized(gr)} · ${yen(gr.yen_per_unit,2)} / unit · ${t('gradeNote')}`:t('gradeNote');
 renderComparison();saveProviderState();
}
function renderComparison(){
 if(!prefData)return;
 const wage=Number(document.getElementById('kWage')?.value||0);
 const pv=prefData.observations.find(o=>o.fiscal_year===2024)?.value_jpy,jv=jp.observations.find(o=>o.fiscal_year===2024)?.value_jpy;
 document.getElementById('kCompare').innerHTML=[[t('providerVal'),wage],[t('prefVal'),pv],[t('jpVal'),jv]].map(x=>`<div><span class="jwr-k-small">${x[0]}</span><strong>${yen(x[1])}</strong></div>`).join('');
}
async function renderAll(){
 if(!prefData)return;
 const p24=prefData.observations.find(o=>o.fiscal_year===2024).value_jpy,j24=jp.observations.find(o=>o.fiscal_year===2024).value_jpy,d=p24-j24;
 const rank=await renderRanking();
 document.getElementById('kMetrics').innerHTML=[[t('prefLatest'),yen(p24)],[t('japanLatest'),yen(j24)],[t('delta'),`${d>=0?'+':''}${yen(d)}`],[t('rank'),rank?`${rank}/47`:'—']].map(x=>`<div class="jwr-k-metric"><div class="l">${x[0]}</div><div class="v">${x[1]}</div></div>`).join('');
 buildChart();renderProvider();
}
async function selectPref(code,source='manual'){
 if(!index.prefectures.some(x=>x.code===code))return;
 const serial=++syncSerial;selected=code;localStorage.setItem(PREF_STORE,code);
 const data=await j(`${BASE}/prefectures/${code}.json`);if(serial!==syncSerial)return;prefData=data;
 const p=index.prefectures.find(x=>x.code===selected);document.getElementById('kPref').value=selected;document.getElementById('kLegPref').textContent=prefName(p);
 updateSyncBadge(source);await renderAll();
}
function coverageRow(scope){
 return coverage.find(r=>r.region===scope&&r.dataset==='cpi')||coverage.find(r=>r.region===scope)||null;
}
function prefForGlobalScope(scope){
 if(index.prefectures.some(p=>p.code===scope))return scope;
 const row=coverageRow(scope);if(!row)return null;
 if(row.parent&&index.prefectures.some(p=>p.code===row.parent))return row.parent;
 if(row.prefecture_code){
  const code=`JP-${String(row.prefecture_code).padStart(2,'0')}`;
  if(index.prefectures.some(p=>p.code===code))return code;
 }
 return null;
}
function updateSyncBadge(source){
 const el=document.getElementById('kSyncBadge');if(!el)return;
 const scope=localStorage.getItem('jwr-selected-scope')||'JP',gp=prefForGlobalScope(scope);
 if(scope==='JP'){el.textContent=t('globalJapan');el.dataset.mode='country';return}
 if(gp&&gp===selected){const p=index.prefectures.find(x=>x.code===gp);el.textContent=`${t('globalSynced')}: ${prefName(p)}`;el.dataset.mode='synced';return}
 if(gp){const p=index.prefectures.find(x=>x.code===gp);el.textContent=`${t('manualCompare')} · global: ${prefName(p)}`;el.dataset.mode='manual';return}
 el.textContent=t('manualCompare');el.dataset.mode='manual';
}
async function syncFromGlobal(){
 const scope=localStorage.getItem('jwr-selected-scope')||'JP',p=prefForGlobalScope(scope);
 if(p&&p!==selected)await selectPref(p,'global');else updateSyncBadge('global');
}
function observeGlobalScope(){
 const node=document.getElementById('scopePickerName')||document.getElementById('scopePickerButton');
 if(node)new MutationObserver(()=>setTimeout(syncFromGlobal,0)).observe(node,{childList:true,subtree:true,characterData:true,attributes:true});
 window.addEventListener('storage',e=>{if(e.key==='jwr-selected-scope')syncFromGlobal()});
}

async function init(){
 try{
  [index,jp,methodology,revisions,hourly,policy,coverage]=await Promise.all([
   j(`${BASE}/index.json`),j(`${BASE}/JP.json`),j(`${BASE}/methodology.json`),j(`${BASE}/revisions.json`),j(`${BASE}/hourly-JP.json`),j(POLICY_URL),j(COVERAGE_URL)
  ]);
  if(canonicalRows().length<210)throw new Error(`canonical B-Type wage policy rows incomplete: ${canonicalRows().length}`);
  if((policy?.unit_economics?.regional_unit_prices||[]).length<8)throw new Error('canonical one-unit price table incomplete');
  const globalPref=prefForGlobalScope(localStorage.getItem('jwr-selected-scope')||'JP');
  selected=globalPref||localStorage.getItem(PREF_STORE)||'JP-01';
  if(!index.prefectures.some(p=>p.code===selected))selected='JP-01';
  shell();
  document.getElementById('kFY').innerHTML=index.fiscal_years.map(y=>`<option value="${y}" ${y===selectedFY?'selected':''}>FY${y}</option>`).join('');
  fillFeeOptions();fillGradeOptions();fillPrefOptions();
  const st=providerState();
  document.getElementById('kFeeConfig').value=[...document.getElementById('kFeeConfig').options].some(o=>o.value===st.feeKey)?st.feeKey:'I|6:1';
  document.getElementById('kCapacity').value=st.capacity;document.getElementById('kWage').value=st.wage;document.getElementById('kTarget').value=st.target;
  document.getElementById('kGrade').value=[...document.getElementById('kGrade').options].some(o=>o.value===st.grade)?st.grade:'';
  document.getElementById('kCustomUnit').value=st.customUnit;document.getElementById('kDays').value=st.days;
  document.getElementById('kHourly').innerHTML=hourly.observations.map(o=>`<span>FY${o.fiscal_year} · ${yen(o.value_jpy_per_hour)}/h</span>`).join('');
  await selectPref(selected,globalPref?'global':'manual');translate();observeGlobalScope();

  document.getElementById('kPref').addEventListener('change',e=>selectPref(e.target.value,'manual'));
  document.getElementById('kFY').addEventListener('change',e=>{selectedFY=Number(e.target.value);renderAll()});
  ['kFeeConfig','kCapacity','kWage','kTarget','kGrade','kCustomUnit','kDays'].forEach(id=>{
   const el=document.getElementById(id);el.addEventListener('input',renderProvider);el.addEventListener('change',renderProvider);
  });
  document.getElementById('kNext').addEventListener('click',e=>{
   const b=e.target.closest('[data-use-next]');if(!b)return;
   document.getElementById('kTarget').value=b.dataset.useNext;renderProvider();
  });
  new MutationObserver(()=>{const l=lang(),root=document.getElementById('jwrKouchinResearch');if(root?.dataset.lang!==l){root.dataset.lang=l;translate();}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }catch(e){console.error('JWR kouchin v3.1 layer failed',e);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,250));else setTimeout(init,250);
})();
