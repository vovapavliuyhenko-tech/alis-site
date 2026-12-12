import type { Metadata } from "next";
import CountUp from "@/components/ui/CountUp";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import PhotoMarquee from "@/components/pages/PhotoMarquee";
import ReviewsWall from "@/components/ReviewsWall";
import PhotoBanner from "@/components/pages/PhotoBanner";
import BonusOffer from "@/components/pages/BonusOffer";
import FinalChoice from "@/components/pages/FinalChoice";
import ConciergeBenefits, { type BenefitPoint } from "@/components/pages/ConciergeBenefits";

// Клон massage-romanova.ru — стиль эталона + прежние блоки ÁLIS.


// «Почему выбирают ÁLIS BEAUTY» — пункты заказчицы, в формате фото-панелей как на странице
// консьерж-сервиса. Описаний нет (только заголовки). Фото — временные.
const WHY: BenefitPoint[] = [
  { title: { ru: "Предсказуемый качественный результат", en: "Predictable, high-quality results" }, desc: { ru: "", en: "" }, img: "/assets/alis/work_hair_waves.jpg" },
  { title: { ru: "Опытная команда специалистов", en: "An experienced team of specialists" }, desc: { ru: "", en: "" }, img: "/assets/alis/img_3283.jpg" },
  { title: { ru: "Профессиональный сервис по высоким стандартам бренда", en: "Professional service to the brand’s high standards" }, desc: { ru: "", en: "" }, img: "/assets/alis/img_8578.jpg" },
  { title: { ru: "Работа в 4–6 рук", en: "Two or three artists working on you at once" }, desc: { ru: "", en: "" }, img: "/assets/alis/img_2746.jpg" },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <div className="relative z-10 bg-white page-end">
        {/* Метка конца первого блока — после неё у шапки появляется подложка */}
        <div id="hero-end" aria-hidden className="h-0" />
        <section lang="ru" aria-labelledby="alis-stats" className="section-y mx-auto w-[96%] max-w-[1760px]">
          <h2 id="alis-stats" className="sr-only">ÁLIS BEAUTY в цифрах</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-8 py-8 text-center sm:grid-cols-4 sm:py-12">
            {[
              { value: 3, label: "года работы" },
              { value: 5000, label: "довольных клиентов" },
              { value: 1000, label: "полных образов" },
              { value: 200, label: "выездных мероприятий", suffix: "+" },
            ].map(({ value, label, suffix }) => (
              <div key={label} className="r-reveal flex flex-col-reverse gap-2">
                <dt className="text-xs sm:text-sm">{label}</dt>
                <dd className="text-3xl tabular-nums text-ink sm:text-4xl"><CountUp to={value} locale="ru-RU" suffix={suffix} /></dd>
              </div>
            ))}
          </dl>
        </section>
        {/* Почему выбирают ÁLIS BEAUTY */}
        <ConciergeBenefits points={WHY} sectionId="why" title={{ ru: "Почему выбирают ÁLIS BEAUTY", en: "Why choose ÁLIS BEAUTY" }} />
        {/* Порядок: работы мастеров →︎ выезд (консьерж) →︎ как записаться в салон →︎ услуги →︎ контакты (подвал) */}
        <PhotoMarquee />
        {/* Отзывы гостей — перед баннером консьерж-сервиса */}
        <ReviewsWall title={{ ru: "Гости о нас", en: "Guests about us" }} />
        {/* «Выездной сервис» — баннер консьерж-сервиса (тексты заказчицы). Чтобы поставить видео:
            video="/assets/....mp4" (photo станет обложкой видео) */}
        <PhotoBanner
          stacked
          photo="/assets/alis/img_6009.jpg"
          label={{ ru: "Выездной сервис", en: "Outcall service" }}
          title={{ ru: "Выездной сервис", en: "Outcall service" }}
          subtitle={{
            ru: "Свадьба в Ереване, съёмка в Москве, ужин в Каннах — международная команда ÁLIS BEAUTY уже в пути.",
            en: "A wedding in Yerevan, a shoot in Moscow, a dinner in Cannes — the international ÁLIS BEAUTY team is already on its way.",
          }}
          subtitleLines={{
            ru: ["Свадьба в Ереване, съёмка в Москве,", "ужин в Каннах — международная команда", "ÁLIS BEAUTY уже в пути."],
            en: ["A wedding in Yerevan, a shoot in Moscow,", "a dinner in Cannes — the international", "ÁLIS BEAUTY team is already on its way."],
          }}
          text={{
            ru: "Вы выбираете место, мы берём на себя специалистов, тайминг и спокойствие — вам остаётся только наслаждаться важным днём.",
            en: "You choose the place; we take care of the specialists, the timing and the peace of mind — all that’s left is to enjoy your big day.",
          }}
          button={{ label: { ru: "Рассчитать выезд за 1 минуту", en: "Get a travel quote in 1 minute" }, href: "/concierge#calc" }}
        />
        {/* Услуги салона — карточки с фото. Скрыто по просьбе (вернуть — раскомментировать):
        <ServiceBento /> */}
        {/* Финальный экран — выбор: салон / выезд / связаться */}
        <FinalChoice />
        {/* Комплимент от ÁLIS BEAUTY — 500 бонусов, номер уходит в CRM (по просьбе — последним блоком) */}
        <BonusOffer />
      </div>
      <Footer />
    </main>
  );
}
