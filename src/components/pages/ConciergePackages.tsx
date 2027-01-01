"use client";

import { useState, useRef } from "react";
import { useLang } from "@/lib/i18n";

const t = (ru: string, en: string) => ({ ru, en });
const PACKS = [
  {
    name: "SOLO", img: "/assets/alis/work_makeup_bun.jpg",
    who: t("Персональный образ", "Personal look"),
    summary: t("Мастер приедет к вам домой, в отель, офис или на съёмку. Выберите макияж, укладку или полный образ.", "One artist comes to your home, hotel, office or shoot for makeup, styling or both."),
    price: t("от 5 000 ₽", "from 5,000 ₽"),
    details: [
      t("Для одного гостя на выпускной, фотосессию, деловую встречу, вечер или просто для себя.", "For one guest getting ready for graduation, a shoot, a meeting, a night out or a personal occasion."),
      t("Перед макияжем мастер подготовит кожу и оформит брови. Свет и оборудование привезёт с собой.", "Your artist brings lighting and equipment and prepares your skin and brows before makeup."),
      t("До 15 минут на финальные поправки перед выходом.", "Up to 15 minutes for final touch-ups."),
    ],
    rates: [
      ["Solo Makeup", t("Макияж · 45–60 мин", "Makeup · 45–60 min"), t("от 5 000 ₽", "from 5,000 ₽")],
      ["Solo Style", t("Укладка · 30–60 мин", "Styling · 30–60 min"), t("от 5 000 ₽", "from 5,000 ₽")],
      ["Solo Complete", t("Макияж и укладка · 1,5–2 ч", "Makeup and styling · 1.5–2 hrs"), t("от 10 000 ₽", "from 10,000 ₽")],
    ],
  },
  {
    name: "BRIDAL", img: "/assets/alis/img_2746.jpg",
    who: t("Свадебный день", "Wedding day"),
    summary: t("Макияж и причёска для невесты. Можно добавить репетицию, сопровождение и сборы гостей.", "Bridal hair and makeup with optional trial, touch-ups and styling for guests."),
    price: t("от 20 000 ₽ для невесты", "from 20,000 ₽ for the bride"),
    details: [
      t("Согласуем план сборов с организатором или фотографом. В день свадьбы подготовим кожу, сделаем макияж и причёску. Привезём профессиональный свет.", "We plan the schedule with your planner or photographer and bring professional lighting for skin prep, makeup and hair on the day."),
      t("В Complete заранее отрепетируем макияж и причёску, внесём правки, оформим брови и поправим образ в согласованные часы.", "Complete includes a hair and makeup trial with adjustments, brow shaping and touch-ups during agreed hours."),
      t("Второй образ в тот же день, включая частичную смену для вечеринки, стоит дополнительно 50% от тарифа основной услуги.", "A second look on the same day, including a partial change for the after-party, costs an additional 50% of the main service rate."),
    ],
    rates: [
      ["Bridal Essential", t("Макияж и причёска в день свадьбы", "Wedding day hair and makeup"), t("от 20 000 ₽", "from 20,000 ₽")],
      ["Bridal Complete", t("Репетиция, свадебный образ, брови и сопровождение", "Trial, wedding look, brows and touch-ups"), t("от 25 000 ₽", "from 25,000 ₽")],
      ["Bridal Family", t("Макияж или укладка для мамы и подружек невесты", "Makeup or styling for mothers and bridesmaids"), t("от 5 000 ₽ за гостя", "from 5,000 ₽ per guest")],
      ["Bridal Family", t("Макияж и укладка вместе", "Makeup and styling together"), t("от 10 000 ₽ за гостя", "from 10,000 ₽ per guest")],
    ],
  },
  {
    name: "TEAM", img: "/assets/alis/img_3283.jpg",
    who: t("Группы и мероприятия", "Groups and events"),
    summary: t("Несколько мастеров готовят гостей одновременно. Координатор следит за графиком.", "Artists work in parallel while a coordinator keeps everyone on schedule."),
    price: t("от 5 000 ₽ за гостя · от 5 человек", "from 5,000 ₽ per guest · groups of 5+"),
    details: [
      t("Для свадеб, девичников, корпоративов, съёмок, показов и закрытых мероприятий.", "For weddings, hen parties, corporate events, shoots, runway shows and private events."),
      t("Подберём число мастеров под размер группы и время сборов. Координатор составит график записи и будет на площадке.", "We size the team to your group and schedule. An on-site coordinator manages appointment slots."),
      t("Привезём свет и оборудование для мобильных рабочих мест. Мастера работают в единой форме и создают образы по согласованному образцу.", "We bring lighting and mobile workstations. Our uniformed artists follow the agreed visual reference."),
    ],
    rates: [
      ["Team Group", t("Одновременные сборы группы от 5 человек", "Parallel appointments for groups of 5+"), t("от 5 000 ₽ за гостя", "from 5,000 ₽ per guest")],
      ["Team Event", t("Бьюти-зона на мероприятии", "Event beauty corner"), t("от 6 000 ₽ в час", "from 6,000 ₽ per hour")],
      ["Team Backstage", t("Команда на показ или съёмку на полный день", "Full-day team for a show or shoot"), t("от 45 000 ₽ в день", "from 45,000 ₽ per day")],
    ],
  },
  {
    name: "DESTINATION", img: "/assets/tild6530-383_-2___1_.jpg",
    who: t("Другой город или страна", "Out of town or abroad"),
    summary: t("Приедем на вашу площадку с командой и оборудованием. Доступны Solo, Bridal и Team.", "We travel to your venue with equipment for Solo, Bridal or Team."),
    price: t("Индивидуальный расчёт", "Custom quote"),
    details: [
      t("Для свадеб за рубежом, фестивалей, недель моды и съёмок. Заранее согласуем график, подготовим оборудование и расходные материалы.", "For overseas weddings, festivals, fashion weeks and shoots. We agree the schedule and prepare equipment and supplies in advance."),
      t("На крупных и ответственных событиях предусмотрен резервный специалист.", "Large or high-stakes events include a backup artist."),
      t("К тарифу Solo, Bridal или Team добавляется надбавка за выезд каждого специалиста. Перелёт, проживание, питание и трансфер команды заказчик оплачивает по факту.", "Each artist’s travel fee is added to the Solo, Bridal or Team rate. The client covers actual flights, accommodation, meals and transfers."),
      t("За рубежом возможна оплата в евро. Срок подготовки уточняйте заранее, особенно для Канн и недель моды.", "Payment in euros is available abroad. Check lead times early, especially for Cannes and fashion weeks."),
    ],
    rates: [
      ["Destination", t("Выезд каждого специалиста", "Travel per artist"), t("По расчёту", "Custom quote")],
      ["", t("Подготовка поездки", "Travel planning"), t("Обычно от 4 недель", "Usually 4+ weeks")],
      ["", t("Предоплата за дату", "Booking deposit"), t("30% общей суммы", "30% of total")],
    ],
  },
] as const;

const terms = [
  t("Цены ориентировочные для России. Для Москвы, Санкт-Петербурга и премиальных площадок стоимость рассчитываем индивидуально.", "Indicative rates for Russia. Moscow, St Petersburg and premium venues are quoted individually."),
  t("Дата закрепляется после предоплаты 30%. Остаток оплачивается в день услуги. При отмене менее чем за 72 часа предоплата не возвращается согласно клиентскому соглашению.", "A 30% deposit secures the date. Balance due on the day. Under the client agreement the deposit is non-refundable for cancellations less than 72 hours ahead."),
  t("При опоздании время работы сокращается, цена сохраняется. Ожидание сверх 30 минут — от 500 ₽ за каждые 30 минут.", "Late arrival shortens the appointment without reducing the fee. Waiting beyond 30 minutes costs from 500 ₽ per 30 minutes."),
  t("До 7:00 и после 22:00 доплата 20%, в праздники — 30–50%. За пределами согласованной зоны города оплачиваются фактические транспортные расходы.", "A 20% surcharge applies before 7 am or after 10 pm and 30–50% on holidays. Actual transport costs apply outside the agreed city zone."),
  t("Партнёрам, включая агентства, фотографов и видеографов, за рекомендацию выплачивается 10% от стоимости оказанных услуг по каждому состоявшемуся заказу.", "Referral partners, including agencies, photographers and videographers, receive 10% of services delivered on each completed booking."),
];

export default function ConciergePackages() {
  const { lang } = useLang();
  const en = lang === "en";
  const [cur, setCur] = useState(0);
  const p = PACKS[cur];
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section id="uslugi" className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto grid w-[96%] max-w-[1760px] gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-4">
        <h2 className="sr-only">{en ? "Service packages" : "Пакеты услуг"}</h2>

        {/* Слева: список тарифов — белая карточка с тенью; тариф выбирается нажатием,
            выбранный — тёмная плашка */}
        <div className="r-reveal flex flex-col gap-2 rounded-[28px] border border-[#17191a]/[0.06] bg-white p-3 sm:p-4 lg:p-5">
          {PACKS.map((x, i) => {
            const on = i === cur;
            return (
              <button
                key={x.name}
                type="button"
                onClick={() => setCur(i)}
                aria-pressed={on}
                className={`group flex w-full flex-1 items-center justify-between gap-6 rounded-[16px] sm:rounded-[12px] lg:rounded-[8px] px-5 py-4 text-left outline-none transition-colors duration-500 ease-[cubic-bezier(.22,.61,.36,1)] focus-visible:ring-2 focus-visible:ring-[#17191a]/30 sm:px-7 sm:py-6 lg:px-8 ${
                  on ? "bg-[#17191a] text-white" : "bg-white text-[#17191a] hover:bg-[#f6f4f1]"
                }`}
              >
                <span className="min-w-0">
                  <span className={`block font-display text-[18px] [overflow-wrap:anywhere] uppercase leading-tight tracking-[0.05em] transition-colors duration-500 sm:text-[28px] lg:text-[clamp(24px,2.1vw,36px)] ${on ? "text-white" : "text-[#17191a]/70 group-hover:text-[#17191a]/70"}`}>
                    {x.name}
                  </span>
                  <span className={`mt-2 block text-[11.5px] leading-[1.45] transition-colors duration-500 sm:text-[13px] ${on ? "text-white/70" : "text-[#17191a]/65"}`}>{x.who[lang]}</span>
                </span>
                <span aria-hidden className={`shrink-0 text-[18px] transition-all duration-500 ease-[cubic-bezier(.22,.61,.36,1)] ${on ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-40"}`}>→︎</span>
              </button>
            );
          })}
        </div>

        {/* Справа: фото и описание выбранного тарифа */}
        <div className="r-reveal relative min-h-[460px] overflow-hidden rounded-[28px] bg-[#17191a] text-white sm:min-h-[540px] lg:min-h-0">
          {PACKS.map((x, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={x.img}
              src={x.img}
              alt={i === cur ? `${x.name} — ÁLIS BEAUTY` : ""}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-[1400ms] ease-[cubic-bezier(.22,.61,.36,1)]"
              style={{ opacity: i === cur ? 1 : 0, scale: i === cur ? "1" : "1.04" }}
            />
          ))}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/70" />

          <div key={cur} className="relative flex h-full min-h-[inherit] flex-col justify-between p-6 sm:p-9 lg:p-10">
            <div className="max-w-[42ch] animate-[pk-in_.25s_ease-out_both]" aria-live="polite">
              <p className="max-w-[46ch] !text-[13px] !font-normal !leading-[1.5] sm:!text-[15px]">{p.summary[lang]}</p>
              <p className="mt-2 font-medium">{p.price[lang]}</p>
              <button type="button" aria-haspopup="dialog" aria-controls="package-info"
                onClick={() => { dialog.current?.showModal(); dialog.current?.scrollTo(0, 0); }}
                className="mt-2 inline-flex min-h-11 items-center gap-3 text-sm underline underline-offset-4 hover:text-white/80">
                {en ? "View details" : "Подробнее"} <span aria-hidden>→</span>
              </button>
            </div>

            <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-2 sm:gap-3">
              <a href={en ? "/docs/alis-beauty-proposal-en.pdf" : "/docs/alis-beauty-kp.pdf"} target="_blank" rel="noopener noreferrer" aria-label={en ? "Download the B2B commercial proposal" : "Скачать коммерческое предложение B2B"} className="flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-[12px] border border-white bg-white px-6 py-3 text-center text-[13px] font-medium leading-tight text-[#17191a] transition-colors duration-300 hover:bg-transparent hover:text-white sm:min-h-12 sm:text-[14px]">
                {en ? "Download B2B proposal" : "Скачать КП B2B"}
              </a>
              <a href="#calc" aria-label={en ? "Get a quote for a private event" : "Рассчитать стоимость частного мероприятия"} className="flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-[12px] border border-white/70 bg-white/[0.18] px-6 py-3 text-center text-[13px] font-medium leading-tight text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#17191a] sm:min-h-12 sm:text-[14px]">
                {en ? "Quote an event" : "Рассчитать выезд"}
              </a>
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dialog} id="package-info" aria-labelledby="package-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[94vw] max-w-[700px] overflow-y-auto overscroll-contain rounded-[24px] bg-white p-0 text-[#17191a] shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-black/10 bg-white px-5 py-4 sm:px-8">
          <div>
            <h3 id="package-title" className="text-xl tracking-wider">{p.name}</h3>
            <p className="text-sm text-black/65">{p.who[lang]}</p>
          </div>
          <button type="button" aria-label={en ? "Close" : "Закрыть"} onClick={() => dialog.current?.close()}
            className="size-11 shrink-0 rounded-full bg-[#f6f4f1] text-2xl hover:bg-[#17191a] hover:text-white">×</button>
        </div>
        <div className="space-y-5 px-5 py-6 text-sm leading-relaxed sm:px-8 sm:text-[15px]">
          <dl className="divide-y divide-black/10 rounded-2xl bg-[#f6f4f1] px-4">
            {p.rates.map(([name, description, price]) => (
              <div key={description.ru} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                <dt>{name && <strong className="block font-medium">{name}</strong>}<span className="text-black/70">{description[lang]}</span></dt>
                <dd className="shrink-0 font-medium">{price[lang]}</dd>
              </div>
            ))}
          </dl>
          <ul className="list-disc space-y-2 pl-5 marker:text-black/40">
            {p.details.map(item => <li key={item.ru}>{item[lang]}</li>)}
          </ul>
          <details key={cur} className="border-y border-black/10 py-4">
            <summary className="cursor-pointer font-medium">{en ? "Booking, surcharges and cancellation" : "Бронирование, доплаты и отмена"}</summary>
            {terms.map(item => <p key={item.ru} className="mt-3 text-black/75">{item[lang]}</p>)}
            <a className="mt-3 block underline" href="mailto:alisbeautyclub@gmail.com">alisbeautyclub@gmail.com</a>
          </details>
          <a href="#calc" onClick={() => dialog.current?.close()} className="block rounded-xl bg-[#17191a] action-pad text-center text-white">
            {en ? "Get a quote" : "Рассчитать выезд"}
          </a>
        </div>
      </dialog>
      <style>{`@keyframes pk-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }`}</style>
    </section>
  );
}
