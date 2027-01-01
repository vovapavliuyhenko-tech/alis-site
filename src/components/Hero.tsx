"use client";
// HERO главной (правки заказчицы): чёрно-белое фото на весь экран, крупный заголовок
// «Красота там, где вы», подпись мелко и две стеклянные плашки-кнопки с подписями под ними.
// Без мигания и свечения. Верхнюю навигацию несёт глобальная шапка (светлая над этим блоком).
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { useHeroParallax } from "@/lib/useHeroParallax";
import { SplitTitle, Grain, useHeroLive } from "@/components/ui/HeroFX";

const YCLIENTS = "https://n1054895.yclients.com/company/976464/personal/menu";
const OUTCALL = "/concierge#calc"; // «Рассчитать выезд» — анкета расчёта на странице консьерж-сервиса

const BG_PHOTO = "/assets/alis/home-makeup-3060.webp";

export default function Hero() {
  const { lang } = useLang();
  // Эффект «статичного фона»: фото уезжает медленнее страницы
  const bg = useRef<HTMLImageElement>(null);
  useHeroParallax(bg);
  const en = lang === "en";
  const t = (ru: string, e: string) => (en ? e : ru);
  // Кинематографичное появление + «живое фото» (смещение за мышкой, растворение при прокрутке)
  const sec = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  useHeroLive(sec, bg, content, shade);
  const TITLE = t("Красота там, где вы", "Beauty wherever you are");

  const BUTTONS = [
    { label: t("Оформить визит", "Book a visit"), note: t("Салон красоты", "Beauty salon"), href: YCLIENTS, light: true },
    { label: t("Рассчитать выезд", "Get a travel quote"), note: t("Международная beauty-команда", "International beauty team"), href: OUTCALL, light: false },
  ];

  return (
    // Белая подложка — чтобы под скруглёнными нижними углами был белый фон, как у страницы
    <div className="bg-white">
    <section ref={sec} className="site-cover relative isolate flex min-h-[100svh] flex-col items-center justify-end overflow-hidden rounded-b-[28px] bg-[#d9d7d3] text-white">
      <picture className="contents">
        <source media="(max-width: 639px)" srcSet="/assets/alis/cover-index.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={bg} src={BG_PHOTO} alt={t("Мастера ÁLIS BEAUTY делают макияж и укладку", "ÁLIS BEAUTY artists styling hair and applying makeup")} fetchPriority="high" className="hero-zoom absolute inset-x-0 top-0 -z-20 h-full w-full object-cover object-[51%_0%] will-change-transform" />
      </picture>
      {/* Затемнение: сверху — под шапку, снизу — под текст (фото светлое, текст белый) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 lg:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(20,18,16,.72) 0%, rgba(20,18,16,.38) 32%, rgba(20,18,16,0) 62%)",
        }}
      />
      {/* На компьютере затемняем нижнюю часть кадра под белым текстом */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block" style={{ background: "linear-gradient(to top, rgba(20,18,16,.62) 0%, rgba(20,18,16,.3) 30%, rgba(20,18,16,0) 55%)" }} />
      {/* Эффекты обложки: зерно, виньетка и затемнение при прокрутке */}
      <Grain />
      <div ref={shade} aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[#17191a] opacity-0" />

      {/* Телефон (вариант A): всё внизу по центру, заголовок в 2 строки, текст мельче; компьютер — по центру */}
      <div ref={content} className="flex w-full max-w-[1320px] flex-col items-center px-5 pb-4 text-center sm:items-center sm:px-6 sm:pb-[clamp(24px,4vh,48px)] sm:text-center">
        {/* Заголовок — как на всех обложках сайта */}
        <h1 className="max-w-full font-serif-display text-[22px] font-normal uppercase leading-[1.15] tracking-[0.04em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,.25)] sm:text-[30px] lg:text-[38px]">
          <SplitTitle text={TITLE} />
        </h1>
        <p className="mt-3 max-w-[640px] lg:max-w-[780px] !text-[11.5px] leading-[1.55] text-white/85 sm:mt-4 sm:!text-[14px] sm:leading-[1.6] sm:text-white/90 [text-shadow:0_1px_14px_rgba(0,0,0,.35)] lg:!text-[15px]">
          {/* Телефон — короче (тот же смысл, 2–3 строки), компьютер — полный текст заказчицы */}
          <span className="block text-[13px] sm:hidden">
            {en ? (
              <>A beauty salon in Novorossiysk and an international team of artists for weddings, shoots and events — across Russia, the CIS and Europe.</>
            ) : (
              <>Салон красоты в Новороссийске и международная команда мастеров для свадеб, съёмок и событий — по России, СНГ и Европе.</>
            )}
          </span>
          <span className="hidden sm:inline">
            {t(
              "Салон красоты ÁLIS BEAUTY в Новороссийске и международная команда мастеров для свадеб, съёмок и событий ÁLIS BEAUTY Concierge — по России, странам СНГ и Европе.",
              "ÁLIS BEAUTY beauty salon in Novorossiysk and an international team of artists for weddings, shoots and events. ÁLIS BEAUTY Concierge — across Russia, the CIS and Europe.",
            )}
          </span>
        </p>
      </div>

      {/* Две стеклянные плашки во всю ширину внизу блока (как прежняя «Оформить визит»), под каждой — подпись.
          Без мигания и свечения. */}
      <div className="grid w-full grid-cols-2 gap-2 px-5 pb-5 sm:gap-3 sm:px-4 lg:gap-4 lg:px-6 lg:pb-6">
        {BUTTONS.map((b) => (
          <div key={b.href} className="flex flex-col items-center">
            <a
              href={b.href}
              {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`flex w-full items-center justify-center sm:whitespace-nowrap rounded-xl border px-2 py-3 sm:px-6 lg:px-8 text-[10px] font-medium uppercase tracking-[0.05em] backdrop-blur-md transition-colors duration-300 sm:py-3 sm:text-[13px] sm:tracking-[0.18em] lg:py-4 lg:text-[14px] ${b.light ? "border-white bg-white text-[#17191a] hover:bg-white/[0.18] hover:text-white" : "border-white/70 bg-white/[0.18] text-white hover:border-white hover:bg-white hover:text-[#17191a]"}`}
            >
              {b.label}
            </a>
            {/* Подпись под кнопкой — тихо, без капса и контраста */}
            <span className="mt-2 hidden text-[11px] tracking-[0.02em] text-white/60 sm:block">{b.note}</span>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}
