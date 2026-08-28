/* JWR v2.4.1 Iwamoto practical balance explorer + guided help
 * Practical add-on scenarios for Employment Support Type B.
 * This layer converts verified MHLW units to yen only after the user selects
 * the applicable MHLW regional grade (or enters a custom verified unit price).
 * Scenario outputs are not provider accounting profit/loss.
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'jwr-v240-addon-balance';
  const EXPLORER_ID = 'addonBalanceExplorer';
  const GAS_INDICATOR = 'retail-gasoline'; // gas auto evidence marker
  let gasRequestSerial = 0;
  let scheduled = false;

  const COPY = {
    uk: {
      kicker:'PRACTICAL ADD-ON SCENARIO', title:'Практичний баланс надбавок',
      subtitle:'Переводимо підтверджені MHLW units у єни через офіційну регіональну ціну 1 unit і моделюємо харчування та перевезення. Це сценарій для перевірки економіки, а не бухгалтерський P/L.',
      grade:'Регіональний клас MHLW', chooseGrade:'Оберіть офіційний клас…', custom:'Власна перевірена ціна', customUnit:'Власна ціна 1 unit, ¥', unitPrice:'Ціна 1 unit', gradeHelp:'Це не префектура JWR. Оберіть клас, який офіційно застосовується до муніципалітету закладу.',
      sourceGrades:'Класи MHLW', sourceMechanism:'Як units стають ¥', sourceFee:'Чинний тариф',
      meal:'🍱 Харчування · 食事提供体制加算', mealUnits:'30 units / eligible user / day', mealCost:'Фактична або припущена вартість 1 meal, ¥', mealCount:'Eligible meals / users за день', mealReq:'Умови сценарію', mealReqStatus:'Позначено умов', mealPer:'Надбавка на 1 eligible meal', mealDaily:'Надбавка за день', mealFoodCost:'Введена вартість харчування', mealBalance:'Food-only баланс', mealBreakEven:'Break-even вартості 1 meal', mealBreakEvenMarker:'meal break-even', mealNoCost:'Введіть вартість meal, щоб побачити food-only баланс.',
      transport:'🚐 Перевезення · 送迎加算', notice:'Потрібне повідомлення/базові умови перевезення виконані', capacity:'Місткість закладу', riders:'Середня кількість users на one-way run', ops:'Перевезень на тиждень', sameSite:'Застосувати 70% same-site rule', distance:'Довжина one-way маршруту авто, км', economy:'Витрата авто, км/л', gas:'Бензин, ¥/л', useOfficial:'Взяти офіційну ціну', gasAuto:'Офіційна ціна для пов’язаного міського price context у вибраному періоді', gasUnavailable:'Для цього scope/period немає автоматично пов’язаної офіційної ціни бензину. Введіть власну перевірену.',
      volumeThreshold:'Поріг users', frequencyRule:'Частота ≥3/тиждень', tier:'Сценарний рівень', tierI:'I · 21 units', tierII:'II · 10 units', tierNone:'не підтверджено', transportPer:'Надбавка на 1 user / one-way', transportTotal:'Надбавка на one-way run', fuelNeeded:'Пальне на маршрут', fuelCost:'Вартість бензину', fuelBalance:'Fuel-only баланс', coverage:'Покриття бензину', transportNeedInputs:'Для fuel-only балансу введіть distance, km/L і gasoline price.',
      yen:'¥', liters:'л', times:'×', incomplete:'неповний сценарій', met:'виконано', notMet:'не виконано',
      caveat:'Сценарій не враховує оплату праці, закупівлю/амортизацію авто, страхування, ТО, паркування, холості пробіги, кілька авто, інші加算/減算, claim rounding або доплату користувача. Для meal food-only balance враховується лише введена вартість meal. Перевірте офіційний клас муніципалітету перед використанням суми в єнах.',
      scenarioNotProfit:'Scenario balance ≠ provider profit/loss.',
      helpAria:'Пояснення', howToTitle:'Як користуватися цим блоком',
      howToIntro:'Цей калькулятор відповідає на просте питання: скільки приблизно дає конкретна надбавка MHLW у єнах і як вона співвідноситься лише з вибраною пов’язаною витратою.',
      howTo1:'1. Оберіть регіональний клас MHLW для муніципалітету закладу. Це потрібно, щоб перевести units у ¥.',
      howTo2:'2. Для харчування введіть вартість одного eligible meal і кількість eligible meals/users за день. Позначайте тільки ті вимоги, які реально виконуються.',
      howTo3:'3. Для перевезення введіть місткість, середню кількість users, частоту, відстань та витрату авто. Ціну бензину можна підтягнути з офіційного price context.',
      howTo4:'4. Читайте баланс лише як сценарій. Плюс означає, що надбавка більша за ВКЛЮЧЕНУ в модель витрату, а не що заклад прибутковий.',
      helpBlock:'Практичний сценарій для двох надбавок Type B: харчування та перевезення. Він переводить MHLW units у єни та порівнює їх із пов’язаною витратою.',
      helpGrade:'MHLW ділить муніципалітети на регіональні класи. Від класу залежить ціна 1 unit у єнах. Це НЕ вибір регіону JWR зверху.',
      helpCustomUnit:'Використовуйте тільки якщо маєте перевірену офіційну ціну 1 unit для свого муніципалітету/послуги.',
      helpUnitPrice:'Грошова вартість одного MHLW unit для вибраного класу. Саме через неї тарифні units переводяться у ¥.',
      helpMeal:'食事提供体制加算. Модель показує, скільки дає надбавка на eligible meal/day та як вона співвідноситься з введеною вартістю харчування.',
      helpMealCost:'Вартість ОДНОГО meal, яку ви хочете порівняти з надбавкою. Можна ввести фактичну або сценарну суму. Інші витрати тут автоматично не додаються.',
      helpMealCount:'Кількість meals/users за день, які реально підпадають під цю надбавку. Це не обов’язково всі користувачі закладу.',
      helpMealReq:'Контрольний список чинних вимог. Галочки допомагають перевірити сценарій, але не є юридичним підтвердженням права на виплату.',
      helpMealPer:'30 units × ціна 1 unit. Орієнтовна сума надбавки на одного eligible user/meal за день.',
      helpMealDaily:'Надбавка на один eligible meal × введена кількість eligible meals/users за день.',
      helpMealFoodCost:'Введена вартість одного meal × кількість meals. Це саме та витрата, яку модель віднімає.',
      helpMealBalance:'Надбавка за день мінус введена вартість харчування. Не враховує зарплату та інші витрати, тому це НЕ прибуток.',
      helpMealBreakEven:'Вартість одного meal, за якої надбавка дорівнює введеній food-cost моделі. Вище цього рівня food-only баланс стає від’ємним.',
      helpTransport:'送迎加算. Модель спочатку оцінює сценарний рівень I/II за введеними умовами, потім порівнює надбавку з бензином на один one-way run.',
      helpNotice:'Позначайте лише якщо базові/процедурні умови перевезення, необхідні для застосування надбавки, реально виконані.',
      helpCapacity:'Офіційна місткість закладу. Вона впливає на поріг кількості users для Transportation Add-on I/II.',
      helpRiders:'Середня кількість eligible users у машині/транспорті за один маршрут в один бік.',
      helpOps:'Кількість операцій/виконань перевезення на тиждень для перевірки правила ≥3/тиждень.',
      helpSameSite:'70% rule застосовується лише у передбачених MHLW випадках. Не вмикайте його просто для експерименту, якщо він не стосується закладу.',
      helpVolume:'Автоматично розрахований поріг users. Для capacity <20 використовується поріг 50% місткості; інакше стандартний поріг.',
      helpFrequency:'Показує, чи введена частота відповідає умові ≥3 разів на тиждень.',
      helpTier:'Сценарне визначення I або II за введеними умовами. Це не замінює офіційне рішення/claim verification.',
      helpDistance:'Фактична довжина маршруту автомобіля В ОДИН БІК. Для зворотного маршруту робіть окремий сценарій або врахуйте його окремо.',
      helpEconomy:'Скільки кілометрів авто проходить на 1 літрі. Наприклад, 10 км/л.',
      helpGas:'Ціна 1 літра бензину. Кнопка офіційної ціни бере пов’язаний міський price context за вибраний період, а не чек конкретного закладу.',
      helpTransportPer:'Units рівня I/II × ціна 1 unit × можливий 70% factor. Сума на одного user за one-way.',
      helpTransportTotal:'Надбавка на одного user × середня кількість riders за один one-way run.',
      helpFuelNeeded:'Відстань в один бік ÷ км/л. Орієнтовний обсяг бензину для одного one-way run.',
      helpFuelCost:'Розрахований обсяг бензину × ціна за літр.',
      helpFuelBalance:'Надбавка за один one-way run мінус ТІЛЬКИ бензин. Зарплата водія, авто, страхування, ТО та інше не враховані.',
      helpCoverage:'Надбавка ÷ вартість бензину. 1× = дорівнює бензину; 2× = удвічі більше за бензин. Це не покриття всіх витрат перевезення.'
    },
    en: {
      kicker:'PRACTICAL ADD-ON SCENARIO', title:'Practical add-on balance',
      subtitle:'Convert verified MHLW units to yen through the official regional one-unit price, then model meal and transport cases. This is an economics-check scenario, not provider accounting P/L.',
      grade:'MHLW regional grade', chooseGrade:'Choose the official grade…', custom:'Custom verified price', customUnit:'Custom one-unit price, ¥', unitPrice:'One-unit price', gradeHelp:'This is not the JWR prefecture selector. Choose the official grade that applies to the provider municipality.',
      sourceGrades:'MHLW grades', sourceMechanism:'How units become ¥', sourceFee:'Current fee rule',
      meal:'🍱 Meal provision · 食事提供体制加算', mealUnits:'30 units / eligible user / day', mealCost:'Actual or assumed cost per meal, ¥', mealCount:'Eligible meals / users per day', mealReq:'Scenario requirements', mealReqStatus:'Requirements marked', mealPer:'Add-on per eligible meal', mealDaily:'Daily add-on', mealFoodCost:'Entered meal cost', mealBalance:'Food-only balance', mealBreakEven:'Break-even meal cost', mealBreakEvenMarker:'meal break-even', mealNoCost:'Enter a meal cost to calculate the food-only balance.',
      transport:'🚐 Transportation · 送迎加算', notice:'Required notice/basic transport conditions are met', capacity:'Provider capacity', riders:'Average users per one-way run', ops:'Transport operations per week', sameSite:'Apply 70% same-site rule', distance:'Vehicle one-way route distance, km', economy:'Vehicle efficiency, km/L', gas:'Gasoline, ¥/L', useOfficial:'Use official price', gasAuto:'Official gasoline price for the linked city price context in the selected period', gasUnavailable:'No automatically linked official gasoline price is available for this scope/period. Enter your own verified value.',
      volumeThreshold:'User threshold', frequencyRule:'Frequency ≥3/week', tier:'Scenario tier', tierI:'I · 21 units', tierII:'II · 10 units', tierNone:'not confirmed', transportPer:'Add-on per user / one-way', transportTotal:'Add-on per one-way run', fuelNeeded:'Fuel for route', fuelCost:'Gasoline cost', fuelBalance:'Fuel-only balance', coverage:'Gasoline coverage', transportNeedInputs:'Enter distance, km/L and gasoline price to calculate the fuel-only balance.',
      yen:'¥', liters:'L', times:'×', incomplete:'incomplete scenario', met:'met', notMet:'not met',
      caveat:'The scenario excludes labour, vehicle purchase/depreciation, insurance, maintenance, parking, deadhead mileage, multiple vehicles, other add-ons/reductions, claim rounding and user copayments. Meal food-only balance includes only the entered meal cost. Verify the official municipality grade before relying on yen values.',
      scenarioNotProfit:'Scenario balance ≠ provider profit/loss.',
      helpAria:'Help', howToTitle:'How to use this block',
      howToIntro:'This calculator answers a simple question: roughly how many yen does a specific MHLW add-on provide, and how does that compare with one related cost included in the scenario?',
      howTo1:'1. Choose the MHLW regional grade for the provider municipality. This converts units into yen.',
      howTo2:'2. For meals, enter the cost per eligible meal and the number of eligible meals/users per day. Mark only requirements that are actually met.',
      howTo3:'3. For transport, enter capacity, average riders, frequency, route distance and vehicle efficiency. Gasoline can use the linked official price context.',
      howTo4:'4. Read the balance as a scenario only. A positive number means the add-on exceeds the INCLUDED cost, not that the provider is profitable.',
      helpBlock:'Practical Type B scenario for meal provision and transportation add-ons. It converts MHLW units to yen and compares them with a related cost.',
      helpGrade:'MHLW assigns municipalities to regional grades. The grade determines the yen value of one unit. This is NOT the JWR region selector above.',
      helpCustomUnit:'Use this only when you have a verified official one-unit price applicable to the municipality/service.',
      helpUnitPrice:'The yen value of one MHLW unit for the selected grade. This is the conversion factor from tariff units to yen.',
      helpMeal:'食事提供体制加算. The scenario shows the add-on per eligible meal/day and compares it with the meal cost you enter.',
      helpMealCost:'Cost of ONE meal to compare with the add-on. It may be actual or scenario-based. Other operating costs are not added automatically.',
      helpMealCount:'Number of meals/users per day that are actually eligible for this add-on. It is not necessarily every user at the provider.',
      helpMealReq:'Checklist of current requirements. The boxes help inspect the scenario but do not legally confirm entitlement to the add-on.',
      helpMealPer:'30 units × one-unit price. Approximate add-on amount for one eligible user/meal per day.',
      helpMealDaily:'Add-on per eligible meal × entered number of eligible meals/users per day.',
      helpMealFoodCost:'Entered cost per meal × meal count. This is the cost subtracted by this model.',
      helpMealBalance:'Daily add-on minus entered meal cost. Labour and other costs are excluded, so this is NOT profit.',
      helpMealBreakEven:'Cost per meal at which the add-on equals the meal cost included in the scenario. Above it, the food-only balance becomes negative.',
      helpTransport:'送迎加算. The scenario first evaluates I/II from the entered conditions, then compares the add-on with gasoline for one one-way run.',
      helpNotice:'Check only when the required basic/procedural transport conditions are actually satisfied.',
      helpCapacity:'Official provider capacity. It affects the user-volume threshold used for Transportation Add-on I/II.',
      helpRiders:'Average number of eligible users carried in one one-way run.',
      helpOps:'Number of transport operations per week used to test the ≥3/week condition.',
      helpSameSite:'The 70% rule applies only in specified MHLW cases. Do not enable it unless it actually applies to the provider.',
      helpVolume:'Automatically calculated user threshold. Capacity below 20 uses 50% of capacity; otherwise the normal threshold is used.',
      helpFrequency:'Shows whether the entered frequency meets the ≥3 per week condition.',
      helpTier:'Scenario classification as I or II from the entered conditions. It does not replace official claim verification.',
      helpDistance:'Actual vehicle route distance ONE WAY. Model the return direction separately or account for it separately.',
      helpEconomy:'Kilometres travelled per litre of fuel. Example: 10 km/L.',
      helpGas:'Price per litre. The official-price button uses linked city price context for the selected period, not the provider’s actual receipt.',
      helpTransportPer:'I/II units × one-unit price × optional 70% factor. Amount per user per one-way trip.',
      helpTransportTotal:'Add-on per user × average riders for one one-way run.',
      helpFuelNeeded:'One-way distance ÷ km/L. Estimated fuel used for one one-way run.',
      helpFuelCost:'Estimated fuel volume × gasoline price per litre.',
      helpFuelBalance:'Add-on for one one-way run minus GASOLINE ONLY. Driver labour, vehicle, insurance, maintenance and other costs are excluded.',
      helpCoverage:'Add-on ÷ gasoline cost. 1× equals gasoline cost; 2× is twice gasoline cost. It does not mean all transport costs are covered.'
    },
    ja: {
      kicker:'PRACTICAL ADD-ON SCENARIO', title:'加算の実務バランス・シナリオ',
      subtitle:'確認済みのMHLW単位を、選択した地域区分の1単位単価で円換算し、食事と送迎の実務シナリオを比較します。事業所の会計上の損益を示すものではありません。',
      grade:'MHLW 地域区分', chooseGrade:'公式の級地を選択…', custom:'確認済み単価を手入力', customUnit:'1単位単価を手入力（円）', unitPrice:'1単位単価', gradeHelp:'JWRの都道府県・都市選択とは別です。事業所所在地の自治体に適用される公式級地を選択してください。',
      sourceGrades:'MHLW 地域区分', sourceMechanism:'単位から円への仕組み', sourceFee:'現行報酬',
      meal:'🍱 食事 · 食事提供体制加算', mealUnits:'30単位 / 対象利用者 / 日', mealCost:'1食あたり実費・想定費用（円）', mealCount:'1日の対象食数・利用者数', mealReq:'シナリオ要件', mealReqStatus:'チェック済み要件', mealPer:'対象1食あたり加算額', mealDaily:'1日加算額', mealFoodCost:'入力した食費', mealBalance:'食費のみの差額', mealBreakEven:'1食あたり損益分岐点', mealBreakEvenMarker:'meal break-even', mealNoCost:'1食費を入力すると食費のみの差額を計算できます。',
      transport:'🚐 送迎 · 送迎加算', notice:'必要な届出・基本的な送迎条件を満たしている', capacity:'事業所定員', riders:'片道1回あたり平均利用者数', ops:'週あたり送迎回数', sameSite:'同一敷地等70%ルールを適用', distance:'車両の片道走行距離（km）', economy:'燃費（km/L）', gas:'ガソリン（円/L）', useOfficial:'公的価格を使用', gasAuto:'選択期間・関連都市の公的ガソリン価格', gasUnavailable:'この地域・期間では自動連携できる公的ガソリン価格がありません。確認済みの値を入力してください。',
      volumeThreshold:'人数基準', frequencyRule:'週3回以上', tier:'シナリオ判定', tierI:'Ⅰ · 21単位', tierII:'Ⅱ · 10単位', tierNone:'未確認', transportPer:'利用者1人・片道あたり', transportTotal:'片道1回の加算額', fuelNeeded:'片道の燃料量', fuelCost:'ガソリン費', fuelBalance:'燃料費のみの差額', coverage:'ガソリン費カバー率', transportNeedInputs:'走行距離・燃費・ガソリン価格を入力すると燃料費のみの差額を計算できます。',
      yen:'円', liters:'L', times:'×', incomplete:'未完了シナリオ', met:'満たす', notMet:'満たさない',
      caveat:'人件費、車両購入・減価償却、保険、整備、駐車、回送、複数車両、他の加算・減算、請求時の端数処理、利用者負担は含みません。食事の差額は入力した1食費のみを対象にします。円額を利用する前に自治体の公式級地を確認してください。',
      scenarioNotProfit:'シナリオ差額 ≠ 事業所の損益',
      helpAria:'説明', howToTitle:'このブロックの使い方',
      howToIntro:'この計算は「特定の加算が概算で何円になり、シナリオに含めた関連費用とどう比べられるか」を確認するためのものです。',
      howTo1:'1. 事業所所在地の自治体に適用されるMHLW地域区分を選びます。これで単位を円に換算します。',
      howTo2:'2. 食事は、対象1食の費用と1日の対象食数・利用者数を入力します。実際に満たす要件だけをチェックします。',
      howTo3:'3. 送迎は、定員・平均利用者数・頻度・片道距離・燃費を入力します。ガソリン価格は公的価格コンテキストも利用できます。',
      howTo4:'4. 差額はシナリオとして読みます。プラスでも、含めた費用を上回るという意味であり、事業所の利益を意味しません。',
      helpBlock:'就労継続支援B型の食事提供体制加算と送迎加算を、単位から円に換算し、関連費用と比較する実務シナリオです。',
      helpGrade:'MHLWの地域区分は自治体ごとに1単位の円価を決める区分です。上部のJWR地域選択とは別です。',
      helpCustomUnit:'自治体・サービスに適用される公式の1単位単価を確認できている場合のみ使用してください。',
      helpUnitPrice:'選択した地域区分におけるMHLW 1単位の円価です。報酬単位を円に換算する係数です。',
      helpMeal:'食事提供体制加算。対象利用者1人・1日あたりの加算額を円換算し、入力した食事費と比較します。',
      helpMealCost:'比較したい1食あたりの費用です。実費または想定額を入力します。他の運営費は自動では加算されません。',
      helpMealCount:'1日に実際にこの加算の対象となる食数・利用者数です。事業所の全利用者数とは限りません。',
      helpMealReq:'現行要件の確認用チェックリストです。チェックだけで加算算定の法的要件充足を確定するものではありません。',
      helpMealPer:'30単位 × 1単位単価。対象利用者1人・1日あたりのおおよその加算額です。',
      helpMealDaily:'対象1人あたり加算額 × 入力した1日の対象食数・利用者数です。',
      helpMealFoodCost:'入力した1食費 × 食数です。このモデルで差し引く食事費です。',
      helpMealBalance:'1日加算額 − 入力した食事費。人件費などは含まないため、事業所の利益ではありません。',
      helpMealBreakEven:'加算額と、このシナリオに含めた1食費が等しくなる1食あたり費用です。これを超えると食費のみの差額はマイナスになります。',
      helpTransport:'送迎加算。入力条件からⅠ/Ⅱをシナリオ判定し、片道1回の加算額とガソリン費を比較します。',
      helpNotice:'必要な届出・基本的な送迎条件を実際に満たしている場合のみチェックしてください。',
      helpCapacity:'事業所の正式な定員です。送迎加算Ⅰ/Ⅱの人数基準に影響します。',
      helpRiders:'片道1回で送迎する対象利用者の平均人数です。',
      helpOps:'週3回以上の条件を確認するための、週あたり送迎実施回数です。',
      helpSameSite:'70%ルールはMHLWで定められた該当ケースのみです。事業所に適用されない場合はチェックしないでください。',
      helpVolume:'自動計算される人数基準です。定員20人未満では定員の50%、それ以外は通常の人数基準を使います。',
      helpFrequency:'入力した送迎頻度が週3回以上の条件を満たすか表示します。',
      helpTier:'入力条件に基づくⅠ/Ⅱのシナリオ判定です。正式な請求可否の確認を代替しません。',
      helpDistance:'車両の実際の片道走行距離です。復路は別シナリオで確認するか、別途考慮してください。',
      helpEconomy:'燃料1Lで走行できる距離（km/L）です。例: 10 km/L。',
      helpGas:'1Lあたりのガソリン価格です。公的価格ボタンは選択期間の関連都市価格を使用し、事業所の実際のレシート価格ではありません。',
      helpTransportPer:'Ⅰ/Ⅱの単位 × 1単位単価 × 必要に応じ70%係数。利用者1人・片道あたりの額です。',
      helpTransportTotal:'利用者1人あたり加算額 × 片道1回の平均利用者数です。',
      helpFuelNeeded:'片道距離 ÷ km/L。片道1回に必要な推定燃料量です。',
      helpFuelCost:'推定燃料量 × 1Lあたりガソリン価格です。',
      helpFuelBalance:'片道1回の加算額 − ガソリン費のみ。運転者人件費、車両、保険、整備等は含みません。',
      helpCoverage:'加算額 ÷ ガソリン費。1×でガソリン費と同額、2×で2倍です。送迎全体の費用をカバーする意味ではありません。'
    }
  };

  function lang(){
    try { return (typeof language !== 'undefined' && COPY[language]) ? language : 'ja'; }
    catch (_) { return 'ja'; }
  }
  function t(key){ return COPY[lang()][key] || COPY.en[key] || key; }
  function helpIcon(key){
    const text=t(key);
    return `<span class="addon-help-wrap"><button type="button" class="addon-help-button" aria-label="${esc(t('helpAria'))}" title="${esc(text)}">?</button><span class="addon-tooltip" role="tooltip">${esc(text)}</span></span>`;
  }
  function esc(value){ return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function num(value){ const n=Number(value); return Number.isFinite(n) ? n : null; }
  function nonneg(value){ const n=num(value); return n != null && n >= 0 ? n : null; }
  function positive(value){ const n=num(value); return n != null && n > 0 ? n : null; }
  function yen(value){ return Number.isFinite(value) ? new Intl.NumberFormat(lang()==='ja'?'ja-JP':lang()==='uk'?'uk-UA':'en-US',{maximumFractionDigits:0}).format(value)+' '+t('yen') : '—'; }
  function yen2(value){ return Number.isFinite(value) ? new Intl.NumberFormat(lang()==='ja'?'ja-JP':lang()==='uk'?'uk-UA':'en-US',{minimumFractionDigits:2,maximumFractionDigits:2}).format(value)+' '+t('yen') : '—'; }
  function dec(value, digits=1){ return Number.isFinite(value) ? new Intl.NumberFormat(lang()==='ja'?'ja-JP':lang()==='uk'?'uk-UA':'en-US',{maximumFractionDigits:digits}).format(value) : '—'; }
  function localized(row, base){
    if(!row) return '';
    const l=lang();
    if(!base) return row[l] || row.en || row.ja || row.uk || '';
    return row[`${base}_${l}`] || row[`${base}_en`] || row[`${base}_ja`] || row[`${base}_uk`] || '';
  }
  function getPolicy(){
    try { return (typeof policyData !== 'undefined' && policyData) ? policyData : {}; }
    catch (_) { return {}; }
  }
  function loadState(){
    const defaults={grade:'',customUnit:'',mealCost:'',mealCount:'10',mealReq:[],transportNotice:false,capacity:'20',riders:'10',ops:'5',sameSite:false,distance:'',economy:'',gas:'',gasMode:'auto'};
    try { return Object.assign(defaults, JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')); }
    catch (_) { return defaults; }
  }
  function saveState(state){ try { localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); } catch (_) {} }
  function sourceUrl(policy, key){ return policy?.sources?.[key]?.url || ''; }
  function link(url,label){ return url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : ''; }

  function unitPrice(state,econ){
    if(state.grade==='custom') return positive(state.customUnit);
    const row=(econ.regional_unit_prices||[]).find(r=>String(r.code)===String(state.grade));
    return row ? positive(row.yen_per_unit) : null;
  }

  function currentCases(policy){
    const cases=policy?.add_on_economics?.cases||[];
    return {
      meal:cases.find(x=>x.code==='meal-provision')||null,
      transport:cases.find(x=>x.code==='transportation')||null
    };
  }

  function mealRequirementsHtml(item,state){
    const reqs=item?.requirements||[];
    return reqs.map((r,i)=>`<label class="addon-balance-check"><input type="checkbox" data-meal-req="${i}" ${state.mealReq?.[i]?'checked':''}><span>${esc(localized(r,''))}</span></label>`).join('');
  }

  function gradeOptions(econ,state){
    const rows=econ.regional_unit_prices||[];
    return `<option value="">${esc(t('chooseGrade'))}</option>` + rows.map(r=>{
      const label=localized(r,'label') || r.code;
      return `<option value="${esc(r.code)}" ${String(state.grade)===String(r.code)?'selected':''}>${esc(label)} · ¥${Number(r.yen_per_unit).toFixed(2)}</option>`;
    }).join('') + `<option value="custom" ${state.grade==='custom'?'selected':''}>${esc(t('custom'))}</option>`;
  }

  function buildExplorer(host,policy,econ,state){
    const cases=currentCases(policy);
    const gradeSource=sourceUrl(policy,econ.regional_grade_source_key);
    const unitSource=sourceUrl(policy,econ.unit_payment_source_key);
    const feeSource=sourceUrl(policy,econ.current_fee_source_key);
    const mealSource=sourceUrl(policy,econ.meal?.requirements_source_key);
    const transportSource=sourceUrl(policy,econ.transport?.requirements_source_key);
    const caveat=localized(econ,'caveat') || t('caveat');

    const article=document.createElement('article');
    article.id=EXPLORER_ID;
    article.className='addon-balance-explorer';
    article.innerHTML=`
      <div class="addon-balance-head">
        <div><p class="section-kicker">${esc(t('kicker'))}</p><h3>${esc(t('title'))}${helpIcon('helpBlock')}</h3><p>${esc(t('subtitle'))}</p></div>
        <span class="addon-balance-not-profit">${esc(t('scenarioNotProfit'))}</span>
      </div>

      <details class="addon-howto" open>
        <summary>${esc(t('howToTitle'))}</summary>
        <p>${esc(t('howToIntro'))}</p>
        <ol><li>${esc(t('howTo1'))}</li><li>${esc(t('howTo2'))}</li><li>${esc(t('howTo3'))}</li><li>${esc(t('howTo4'))}</li></ol>
      </details>

      <section class="addon-grade-panel">
        <label><span>${esc(t('grade'))}${helpIcon('helpGrade')}</span><select id="addonBalanceGrade">${gradeOptions(econ,state)}</select></label>
        <label id="addonBalanceCustomWrap" ${state.grade==='custom'?'':'hidden'}><span>${esc(t('customUnit'))}${helpIcon('helpCustomUnit')}</span><input id="addonBalanceCustomUnit" type="number" min="0" step="0.01" value="${esc(state.customUnit)}"></label>
        <div class="addon-grade-value"><span>${esc(t('unitPrice'))}${helpIcon('helpUnitPrice')}</span><strong id="addonBalanceUnitPrice">—</strong></div>
        <p class="addon-grade-help">${esc(t('gradeHelp'))}</p>
        <div class="addon-balance-source-links">${link(gradeSource,t('sourceGrades'))}${link(unitSource,t('sourceMechanism'))}${link(feeSource,t('sourceFee'))}</div>
      </section>

      <div class="addon-balance-cases">
        <section class="addon-balance-case meal-scenario">
          <div class="addon-balance-case-head"><div><h4>${esc(t('meal'))}${helpIcon('helpMeal')}</h4><span>${esc(t('mealUnits'))}</span></div>${link(mealSource,t('sourceFee'))}</div>
          <div class="addon-balance-inputs two-col">
            <label><span>${esc(t('mealCost'))}${helpIcon('helpMealCost')}</span><input id="addonMealCost" type="number" min="0" step="1" value="${esc(state.mealCost)}"></label>
            <label><span>${esc(t('mealCount'))}${helpIcon('helpMealCount')}</span><input id="addonMealCount" type="number" min="0" step="1" value="${esc(state.mealCount)}"></label>
          </div>
          <details class="addon-balance-requirements" open><summary>${esc(t('mealReq'))}${helpIcon('helpMealReq')}</summary><div>${mealRequirementsHtml(cases.meal,state)}</div><small id="addonMealReqStatus">—</small></details>
          <div class="addon-balance-results">
            <div><span>${esc(t('mealPer'))}${helpIcon('helpMealPer')}</span><strong id="addonMealPer">—</strong></div>
            <div><span>${esc(t('mealDaily'))}${helpIcon('helpMealDaily')}</span><strong id="addonMealDaily">—</strong></div>
            <div><span>${esc(t('mealFoodCost'))}${helpIcon('helpMealFoodCost')}</span><strong id="addonMealCostTotal">—</strong></div>
            <div class="highlight"><span>${esc(t('mealBalance'))}${helpIcon('helpMealBalance')}</span><strong id="addonMealBalance">—</strong></div>
            <div class="highlight"><span>${esc(t('mealBreakEven'))}${helpIcon('helpMealBreakEven')}</span><strong id="addonMealBreakEven">—</strong><small data-marker="${esc(t('mealBreakEvenMarker'))}"></small></div>
          </div>
          <p id="addonMealHint" class="addon-balance-hint"></p>
        </section>

        <section class="addon-balance-case transport-scenario">
          <div class="addon-balance-case-head"><div><h4>${esc(t('transport'))}${helpIcon('helpTransport')}</h4><span>I 21 / II 10 units · one-way</span></div>${link(transportSource,t('sourceFee'))}</div>
          <label class="addon-balance-check prominent"><input id="addonTransportNotice" type="checkbox" ${state.transportNotice?'checked':''}><span>${esc(t('notice'))}${helpIcon('helpNotice')}</span></label>
          <div class="addon-balance-inputs three-col">
            <label><span>${esc(t('capacity'))}${helpIcon('helpCapacity')}</span><input id="addonCapacity" type="number" min="1" step="1" value="${esc(state.capacity)}"></label>
            <label><span>${esc(t('riders'))}${helpIcon('helpRiders')}</span><input id="addonRiders" type="number" min="0" step="0.1" value="${esc(state.riders)}"></label>
            <label><span>${esc(t('ops'))}${helpIcon('helpOps')}</span><input id="addonOps" type="number" min="0" step="1" value="${esc(state.ops)}"></label>
          </div>
          <label class="addon-balance-check"><input id="addonSameSite" type="checkbox" ${state.sameSite?'checked':''}><span>${esc(t('sameSite'))}${helpIcon('helpSameSite')}</span></label>
          <div class="addon-transport-eligibility">
            <div><span>${esc(t('volumeThreshold'))}${helpIcon('helpVolume')}</span><strong id="addonVolumeRule">—</strong></div>
            <div><span>${esc(t('frequencyRule'))}${helpIcon('helpFrequency')}</span><strong id="addonFrequencyRule">—</strong></div>
            <div class="highlight"><span>${esc(t('tier'))}${helpIcon('helpTier')}</span><strong id="addonTransportTier">—</strong></div>
          </div>
          <div class="addon-balance-inputs three-col transport-cost-inputs">
            <label><span>${esc(t('distance'))}${helpIcon('helpDistance')}</span><input id="addonDistance" type="number" min="0" step="0.1" value="${esc(state.distance)}"></label>
            <label><span>${esc(t('economy'))}${helpIcon('helpEconomy')}</span><input id="addonEconomy" type="number" min="0" step="0.1" value="${esc(state.economy)}"></label>
            <label class="gas-input"><span>${esc(t('gas'))}${helpIcon('helpGas')}</span><div><input id="addonGas" type="number" min="0" step="0.1" value="${esc(state.gas)}"><button id="addonGasOfficial" type="button">${esc(t('useOfficial'))}</button></div><small id="addonGasMeta">—</small></label>
          </div>
          <div class="addon-balance-results transport-results">
            <div><span>${esc(t('transportPer'))}${helpIcon('helpTransportPer')}</span><strong id="addonTransportPer">—</strong></div>
            <div><span>${esc(t('transportTotal'))}${helpIcon('helpTransportTotal')}</span><strong id="addonTransportTotal">—</strong></div>
            <div><span>${esc(t('fuelNeeded'))}${helpIcon('helpFuelNeeded')}</span><strong id="addonFuelNeeded">—</strong></div>
            <div><span>${esc(t('fuelCost'))}${helpIcon('helpFuelCost')}</span><strong id="addonFuelCost">—</strong></div>
            <div class="highlight"><span>${esc(t('fuelBalance'))}${helpIcon('helpFuelBalance')}</span><strong id="addonFuelBalance">—</strong></div>
            <div class="highlight"><span>${esc(t('coverage'))}${helpIcon('helpCoverage')}</span><strong id="addonFuelCoverage">—</strong></div>
          </div>
          <p id="addonTransportHint" class="addon-balance-hint"></p>
        </section>
      </div>
      <div class="addon-balance-caveat"><span class="info-icon">i</span><p>${esc(caveat)}<br><strong>${esc(t('caveat'))}</strong></p></div>`;
    host.appendChild(article);
    return article;
  }

  function bindExplorer(root,state,econ){
    const by=id=>root.querySelector('#'+id);
    const stateInputs={
      grade:by('addonBalanceGrade'), customUnit:by('addonBalanceCustomUnit'), mealCost:by('addonMealCost'), mealCount:by('addonMealCount'),
      transportNotice:by('addonTransportNotice'), capacity:by('addonCapacity'), riders:by('addonRiders'), ops:by('addonOps'), sameSite:by('addonSameSite'),
      distance:by('addonDistance'), economy:by('addonEconomy'), gas:by('addonGas')
    };
    const persist=()=>saveState(state);
    function update(){
      const price=unitPrice(state,econ);
      by('addonBalanceUnitPrice').textContent=price?yen2(price):'—';
      by('addonBalanceCustomWrap').hidden=state.grade!=='custom';

      const mealUnits=num(econ.meal?.units_per_eligible_user_day) || 30;
      const meals=nonneg(state.mealCount);
      const mealCost=nonneg(state.mealCost);
      const perMeal=price!=null?mealUnits*price:null; // meal break-even marker
      const daily=perMeal!=null&&meals!=null?perMeal*meals:null;
      const totalCost=mealCost!=null&&meals!=null?mealCost*meals:null;
      const mealBalance=daily!=null&&totalCost!=null?daily-totalCost:null;
      by('addonMealPer').textContent=perMeal!=null?yen(perMeal):'—';
      by('addonMealDaily').textContent=daily!=null?yen(daily):'—';
      by('addonMealCostTotal').textContent=totalCost!=null?yen(totalCost):'—';
      by('addonMealBalance').textContent=mealBalance!=null?yen(mealBalance):'—';
      by('addonMealBreakEven').textContent=perMeal!=null?yen(perMeal):'—';
      const reqBoxes=[...root.querySelectorAll('[data-meal-req]')];
      const marked=reqBoxes.filter(x=>x.checked).length;
      by('addonMealReqStatus').textContent=`${t('mealReqStatus')}: ${marked}/${reqBoxes.length}`;
      by('addonMealHint').textContent=mealCost==null?t('mealNoCost'):t('scenarioNotProfit');

      const capacity=positive(state.capacity),riders=nonneg(state.riders),ops=nonneg(state.ops);
      const tr=econ.transport||{};
      const threshold=capacity!=null ? (capacity < Number(tr.volume_rule?.capacity_below||20) ? capacity*Number(tr.volume_rule?.minimum_capacity_ratio_below_threshold||0.5) : Number(tr.volume_rule?.minimum_users_normal||10)) : null;
      const volumeMet=threshold!=null&&riders!=null?riders>=threshold:false;
      const freqMin=Number(tr.minimum_operations_per_week||3);
      const freqMet=ops!=null?ops>=freqMin:false;
      by('addonVolumeRule').textContent=threshold==null?'—':`${dec(threshold,1)} · ${volumeMet?t('met'):t('notMet')}`;
      by('addonFrequencyRule').textContent=ops==null?'—':`${dec(ops,0)} · ${freqMet?t('met'):t('notMet')}`;
      let tier=null,units=null;
      if(state.transportNotice){
        if(volumeMet&&freqMet){tier='I';units=Number(tr.units_i_per_user_one_way||21);}
        else if(volumeMet||freqMet){tier='II';units=Number(tr.units_ii_per_user_one_way||10);}
      }
      by('addonTransportTier').textContent=tier==='I'?t('tierI'):tier==='II'?t('tierII'):t('tierNone');
      const factor=state.sameSite?Number(tr.same_site_factor||0.7):1;
      const perRider=price!=null&&units!=null?price*units*factor:null;
      const runTotal=perRider!=null&&riders!=null?perRider*riders:null;
      by('addonTransportPer').textContent=perRider!=null?yen(perRider):'—';
      by('addonTransportTotal').textContent=runTotal!=null?yen(runTotal):'—';

      const distance=positive(state.distance),economy=positive(state.economy),gas=positive(state.gas);
      const liters=distance!=null&&economy!=null?distance/economy:null;
      const fuel=liters!=null&&gas!=null?liters*gas:null;
      const fuelBalance=runTotal!=null&&fuel!=null?runTotal-fuel:null;
      const coverage=runTotal!=null&&fuel!=null&&fuel>0?runTotal/fuel:null;
      by('addonFuelNeeded').textContent=liters!=null?`${dec(liters,2)} ${t('liters')}`:'—';
      by('addonFuelCost').textContent=fuel!=null?yen(fuel):'—';
      by('addonFuelBalance').textContent=fuelBalance!=null?yen(fuelBalance):'—';
      by('addonFuelCoverage').textContent=coverage!=null?`${dec(coverage,2)}${t('times')}`:'—';
      by('addonTransportHint').textContent=(distance==null||economy==null||gas==null)?t('transportNeedInputs'):t('scenarioNotProfit');
    }

    stateInputs.grade.addEventListener('change',e=>{state.grade=e.target.value;persist();update();});
    stateInputs.customUnit.addEventListener('input',e=>{state.customUnit=e.target.value;persist();update();});
    stateInputs.mealCost.addEventListener('input',e=>{state.mealCost=e.target.value;persist();update();});
    stateInputs.mealCount.addEventListener('input',e=>{state.mealCount=e.target.value;persist();update();});
    stateInputs.transportNotice.addEventListener('change',e=>{state.transportNotice=e.target.checked;persist();update();});
    stateInputs.capacity.addEventListener('input',e=>{state.capacity=e.target.value;persist();update();});
    stateInputs.riders.addEventListener('input',e=>{state.riders=e.target.value;persist();update();});
    stateInputs.ops.addEventListener('input',e=>{state.ops=e.target.value;persist();update();});
    stateInputs.sameSite.addEventListener('change',e=>{state.sameSite=e.target.checked;persist();update();});
    stateInputs.distance.addEventListener('input',e=>{state.distance=e.target.value;persist();update();});
    stateInputs.economy.addEventListener('input',e=>{state.economy=e.target.value;persist();update();});
    stateInputs.gas.addEventListener('input',e=>{state.gas=e.target.value;state.gasMode='manual';persist();updateGasMeta(root,state,null);update();});
    root.querySelectorAll('[data-meal-req]').forEach(box=>box.addEventListener('change',()=>{
      state.mealReq=[...root.querySelectorAll('[data-meal-req]')].map(x=>x.checked);persist();update();
    }));
    by('addonGasOfficial').addEventListener('click',()=>{state.gasMode='auto';state.gas='';persist();void loadOfficialGas(root,state,update);});
    update();
    void loadOfficialGas(root,state,update);
  }

  function updateGasMeta(root,state,data){
    const el=root.querySelector('#addonGasMeta'); if(!el)return;
    if(state.gasMode==='manual') { el.textContent=t('custom'); return; }
    if(data?.last){
      const period=`${String(data.last.date).slice(0,7)}`;
      el.textContent=`${t('gasAuto')}: ${period}`;
    } else el.textContent=t('gasUnavailable');
  }

  async function loadOfficialGas(root,state,update){
    if(state.gasMode!=='auto'){updateGasMeta(root,state,null);return;}
    const serial=++gasRequestSerial;
    try{
      if(typeof costEvidenceTargets!=='function'||typeof loadDatasetObservations!=='function'||typeof costEvidenceSlice!=='function') throw new Error('cost evidence helpers unavailable');
      const targets=costEvidenceTargets();
      if(!targets?.retail) throw new Error('no linked retail scope');
      const rows=await loadDatasetObservations('retail-prices',targets.retail);
      if(serial!==gasRequestSerial||!document.getElementById(EXPLORER_ID))return;
      const slice=costEvidenceSlice(rows,GAS_INDICATOR); // gas auto evidence marker
      const last=slice.series?.at(-1)||null;
      if(last&&Number.isFinite(Number(last.value))){
        state.gas=String(Number(last.value));
        const input=root.querySelector('#addonGas'); if(input)input.value=state.gas;
        saveState(state);updateGasMeta(root,state,{last});update();
      } else updateGasMeta(root,state,null);
    }catch(_){ updateGasMeta(root,state,null); }
  }

  function renderExplorer(){
    scheduled=false;
    const host=document.getElementById('addonEconomicsGrid');
    if(!host||document.getElementById(EXPLORER_ID))return;
    const policy=getPolicy();
    const econ=policy?.unit_economics;
    if(!econ||!Array.isArray(econ.regional_unit_prices)||!econ.regional_unit_prices.length)return;
    const state=loadState();
    const root=buildExplorer(host,policy,econ,state);
    bindExplorer(root,state,econ);
  }

  function schedule(){
    if(scheduled)return;scheduled=true;
    window.setTimeout(renderExplorer,0);
  }

  function boot(){
    const host=document.getElementById('addonEconomicsGrid');
    if(!host){window.setTimeout(boot,100);return;}
    new MutationObserver(schedule).observe(host,{childList:true});
    schedule();
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
