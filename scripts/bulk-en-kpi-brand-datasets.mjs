import fs from "node:fs";

const path = new URL("../lib/kpi-brand-datasets.ts", import.meta.url);
let s = fs.readFileSync(path, "utf8");

const pairs = [
  ["Высокая нагрузка на субсидии · мониторинг burn", "Elevated subsidy load · burn watch"],
  ["Региональные программы · контроль перерасхода", "Regional programs · overspend control"],
  ["Ниже среднего OEM — быстрый оборот дебиторки", "Below OEM average — fast receivables turnover"],
  ["Ниже среднего — доступные наличные программы", "Below average — accessible cash programs"],
  ["Ниже портфеля — упор на наличные и trade-in", "Below portfolio — cash & trade-in mix"],
  ["Субсидии в рамках плана · дисциплина выплат", "Subsidies within plan · payout discipline"],
  ["Розница · высокая оборачиваемость витрины", "Retail · high showroom velocity"],
  ["Страховки и КАСКО · высокая вовлечённость", "Insurance & CASCO · deep attach"],
  ["Премиальный микс · ниже объём, выше маржа", "Premium mix · lower volume, higher margin"],
  ["Ниже плана — устойчивый премиальный спрос", "Below plan — resilient premium demand"],
  ["Массовый сегмент · региональная плотность", "Mass segment · regional density"],
  ["Сервисные контракты · продлённая гарантия", "Service contracts · extended warranty"],
  ["Плотная интеграция с банковсками стеками", "Tight bank-stack integration"],
  ["Сильный чек · кросс-продажи аксессуаров", "Strong ticket · accessory cross-sell"],
  ["Низкая доля факторинга в обороте бренда", "Low factoring share of brand turnover"],
  ["Программы поддержки · контроль лимитов", "Support programs · limit governance"],
  ["Банки · страхование · сервисные пакеты", "Banks · insurance · service bundles"],
  ["Высокая потребность дилеров в оборотке", "High dealer working-capital demand"],
  ["Массовый чек · высокая оборачиваемость", "Mass-market ticket · high velocity"],
  ["РФ · дилерская сеть · консолидировано", "RU · dealer network · consolidated"],
  ["Премиальные программы · длинный срок", "Premium programs · extended tenor"],
  ["Консервативное использование лимитов", "Conservative limit utilization"],
  ["Нишевый портфель · сезонная просадка", "Niche portfolio · seasonal softness"],
  ["Премиальные субсидии на комплектации", "Premium subsidies on trims"],
  ["Кредитные воронки · ускорение выдач", "Credit funnels · faster approvals"],
  ["Выручка OEM + финансовые продукты", "OEM revenue + financial products"],
  ["Сбалансированная загрузка лимитов", "Balanced limit utilization"],
  ["Entry-сегмент · агрессивные акции", "Entry segment · aggressive promos"],
  ["Дилеры активно финансируют запасы", "Dealers actively funding inventory"],
  ["Лидер OEM по кредитной конверсии", "OEM leader in finance conversion"],
  ["Дилеры активно используют лимиты", "Dealers actively drawing limits"],
  ["Узкий круг партнёрских продуктов", "Narrow partner product set"],
  ["Стандартные банковские программы", "Standard bank programs"],
  ["VIP-сервисы · доп. оборудование", "VIP services · add-on equipment"],
  ["Базовые пакеты · масштаб сделок", "Core bundles · deal scale"],
  ["Рост среднего финансового чека", "Rising average finance ticket"],
  ["Объём компенсирует средний чек", "Volume offsets average ticket"],
  ["Апгрейд-линейка · фокус на LTV", "Upgrade ladder · LTV focus"],
  ["Маркетинговые субсидии на вход", "Marketing subsidies on acquisition"],
  ["Одобренные сделки / отгрузки", "Approved deals / retail deliveries"],
  ["Расширенные лимиты одобрения", "Expanded approval limits"],
  ["Комиссионный доход партнёра", "Partner commission income"],
  ["Дилерский оборотный капитал", "Dealer working capital"],
  ["Лидер OEM по GMV на единицу", "OEM leader in GMV per unit"],
  ["Базовые финансовые продукты", "Core financial products"],
  ["Стабильная кредитная база", "Stable finance base"],
  ["Ограниченный пул программ", "Limited program pool"],
  ["Узкая география поставок", "Narrow supply geography"],
  ["Премиальные комплектации", "Premium specifications"],
  ["Проникновение кредита", "Finance penetration"],
  ["Использовано субсидий", "Subsidy utilization"],
  ["Продажи автомобилей", "Vehicle sales"],
  ["Портфель факторинга", "Factoring book"],
  ["к прошлому месяцу", "vs prior month"],
  ["к прошлой неделе", "vs prior week"],
];

for (const [a, b] of pairs) {
  s = s.split(a).join(b);
}

fs.writeFileSync(path, s);
console.log("done");
