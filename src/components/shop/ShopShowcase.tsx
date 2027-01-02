"use client";
// Три блока магазина по образцу dogguo-shop.tilda.ws, в стиле сайта ÁLIS BEAUTY:
// 1) ShopStory — маленькое фото-слайдшоу по центру (смена кадра каждые 2 с) под заголовком;
//    при прокрутке фото «вырастает» из 50 % до полного размера (как sbs-анимация в Tilda).
// 2) ShopPick — «Выберите нужную категорию»: ряд из 6 светлых плиток с фото и подписью.
// 3) ShopTrend — закрытая витрина коллекции.
// Тексты — черновики на согласование с клиенткой, фото — временные.
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, fmtPrice } from "@/lib/products";
import { useLang } from "@/lib/i18n";

type Loc = { ru: string; en: string };
const CERTS = "/certificate";

/* ---------- 1. Фото-история: слайдшоу + рост при прокрутке ---------- */
const STORY = [
  "/assets/alis/img_6048.jpg",
  "/assets/alis/img_3283.jpg",
  "/assets/alis/img_1834.jpg",
  "/assets/alis/img_8578.jpg",
  "/assets/alis/img_5910.webp",
];

// Тексты и фото по умолчанию — для магазина; на главной передаются свои
const STORY_TITLE: Loc = { ru: "Заберите ÁLIS BEAUTY с собой", en: "Take ÁLIS BEAUTY home with you" };
const STORY_TEXT: Loc = {
  ru: "Худи, футболки, аксессуары и уход в фирменном стиле салона — подарок, который запомнится, себе или близким. Оформите заказ в пару кликов.",
  en: "Hoodies, tees, accessories and care in the salon’s signature style — a gift that’s remembered, for yourself or someone close. Order in a couple of clicks.",
};

export function ShopStory({
  photos = STORY,
  title = STORY_TITLE,
  text = STORY_TEXT,
  alt = { ru: "Мерч ÁLIS BEAUTY", en: "ÁLIS BEAUTY merch" },
}: { photos?: string[]; title?: Loc; text?: Loc; alt?: Loc } = {}) {
  const { lang } = useLang();
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLDivElement>(null);

  // Кадры сменяются сами каждые 2 секунды, мягкой сменой прозрачности
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % photos.length), 2000);
    return () => clearInterval(id);
  }, [photos.length]);

  // Рост при прокрутке: блок входит снизу — фото 50 % и ниже на 50px; за 400px прокрутки — 100 %
  useEffect(() => {
    const el = box.current;
    const tx = txt.current;
    if (!el || !tx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const top = el.parentElement!.getBoundingClientRect().top;
      const clamp = (v: number) => Math.min(1, Math.max(0, v));
      const tfOf = (p: number) => `translate3d(0, ${(1 - p) * 50}px, 0) scale(${0.5 + p * 0.5})`;
      // Фото: полный размер за первые 400px прокрутки
      const p = clamp((window.innerHeight - top) / 400);
      el.style.setProperty("transform", tfOf(p));
      // Текст — тот же эффект, но с запаздыванием: фото уже встало, а текст ещё растёт
      // и встаёт на место примерно через 250px после фото (как на dogguo-shop.tilda.ws)
      const pt = clamp((window.innerHeight - top - 250) / 400);
      tx.style.setProperty("transform", tfOf(pt));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="bg-white section-y">
      <div className="mx-auto flex w-[92%] max-w-[560px] flex-col items-center text-center">
        <div ref={box} className="relative aspect-[3/4] w-[180px] origin-bottom overflow-hidden rounded-[20px] bg-[#f2f1ee] will-change-transform lg:w-[220px]">
          {photos.map((src, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={k === i ? alt[lang] : ""}
              aria-hidden={k !== i}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        {/* Текст — мелко и минималистично, растёт при прокрутке вместе с фото */}
        <div ref={txt} className="mt-10 flex origin-top flex-col items-center will-change-transform">
          <h2 className="!text-[16px] !font-normal uppercase tracking-[0.04em] text-[#17191a] lg:!text-[20px]">
            {title[lang]}
          </h2>
          <p className="mt-3 max-w-[380px] !text-[12.5px] !font-normal leading-[1.6] text-[#17191a]/80 lg:!text-[13px]">
            {text[lang]}
          </p>
          <span aria-hidden className="mt-8 text-[16px] font-light text-[#17191a]/40">+</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Выберите нужную категорию ---------- */
const PICK: { label: Loc; img: string; href: string }[] = [
  { label: { ru: "Все категории", en: "All categories" }, img: "/assets/tild3561-646_-2___1__5.jpg", href: "/shop/catalog" },
  { label: { ru: "Одежда", en: "Apparel" }, img: "/assets/alis/img_1834.jpg", href: "/shop/catalog?cat=%D0%BE%D0%B4%D0%B5%D0%B6%D0%B4%D0%B0" },
  { label: { ru: "Аксессуары", en: "Accessories" }, img: "/assets/alis/img_6048.jpg", href: "/shop/catalog?cat=%D0%B0%D0%BA%D1%81%D0%B5%D1%81%D1%81%D1%83%D0%B0%D1%80%D1%8B" },
  { label: { ru: "Уход", en: "Care" }, img: "/assets/alis/img_5910.webp", href: "/shop/catalog?cat=%D1%83%D1%85%D0%BE%D0%B4" },
  { label: { ru: "Новинки", en: "New in" }, img: "/assets/alis/img_8578.jpg", href: "/shop/catalog?cat=new" },
  { label: { ru: "Сертификаты", en: "Certificates" }, img: "/assets/alis/img_1855.jpg", href: CERTS },
];

export function ShopPick() {
  const { lang } = useLang();
  return (
    <section className="bg-white section-y">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        {/* Заголовок убран по просьбе заказчицы — оставлен только для поисковиков */}
        <h2 className="sr-only">
          {lang === "en" ? "Choose a category" : "Выберите нужную категорию"}
        </h2>
        {/* На телефоне — лента с прокруткой пальцем, на компьютере — ряд из 6 */}
        <div className="-mx-[2%] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[2%] pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {PICK.map((c) => {
            const ext = c.href.startsWith("http");
            return (
              <a
                key={c.label.ru}
                href={c.href}
                {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex w-[42%] shrink-0 snap-start flex-col items-center rounded-[20px] bg-[#f6f4f1] px-4 pb-6 pt-8 sm:w-[30%] lg:w-auto"
              >
                <div className="aspect-square w-[78%] overflow-hidden rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.img}
                    alt={c.label[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                  />
                </div>
                <span className="mt-6 text-center text-[12px] uppercase tracking-[0.08em] text-[#17191a] transition-colors group-hover:text-[#46131E] lg:text-[13px]">
                  {c.label[lang]}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Узнайте о последних новинках ---------- */
// Второй кадр для смены фото при наведении (временные)
export const ALT_PHOTO: Record<string, string> = {
  hoodie: "/assets/alis/img_1834.jpg",
  tshirt: "/assets/alis/img_1855.jpg",
  shopper: "/assets/alis/img_6048.jpg",
  candle: "/assets/alis/img_0521.jpg",
  mug: "/assets/alis/img_0569.jpg",
  careset: "/assets/alis/img_5910.webp",
};
export const NEW_IDS = new Set(["hoodie", "careset"]);


export function ShopTrend() {
  const { lang } = useLang();
  return (
    <section id="all" className="scroll-mt-24 bg-white section-y">
      <div className="pointer-events-none relative isolate mx-auto w-[96%] max-w-[1760px] select-none overflow-hidden rounded-[20px] bg-white">
        <div inert aria-hidden="true" className="grid gap-2 text-white supports-[not(backdrop-filter:blur(1px))]:blur-[16px] lg:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden rounded-[20px] lg:min-h-[720px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/alis/img_6011.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/50 to-transparent px-6 py-8 lg:px-10 lg:py-12">
              <p className="max-w-[420px] font-serif-display text-[24px] uppercase leading-tight lg:text-[32px]">
                {lang === "en" ? "The ÁLIS BEAUTY collection" : "Коллекция ÁLIS BEAUTY"}
              </p>
              <span className="mt-6 rounded-xl border border-white/70 bg-white/15 px-7 py-3.5 text-xs uppercase tracking-widest">
                {lang === "en" ? "View the collection" : "Смотреть коллекцию"} →
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PRODUCTS.slice(0, 4).map(product => (
              <div key={product.id} className="relative aspect-[296/355] overflow-hidden rounded-[20px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent px-3 pb-3 pt-12 text-[11px] uppercase lg:p-4 lg:pt-12 lg:text-xs">
                  <span>{product.name[lang]}</span>
                  <span className="shrink-0">{fmtPrice(product.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/55 text-center text-[#17191a] backdrop-blur-[16px] backdrop-saturate-50">
          <div aria-hidden className="shop-glint absolute inset-0 -z-10 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,.35)_50%,transparent_65%)]" />
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shop-lock mb-4 h-9 w-9">
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" strokeLinecap="round" />
          </svg>
          <p className="text-[20px] font-medium">{lang === "en" ? "ÁLIS BEAUTY collection" : "Коллекция ÁLIS BEAUTY"}</p>
          <p className="mt-2 max-w-[38ch] text-[14px] leading-relaxed text-[#17191a]/65">
            {lang === "en" ? "Catalogue under development" : "Каталог на доработке"}
          </p>
        </div>
      </div>
    </section>
  );
}
