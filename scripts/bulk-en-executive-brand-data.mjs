import fs from "node:fs";

const path = new URL("../lib/executive-brand-data.ts", import.meta.url);
let s = fs.readFileSync(path, "utf8");

/** Longest keys first */
const pairs = [
  ["Визит в ДЦ состоялся", "Showroom visit completed"],
  ["Онлайн-офферы сформированы", "Online offers captured"],
  ["Использовано субсидий", "Subsidy utilization"],
  ["Выдано автокредитов", "Retail finance contracts"],
  ["412 активных точек · 8 федеральных округов", "412 active outlets · 8 federal districts"],
  ["428 активных точек · розница усилена", "428 active outlets · retail coverage expanded"],
  ["396 активных точек · кредитные витрины", "396 active outlets · finance-led showrooms"],
  ["312 премиальных салонов · узкая сеть", "312 premium salons · concentrated network"],
  ["468 активных точек · региональная плотность", "468 active outlets · regional density"],
  ["186 активных точек · нишевое покрытие", "186 active outlets · niche footprint"],
  ["268 салонов · премиальная линейка", "268 salons · premium line"],
  ["124 пилотные точки · запуск бренда", "124 pilot sites · brand launch"],
  ["Прогноз апгрейда (6 мес.)", "Upgrade forecast (6 mo.)"],
  ["Средний цикл владения", "Avg. ownership cycle"],
  ["Скорость созревания", "Time-to-maturity"],
  ["Повторная покупка", "Repeat purchase"],
  ["Портфель факторинга", "Factoring book"],
  ["Комиссия партнёра", "Partner commission"],
  ["Продажи авто (шт.)", "Vehicle sales (units)"],
  ["Продажи КАСКО", "CASCO policies sold"],
  ["Доля в кредит", "Finance penetration"],
  ["Субсидии (выдача)", "Subsidies (disbursed)"],
  ["Субсидии (план)", "Subsidies (plan)"],
  ["Объём лизинга", "Lease volume"],
  ["Доп. услуги", "Ancillary revenue"],
  ["Контакт установлен", "Contact established"],
  ["Визит записан", "Appointment booked"],
  ["Автомобиль выдан", "Vehicle delivered"],
  ["АвтоГранд Холдинг", "AutoGrand Holding"],
  ["Рольф · Москва", "Rolf · Moscow"],
  ["Авилон Групп", "Avilon Group"],
  ["ТрансТехСервис", "TransTechService"],
  ["Москва и МО", "Moscow & Moscow Oblast"],
  ["СПб и СЗ", "St. Petersburg & Northwest"],
  ["открытые данные", "Public market data"],
  ["NPS (динамика)", "NPS (trend)"],
  ["медиана по портфелю", "Portfolio median"],
  ["клиентов с высокой вероятностью", "High-propensity accounts"],
  ["до готовности к trade-in", "To trade-in readiness"],
  ["за 24 месяца", "Trailing 24 months"],
  ["массовый сегмент · быстрый обмен", "Mass segment · rapid turnover"],
  ["OMODA C5 / C7 cross-sell", "OMODA C5 / C7 cross-sell"],
  ["короче портфеля", "Below portfolio average"],
  ["сильная витрина и сервис", "Strong showroom & service"],
  ["+3 п.п. · розница", "+3 pp · retail"],
  ["кредитные программы · длинный хвост", "Finance programs · long tail"],
  ["TENET T7 / T9 семейство", "TENET T7 / T9 family"],
  ["выше портфеля", "Above portfolio average"],
  ["ниже OMODA · выше чек", "Below OMODA · higher ticket"],
  ["+2 п.п. · контроль субсидий", "+2 pp · subsidy control"],
  ["премиальный удерживающий эффект", "Premium retention effect"],
  ["дольше цикл принятия", "Longer decision cycle"],
  ["VIP-программы", "VIP programs"],
  ["+3 п.п. · сервис премиум", "+3 pp · premium service"],
  ["корпоративный и лизинговый парк", "Fleet & lease mix"],
  ["корпоративные контракты", "Fleet contracts"],
  ["ниже премиума", "Below premium benchmark"],
  ["B2B перевыбор", "B2B reselection"],
  ["+2 п.п. · регионы", "+2 pp · regions"],
  ["ранний бренд · короткий парк", "Early brand · young parc"],
  ["узкий сегмент early adopters", "Narrow early-adopter segment"],
  ["быстрее созревание спроса", "Faster demand maturation"],
  ["база ещё формируется", "Customer base still forming"],
  ["+5 п.п. · рост лояльности", "+5 pp · loyalty build"],
  ["премиальный LTV", "Premium LTV"],
  ["TENET PLUS комплектации", "TENET PLUS trims"],
  ["выше среднего OEM", "Above OEM average"],
  ["апгрейд внутри линейки", "In-line upgrades"],
  ["+3 п.п. · премиум-сервис", "+3 pp · premium service"],
  ["новый парк · ранние продажи", "Young parc · early-cycle sales"],
  ["мало истории · модель прогноза", "Limited history · modelled forecast"],
  ["длинный цикл доверия", "Extended trust cycle"],
  ["бренд на стадии запуска", "Brand in launch phase"],
  ["+4 п.п. · стартовая волна", "+4 pp · launch cohort"],
  ["+3 п.п. за квартал", "+3 pp QoQ"],
  ["−3,4% · выгодно", "−3.4% · favorable"],
  ["Поволжье", "Volga"],
  ['region: "Юг"', 'region: "South"'],
  ['region: "Урал"', 'region: "Urals"'],
];

for (const [a, b] of pairs) {
  if (!s.includes(a)) {
    console.warn("missing:", a);
  }
  s = s.split(a).join(b);
}

/** Funnel timing / conversion strings (comma decimals → English) */
for (const [a, b] of [
  ["18,4 дня", "18.4 days"],
  ["16,9 дня", "16.9 days"],
  ["19,8 дня", "19.8 days"],
  ["21,2 дня", "21.2 days"],
  ["17,6 дня", "17.6 days"],
  ["22,6 дня", "22.6 days"],
  ["20,4 дня", "20.4 days"],
  ["24,1 дня", "24.1 days"],
  ["19,0%", "19.0%"],
  ["20,3%", "20.3%"],
  ["15,3%", "15.3%"],
  ["19,7%", "19.7%"],
  ["21,3%", "21.3%"],
  ["13,4%", "13.4%"],
  ["19,9%", "19.9%"],
  ["9,8%", "9.8%"],
]) {
  s = s.split(a).join(b);
}

s = s.replace(/(\d+),(\d+)% плана/g, "$1.$2% of plan");

s = s.replace(/(\d),(\d) года/g, "$1.$2 yrs");
s = s.replace(/(\d),(\d) мес\./g, "$1.$2 mo.");

/** Units */
s = s.split("договоров").join("contracts");
s = s.split("млрд ₽").join("B ₽");
s = s.split("млн ₽").join("M ₽");
s = s.split("полисов").join("policies");

/** Remaining «п.п.» → pp */
s = s.replace(/\+(\d+) п\.п\./g, "+$1 pp");

/** Comments */
s = s.replace("холдинг-level mock", "holding-level mock");
s = s.replace(
  "Структурированный мок по бренду: дилеры, воронка, финансы, жизненный цикл, рынок,\n * пресеты аналитического ряда и масштаб карты. KPI-ряды — `getExecutiveKpis` в\n * `kpi-brand-datasets.ts`; полный срез — `getExecutiveBrandDataWithKpis`.",
  "Structured mock by brand: dealers, funnel, finance, lifecycle, market,\n * analytics presets and choropleth scale. KPI rows come from `getExecutiveKpis` in\n * `kpi-brand-datasets.ts`; full slice via `getExecutiveBrandDataWithKpis`."
);

fs.writeFileSync(path, s);
console.log("done");
