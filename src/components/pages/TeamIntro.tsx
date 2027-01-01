"use client";
// ОБЛОЖКА внутренних страниц — точно как первый блок главной (Hero); кнопка — по желанию:
// фото на весь экран, затемнение снизу, заголовок капсом по центру в нижней части кадра.
// Используется на всех страницах, кроме главной и контактов.
import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";
import { useHeroParallax } from "@/lib/useHeroParallax";
import { SplitTitle, Grain, useHeroLive, useFitLines } from "@/components/ui/HeroFX";

type Loc = { ru: string; en: string };

// Фото — заменить на съёмку. object-cover, тянется на весь экран.
const DEFAULT_PHOTO = "/assets/alis/img_6009.jpg";

const mobileCovers: Record<string, string> = {
  "/assets/alis/cherry_hero.jpg": "/assets/alis/cover-salon.webp",
  "/assets/alis/img_6009.jpg": "/assets/alis/cover-team.webp",
  "/assets/alis/img_6011.jpg": "/assets/alis/cover-cooperation.webp",
  "/assets/alis/salon_cup_flatlay.jpg": "/assets/alis/cover-shop.webp",
  "/assets/alis/work_hair_waves.jpg": "/assets/alis/cover-loyalty.webp",
  "/assets/works/certificate_envelope.jpg": "/assets/alis/cover-gift-certificate.webp",
  "/assets/works/nails_red_tile.jpg": "/assets/alis/cover-december-booking.webp",
  "/assets/works/news_box.jpg": "/assets/alis/cover-new-year-gift-box.webp",
  "/assets/works/news_movie.jpg": "/assets/alis/cover-new-year-movie-night.webp",
};

export default function TeamIntro({
  title,
  kicker,
  photo = DEFAULT_PHOTO,
  video,
  mobileVideo,
  button,
  button2,
  subtitle,
  dim = true, // затемнение под заголовком, текстом и кнопками — на всех обложках
}: {
  title: Loc;
  kicker?: Loc; // короткая продающая строка мелко над заголовком (как оффер на главной)
  photo?: string;
  video?: string;
  mobileVideo?: string;
  // Кнопка во всю ширину внизу — как «Оформить визит» на главной
  button?: { label: Loc; href: string; hrefEn?: string }; // hrefEn — своя ссылка для английской версии (например, КП на английском)
  // Вторая кнопка — две плашки в ряд, как на главной: первая белая, вторая стеклянная
  button2?: { label: Loc; href: string; hrefEn?: string };
  // Длинный заголовок-оффер (в несколько строк) + мелкая строка под ним
  subtitle?: Loc;
  dim?: boolean; // светлое фото — плотнее затемнение снизу, под заголовком, текстом и кнопками
}) {
  const { lang } = useLang();
  // Эффект «статичного фона»: фото уезжает медленнее страницы
  const bg = useRef<HTMLImageElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = film.current;
    if (!player) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden || reduced.matches) player.pause();
      else void player.play().catch(() => { /* Keep the poster in low power mode. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(player);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [video]);
  useHeroParallax(film);
  useHeroParallax(bg);
  // Кинематографичное появление + «живое фото» (смещение за мышкой, растворение при прокрутке)
  const sec = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  // Заголовок и подзаголовок — размер как на главной, но не больше 3 строк (длинные — чуть мельче)
  const h1 = useRef<HTMLHeadingElement>(null);
  const sub = useRef<HTMLParagraphElement>(null);
  useFitLines(h1, 3, 14);
  useFitLines(sub, 3, 10);
  useHeroLive(sec, bg, content, shade);


  return (
    // Белая подложка — чтобы под скруглёнными нижними углами был белый фон, как у страницы
    <div className="bg-white">
    <section ref={sec} data-film={video ? "" : undefined} className="site-cover relative isolate flex min-h-[100svh] flex-col items-center justify-end overflow-hidden rounded-b-[28px] bg-[#b9b3a9] text-white">
      <picture className="contents">
        {mobileCovers[photo] && <source media="(max-width: 639px)" srcSet={mobileCovers[photo]} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={bg} src={photo} alt={`${title[lang]} — ÁLIS BEAUTY`} fetchPriority="high" className="hero-zoom absolute inset-x-0 top-0 -z-20 h-full w-full object-cover object-center will-change-transform lg:[filter:saturate(1.15)_contrast(1.04)]" />
      </picture>
      {video && (
        <video ref={film} aria-hidden="true" muted playsInline preload="none" loop poster={photo}
          className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden">
          {mobileVideo && <source media="(max-width: 639px)" src={mobileVideo} type="video/mp4" />}
          <source src={video} type="video/mp4" />
        </video>
      )}
      {/* Затемнение как на главной: сверху — под шапку, снизу — под заголовок */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 lg:hidden"
        style={{
          background:
            dim
              ? "linear-gradient(to top, rgba(20,18,16,.72) 0%, rgba(20,18,16,.38) 32%, rgba(20,18,16,0) 62%)"
              : "linear-gradient(to top, rgba(20,18,16,.5) 0%, rgba(20,18,16,.12) 35%, rgba(20,18,16,0) 55%)",
        }}
      />
      {/* Компьютер: без затемнения, фото насыщеннее; только лёгкая тень у самого низа — чтобы читался белый текст */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block" style={{ background: dim ? "linear-gradient(to top, rgba(20,18,16,.62) 0%, rgba(20,18,16,.3) 30%, rgba(20,18,16,0) 55%)" : "linear-gradient(to top, rgba(20,18,16,.3) 0%, rgba(20,18,16,0) 32%)" }} />
      {/* Эффекты обложки: зерно, виньетка и затемнение при прокрутке */}
      <Grain />
      <div ref={shade} aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[#17191a] opacity-0" />

      <div ref={content} className={`flex w-full max-w-[1320px] flex-col items-center px-6 ${button ? "pb-4 sm:pb-[clamp(32px,6vh,72px)]" : "pb-[clamp(56px,11vh,120px)]"} text-center`}>
        {kicker && (
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white/90 [text-shadow:0_1px_14px_rgba(0,0,0,.35)] lg:mb-4 lg:text-[13px]">
            {kicker[lang]}
          </p>
        )}
        <h1 ref={h1} className="max-w-full text-[22px] font-serif-display font-normal uppercase leading-[1.15] tracking-[0.04em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,.25)] sm:text-[30px] lg:max-w-[1100px] lg:text-[38px]">
          <SplitTitle text={title[lang]} />
        </h1>
        {subtitle && (
          <p ref={sub} className="hero-up mt-3 max-w-[640px] whitespace-pre-line lg:max-w-[780px] !text-[clamp(11.5px,3.5vw,13px)] leading-[1.55] text-white/85 sm:mt-4 sm:!text-[14px] sm:leading-[1.6] sm:text-white/90 [text-shadow:0_1px_14px_rgba(0,0,0,.35)] lg:!text-[15px]">
            {subtitle[lang]}
          </p>
        )}
      </div>

      {button && (
        <div className={`hero-up grid w-full gap-2 px-5 pb-5 sm:gap-3 sm:px-4 sm:pb-4 lg:gap-4 lg:px-6 lg:pb-6 ${button2 ? "grid-cols-2" : ""}`}>
          {[button, button2].filter((b): b is { label: Loc; href: string; hrefEn?: string } => !!b).map((b, i) => (
            <a
              key={b.href}
              href={lang === "en" && b.hrefEn ? b.hrefEn : b.href}
              {...(/^http|\.pdf$/.test(b.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`flex w-full items-center justify-center rounded-xl border px-2 py-3 sm:px-6 lg:px-8 text-center text-[9px] min-w-0 break-words leading-tight font-medium uppercase tracking-[0.02em] backdrop-blur-md transition-colors duration-300 sm:py-3 sm:text-[13px] sm:tracking-[0.18em] lg:py-4 lg:text-[14px] ${
                i === 0
                  ? "border-white bg-white text-[#17191a] hover:bg-white/[0.18] hover:text-white"
                  : "border-white/70 bg-white/[0.18] text-white hover:border-white hover:bg-white hover:text-[#17191a]"
              }`}
            >
              {b.label[lang]}
            </a>
          ))}
        </div>
      )}
    </section>
    </div>
  );
}
