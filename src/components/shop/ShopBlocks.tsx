"use client";
// СТРАНИЦА «МАГАЗИН» — блоки по брифу заказчицы:
//  ShopCategories — 4 категории с фото и ценами: уход и инструменты, мерч, подарочный бокс, сертификаты;
//  HairQuiz       — «Подобрать уход за 30 секунд с консультантом»: 5 вопросов о волосах →︎ контакты →︎
//                   CRM (тип «shop»); тёмная, в формате анкеты консьерж-сервиса;
//  MerchLine      — строка про мерч + условия доставки и самовывоза (над лентой товаров);
//  GiftBox        — подарочный бокс: 3 фото, текст и связь с менеджером;
//  CertBuilder    — конструктор сертификата: открытка, сумма, пожелание, день и час →︎ CRM.
// Цены категорий считаются из каталога. TODO: фото бокса, открыток и суммы сертификатов — от заказчицы.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/products";

type Loc = { ru: string; en: string };
const MANAGER_WA = "https://wa.me/79888887758"; // администратор салона — заказы магазина
const fmt = (n: number) => n.toLocaleString("ru-RU").replace(/,/g, " ");
const minPrice = (tags: string[]) => Math.min(...PRODUCTS.filter((p) => tags.includes(p.tag.ru)).map((p) => p.price));

// ——— Категории ———
export function ShopCategories() {
  const { lang } = useLang();
  const en = lang === "en";
  const CATS: { title: Loc; price: Loc; img: string; href: string }[] = [
    { title: { ru: "Смотреть все", en: "View all" }, price: { ru: "весь каталог", en: "full catalogue" }, img: "/assets/tild3561-646_-2___1__5.jpg", href: "/shop/catalog" },
    { title: { ru: "Мерч ÁLIS BEAUTY", en: "ÁLIS BEAUTY merch" }, price: { ru: `от ${fmt(minPrice(["одежда", "аксессуары"]))} ₽`, en: `from ${fmt(minPrice(["одежда", "аксессуары"]))} ₽` }, img: "/assets/alis/img_1834.jpg", href: "/shop/catalog" },
    { title: { ru: "Подарочный beauty-бокс", en: "Beauty gift box" }, price: { ru: "по запросу", en: "on request" }, img: "/assets/works/news_box.jpg", href: "#box" },
    { title: { ru: "Сертификаты", en: "Gift certificates" }, price: { ru: "Подарок", en: "Gift" }, img: "/assets/alis/approved-6135.webp", href: "/certificate" },
  ];
  // Вид — как прежний блок категорий: светлые плитки, круглое фото, подпись капсом и цена
  return (
    <section id="categories" className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <h2 className="sr-only">{en ? "Categories" : "Категории"}</h2>
        {/* Телефон — лента вбок, компьютер — 4 в ряд */}
        <div className="-mx-[2%] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[2%] pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-3 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {CATS.map((c) => {
            const ext = c.href.startsWith("http");
            const inner = (
              <>
                <div className="aspect-square w-[62%] overflow-hidden rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.title[lang]} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]" />
                </div>
                <span className="mt-4 text-center text-[11px] uppercase leading-[1.35] tracking-[0.08em] text-[#17191a] lg:text-[12px]">{c.title[lang]}</span>
                <span className="mt-1 text-[10.5px] text-[#17191a]/50 lg:text-[11.5px]">{c.price[lang]}</span>
              </>
            );
            const cls = "group flex w-[40%] shrink-0 snap-start flex-col items-center rounded-[20px] border border-[#17191a]/[0.08] bg-white px-3 pb-4 pt-5 sm:w-[30%] lg:w-auto";
            if (c.href === "/shop/catalog") return (
              <div key={c.title.ru} aria-disabled="true" className={cls + " cursor-not-allowed opacity-45"}>
                {inner}
                <span className="mt-1 text-[10px] text-[#17191a]/60">{en ? "Under development" : "На доработке"}</span>
              </div>
            );
            return ext || c.href.startsWith("#") ? (
              <a key={c.title.ru} href={c.href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>{inner}</a>
            ) : (
              <Link key={c.title.ru} href={c.href} className={cls}>{inner}</Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ——— Подбор ухода — анкета заказчицы (см. HairQuiz.tsx) ———
export { HairQuiz } from "./HairQuiz";

// ——— Строка про мерч + доставка ———
export function MerchLine() {
  const { lang } = useLang();
  const en = lang === "en";
  return (
    <section id="merch" className="scroll-mt-24 bg-white section-y">
      <div className="r-reveal mx-auto flex w-[96%] max-w-[1760px] flex-col items-center gap-5 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45 sm:text-[11px]">{en ? "Merch" : "Мерч"}</p>
          <h2 className="mt-3 max-w-[32ch] text-[#17191a]">
            {en ? "ÁLIS BEAUTY is a mood you can take with you. For yourself and as a gift." : "ÁLIS BEAUTY — это настроение, которое можно забрать с собой. Для себя и в подарок."}
          </h2>
        </div>
        <ul className="flex flex-col gap-2 text-left lg:max-w-[440px]">
          {[
            { ru: "Самовывоз — в салоне на Пархоменко, 53", en: "Pick-up — at the salon, 53 Parkhomenko St." },
            { ru: "Доставка — согласуем в мессенджере вместе с оплатой", en: "Delivery — arranged in a messenger together with payment" },
          ].map((d) => (
            <li key={d.ru} className="flex items-start gap-3 rounded-[14px] border border-[#17191a]/12 px-4 py-3 text-[12.5px] text-[#17191a] sm:text-[14px]">
              <span aria-hidden className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#17191a] text-[10px] text-white">✓︎</span>
              {d[lang]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ——— Подарочный бокс — «веер», как карточки команды на странице «Вакансии» ———
// Три фото лежат стопкой по центру (крайние наклонены); пока блок въезжает в экран, они
// разъезжаются в ряд и выпрямляются. Затем снизу проявляются заголовок, текст и кнопка.
// Наведение — фото поднимается и медленно приближается. Телефон — фото в ряд без веера.
const BOX_PHOTOS = ["/assets/alis/img_6048.jpg", "/assets/alis/img_1855.jpg", "/assets/alis/img_5910.webp"];
export function GiftBox() {
  const { lang } = useLang();
  const en = lang === "en";
  const box = useRef<HTMLDivElement>(null);
  const fans = useRef<(HTMLDivElement | null)[]>([]);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const mq = matchMedia("(min-width: 640px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const raw = (innerHeight * 0.95 - r.top) / (innerHeight * 0.6);
      const p = still || !mq.matches ? 1 : Math.min(1, Math.max(0, raw));
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      fans.current.forEach((el, i) => {
        if (!el) return;
        const k = 1 - i; // 1, 0, -1 — левое, центр, правое
        const w = el.offsetWidth;
        el.style.transform = e >= 1 ? "" : `translate3d(${k * (w + 12) * (1 - e) * 0.92}px, ${Math.abs(k) * 26 * (1 - e)}px, 0) rotate(${-k * 12 * (1 - e)}deg)`;
        el.style.zIndex = i === 1 ? "2" : "1";
      });
      if (p >= 0.85) setDone(true);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="box" className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <div ref={box} className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
          {BOX_PHOTOS.map((src, i) => (
            <div key={src} ref={(el) => { fans.current[i] = el; }} className="relative will-change-transform">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[20px] shadow-[0_24px_60px_-30px_rgba(23,25,26,0.4)] transition-[translate] duration-700 ease-[cubic-bezier(.22,.61,.36,1)] hover:-translate-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={en ? "ÁLIS BEAUTY gift box" : "Подарочный бокс ÁLIS BEAUTY"} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,.61,.36,1)] group-hover:scale-[1.06]" />
              </div>
            </div>
          ))}
        </div>

        {/* Текст и кнопка — проявляются, когда фото встали в ряд */}
        <div
          className="mx-auto mt-8 flex max-w-[560px] flex-col items-center text-center transition-[opacity,translate] duration-700 ease-[cubic-bezier(.22,.61,.36,1)] lg:mt-12"
          style={{ opacity: done ? 1 : 0, translate: done ? "0 0" : "0 18px" }}
        >
          <h2 className="text-[#17191a]">{en ? "Beauty gift box" : "Подарочный beauty-бокс"}</h2>
          <p className="mt-3 !text-[12.5px] leading-[1.6] text-[#17191a]/65 sm:!text-[15px]">
            {en
              ? "Contact a manager within 15 minutes to choose the packaging, contents and card, and discuss any details."
              : "Свяжитесь с менеджером за 15 минут, чтобы выбрать упаковку, наполнение, открытку и обсудить необходимые детали."}
          </p>
          <a href={MANAGER_WA} target="_blank" rel="noopener noreferrer" className="mt-6 flex w-full max-w-[340px] items-center justify-center rounded-[12px] border border-[#17191a] bg-[#17191a] py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#17191a] sm:py-3.5 sm:text-[12px] sm:tracking-[0.16em]">
            {en ? "Contact a manager" : "Связаться с менеджером"}
          </a>
        </div>
      </div>
    </section>
  );
}
