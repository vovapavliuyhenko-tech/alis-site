"use client";
// КОНФИГУРАТОР ПОДАРОЧНОГО БОКСА (магазин, #box) — по принципу Apple Store: справа всегда ОДИН шаг
// (размер →︎ цвет →︎ наполнение →︎ открытка и доставка →︎ контакты), слева — сама коробка (S заметно меньше M; когда выбрано
// средство — «открывается»). Внизу — строка-итог и кнопки «Назад / Далее». Ничего лишнего на экране.
// Заявка уходит менеджеру (CRM, тип «shop»): он подтверждает наличие, упаковку, открытку и стоимость.
import { useState } from "react";
import { useShop, boxCartId } from "@/lib/shop";
import { useLang } from "@/lib/i18n";
import { BOX_COLORS, BOX_GROUPS, BOX_SIZES, type BoxColor, type BoxSize } from "@/lib/boxProducts";

const ALL = BOX_GROUPS.flatMap((g) => g.items);
// В выбор попадают только товары с фото (без фото карточка выглядит пустой); пустые вкладки скрыты
const GROUPS = BOX_GROUPS.map((g) => ({ ...g, items: g.items.filter((p) => p.img) })).filter((g) => g.items.length);
const STEPS = ["Размер", "Цвет", "Наполнение"];

// Английские подписи групп, размеров и цветов (данные — в boxProducts.ts)
const EN: Record<string, string> = {
  "Уход за волосами": "Hair care", "Кожа головы": "Scalp", "Макияж LUVU": "LUVU makeup", "Уход за лицом": "Face care",
  "Размер S": "Size S", "Размер M": "Size M", "16 × 9 см": "16 × 9 cm", "30 × 16 см": "30 × 16 cm",
  "Красный": "Red", "Розовый": "Pink", "Голубой": "Light blue", "Зелёный": "Green",
};

export default function BoxBuilder() {
  const { lang } = useLang();
  const shop = useShop();
  const en = lang === "en";
  const T = (ru: string, e: string) => (en ? e : ru);
  const tr = (ru: string) => (en ? EN[ru] ?? ru : ru);
  const [step, setStep] = useState(0);
  const [size, setSize] = useState<BoxSize>("M");
  const [color, setColor] = useState<BoxColor>("pink");
  const [items, setItems] = useState<string[]>([]);
  const [group, setGroup] = useState(0);
  const sizeDef = BOX_SIZES.find((s) => s.id === size)!;
  const pickSize = (s: BoxSize) => {
    setSize(s);
    const def = BOX_SIZES.find((x) => x.id === s)!;
    if (!def.colors.includes(color)) setColor(def.colors[0]);
  };
  const toggle = (it: string) => setItems((cur) => (cur.includes(it) ? cur.filter((x) => x !== it) : [...cur, it]));
  const opened = items.length > 0;
  const img = `/assets/box/box_${color}_${opened ? "open" : "closed"}.jpg`;
  const canNext = step === 2 ? items.length > 0 : true;
  const [nudge, setNudge] = useState(0); // «покачать» подсказку, если нажали «Далее» без наполнения
  const next = () => {
    if (!canNext) { setNudge((n) => n + 1); return; }
    if (step === 2) {
      shop.add(boxCartId(size, color, items));
      shop.openCart();
      return;
    }
    setStep((s) => s + 1);
  };

  const card = (on: boolean) =>
    `rounded-[16px] border p-5 text-left transition-all duration-300 ${on ? "border-[#17191a] ring-1 ring-[#17191a]" : "border-[#17191a]/12 hover:border-[#17191a]/40"}`;
  const count = items.length;
  const total = items.reduce((sum, it) => sum + (ALL.find((x) => x.name === it)?.price || 0), 0);
  const partial = items.some((it) => !ALL.find((x) => x.name === it)?.price);
  const word = en ? (count === 1 ? "product" : "products") : count % 10 === 1 && count % 100 !== 11 ? "средство" : [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100) ? "средства" : "средств";

  return (
    <section id="box" className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <div className="section-heading text-center">
          <h2 className="text-[#17191a]">{lang === "en" ? "Build your gift box" : "Соберите подарочный бокс"}</h2>
          <p className="mx-auto mt-3 max-w-[60ch] !text-[12.5px] leading-[1.6] text-[#17191a]/60 sm:!text-[14px]">
            {T("Выберите размер, цвет и наполнение бокса, затем добавьте его в корзину для оформления заказа.", "Choose the size, colour and contents, then add your box to the cart to check out.")}
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#17191a]/[0.06] bg-white shadow-[0_24px_50px_-28px_rgba(23,25,26,0.35)] sm:rounded-[28px] lg:h-[clamp(480px,31.5vw,620px)] lg:grid-cols-2">
          {/* Слева — коробка */}
          <div className="flex flex-col items-center justify-center bg-white p-4 sm:p-10 lg:min-h-0 lg:p-8 lg:border-r lg:border-[#17191a]/[0.06]">
            <div className="flex aspect-square w-full max-w-[220px] items-center justify-center sm:max-w-[440px] lg:h-[74%] lg:w-auto lg:max-w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                key={img}
                src={img}
                alt={en ? `ÁLIS BEAUTY gift box — ${tr(BOX_COLORS[color].label).toLowerCase()}, ${tr(sizeDef.label)}` : `Подарочный бокс ÁLIS BEAUTY — ${BOX_COLORS[color].label.toLowerCase()}, ${sizeDef.label}`}
                className="animate-[box-in_.6s_cubic-bezier(.22,.61,.36,1)] object-contain transition-[width] duration-700 ease-[cubic-bezier(.22,.61,.36,1)]"
                style={{ width: size === "S" ? "58%" : "100%" }}
              />
            </div>
            {/* Выбранное наполнение — мини-фото под коробкой (нажатие убирает) */}
            {opened && (
              <div className="mt-3 flex max-w-[220px] flex-wrap justify-center gap-2 sm:mt-4 sm:max-w-[440px] sm:gap-2">
                {items.map((it) => {
                  const p = ALL.find((x) => x.name === it);
                  return (
                    <button key={it} type="button" onClick={() => toggle(it)} title={`${T("Убрать", "Remove")}: ${it}`} className="group/i relative h-9 w-9 overflow-hidden rounded-[10px] bg-white ring-1 ring-[#17191a]/10 sm:h-11 sm:w-11">
                      {p?.img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img loading="lazy" decoding="async" src={p.img} alt={it} className="h-full w-full object-contain" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-[8px] uppercase text-[#17191a]/50">{p?.brand.slice(0, 4)}</span>
                      )}
                      <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-[#17191a]/70 text-[11px] text-white opacity-0 transition-opacity group-hover/i:opacity-100">✕︎</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Справа — один шаг */}
          <div className="flex min-h-0 min-w-0 flex-col p-4 sm:p-10 lg:p-8">
            <div className="flex items-center gap-2">
              {STEPS.map((s, i) => (
                <span key={s} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-[#17191a]" : "bg-[#17191a]/12"}`} />
              ))}
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#17191a]/45">
              {T("Шаг", "Step")} {step + 1} {T("из", "of")} 3 · {[T("Размер", "Size"), T("Цвет", "Colour"), T("Наполнение", "Contents")][step]}
            </p>

            <div key={step} className="-mx-1.5 mt-1 flex min-h-0 flex-1 flex-col overflow-y-auto px-1.5 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden animate-[box-in_.5s_cubic-bezier(.22,.61,.36,1)]">
              {step === 0 && (
                <>
                  <h3 className="!text-[18px] text-[#17191a] sm:!text-[22px] lg:!text-[28px]">{T("Какой размер?", "Which size?")}</h3>
                  <div className="mt-6 grid gap-3">
                    {BOX_SIZES.map((s) => (
                      <button key={s.id} type="button" onClick={() => pickSize(s.id)} className={card(size === s.id)}>
                        <span className="flex items-baseline justify-between gap-4">
                          <span className="font-display text-[18px] uppercase tracking-[0.04em] text-[#17191a]">{tr(s.label)}</span>
                          <span className="text-[13px] text-[#17191a]/55">{tr(s.dims)}</span>
                        </span>
                        <span className="mt-1 block text-[12.5px] text-[#17191a]/55">{s.id === "S" ? T("Компактный — несколько средств", "Compact — a few products") : T("Большой — для полного набора", "Large — for a full set")}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <h3 className="!text-[18px] text-[#17191a] sm:!text-[22px] lg:!text-[28px]">{T("Цвет коробки", "Box colour")}</h3>
                  <p className="mt-2 text-[13px] text-[#17191a]/55">{tr(BOX_COLORS[color].label)}</p>
                  <div className="mt-4 flex flex-wrap gap-3 sm:gap-5">
                    {sizeDef.colors.map((c) => (
                      <button key={c} type="button" onClick={() => setColor(c)} aria-pressed={color === c} aria-label={tr(BOX_COLORS[c].label)}>
                        <span className={`block h-10 w-10 rounded-full transition-all duration-300 sm:h-12 sm:w-12 ${color === c ? "ring-2 ring-[#17191a] ring-offset-4" : "ring-1 ring-[#17191a]/15 hover:ring-[#17191a]/40"}`} style={{ background: BOX_COLORS[c].hex }} />
                      </button>
                    ))}
                  </div>
                  {size === "S" && <p className="mt-4 text-[12px] text-[#17191a]/50">{T("Размер S — в голубом цвете.", "Size S comes in light blue.")}</p>}
                </>
              )}

              {step === 2 && (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="!text-[18px] text-[#17191a] sm:!text-[22px] lg:!text-[28px]">{T("Наполнение", "Contents")}</h3>
                    {/* Счётчик выбранного — «тикает» при каждом изменении */}
                    <span key={count} className={`text-[12px] tabular-nums transition-colors ${count ? "animate-[box-pop_.35s_ease] text-[#17191a]" : "text-[#17191a]/40"}`}>
                      {count ? `${T("Выбрано", "Selected")}: ${count}` : T("Выберите средства", "Choose products")}
                    </span>
                  </div>
                  {/* Вкладки-«таблетки» с числом выбранного в каждой */}
                  <div className="-mx-1 mt-4 flex shrink-0 gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {GROUPS.map((g, i) => {
                      const n = g.items.filter((p) => items.includes(p.name)).length;
                      return (
                        <button key={g.title} type="button" onClick={() => setGroup(i)} className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[11px] transition-colors duration-300 sm:px-3.5 sm:py-2 sm:text-[12px] ${group === i ? "bg-[#17191a] text-white" : "bg-[#f6f4f1] text-[#17191a]/70 hover:text-[#17191a]"}`}>
                          {tr(g.title)}
                          {n > 0 && <span className={`flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] tabular-nums ${group === i ? "bg-white text-[#17191a]" : "bg-[#17191a] text-white"}`}>{n}</span>}
                        </button>
                      );
                    })}
                  </div>
                  {/* Сетка товаров: без своей полосы прокрутки, мягкое растворение снизу; вся карточка — кнопка */}
                  <div key={group} className="relative mt-4 min-h-0 flex-1">
                    <div className="grid max-h-[392px] grid-cols-2 content-start gap-x-2 gap-y-3 overflow-y-auto pb-6 [scrollbar-width:none] sm:gap-x-2.5 sm:gap-y-4 lg:h-full lg:max-h-none [&::-webkit-scrollbar]:hidden sm:grid-cols-4">
                      {GROUPS[group].items.map((p, k) => {
                        const on = items.includes(p.name);
                        return (
                          <button
                            key={p.name}
                            type="button"
                            onClick={() => toggle(p.name)}
                            aria-pressed={on}
                            style={{ animationDelay: `${k * 25}ms` }}
                            className="group flex w-full min-w-0 animate-[box-in_.45s_cubic-bezier(.22,.61,.36,1)_both] flex-col text-left outline-none"
                          >
                            <span className={`relative block aspect-square w-full overflow-hidden rounded-[14px] bg-[#f6f4f1] transition-all duration-300 ${on ? "ring-2 ring-[#17191a]" : "ring-0 group-hover:ring-1 group-hover:ring-[#17191a]/25"}`}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img loading="lazy" decoding="async" src={p.img} alt={p.name} className={`h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(.22,.61,.36,1)] ${on ? "scale-[0.92]" : "group-hover:scale-[1.04]"}`} />
                              <span aria-hidden className={`absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[12px] transition-all duration-300 ${on ? "scale-100 bg-[#17191a] text-white" : "scale-90 bg-white text-[#17191a]/50 shadow-[0_1px_4px_rgba(0,0,0,.08)] group-hover:scale-100 group-hover:text-[#17191a]"}`}>
                                {on ? "✓︎" : "+"}
                              </span>
                            </span>
                            <span className="mt-2 line-clamp-2 w-full [overflow-wrap:anywhere] min-h-[2.6em] text-[10.5px] leading-[1.3] text-[#17191a] sm:text-[11.5px]">{p.name}</span>
                            {p.price ? <span className="mt-1 text-[10.5px] tabular-nums text-[#17191a]/55 sm:text-[11.5px]">{p.price.toLocaleString("ru-RU")} ₽</span> : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Итог и кнопки — как в Apple Store */}
            {step === 2 && !count && nudge > 0 && (
              <p key={nudge} className="mt-4 animate-[box-shake_.4s_ease] text-[12px] text-[#17191a]">{T("Добавьте хотя бы одно средство — нажмите на «+» у товара", "Add at least one product — tap “+” on a product")}</p>
            )}
            {(
              <div className="mt-4 flex flex-col gap-3 border-t border-[#17191a]/10 pt-4 sm:flex-row sm:items-center sm:justify-between lg:mt-4 lg:pt-4 sm:mt-8 sm:gap-4 sm:pt-5">
                <p className="text-[12.5px] text-[#17191a]/60">
                  {tr(sizeDef.label)} · {tr(BOX_COLORS[color].label)} · {count ? `${count} ${word}` : T("без наполнения", "no contents")}
                  {total > 0 && <span className="ml-1 font-medium text-[#17191a]">· {partial ? T("от ", "from ") : ""}{total.toLocaleString("ru-RU")} ₽</span>}
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
                  {step > 0 && (
                    <button type="button" onClick={() => setStep(step - 1)} className="px-2 sm:px-3 py-3 text-[11.5px] uppercase tracking-[0.14em] text-[#17191a]/55 transition-colors hover:text-[#17191a]">
                      {T("Назад", "Back")}
                    </button>
                  )}
                  <button type="button" onClick={next} className="flex-1 sm:flex-auto rounded-full bg-[#17191a] px-2 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-opacity sm:px-8 sm:py-4 sm:text-[11.5px]">
                    {step === 2 ? T("Добавить в корзину", "Add to cart") : T("Далее", "Next")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes box-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } } @keyframes box-pop { 0% { transform: scale(.85); opacity: .4 } 60% { transform: scale(1.08) } 100% { transform: none; opacity: 1 } } @keyframes box-shake { 0%,100% { transform: none } 25% { transform: translateX(-5px) } 75% { transform: translateX(5px) } }`}</style>
    </section>
  );
}
