"use client";
// ГАЛЕРЕЯ ВЫЕЗДНЫХ СОБЫТИЙ — та же бегущая лента, что на главной (PhotoMarquee), но карточки
// раскрывают описание события и ссылку на расчёт выезда по нажатию.
// Данные — src/lib/conciergeEvents.ts.
import { useLang } from "@/lib/i18n";
import PhotoMarquee, { type MarqueeItem } from "@/components/pages/PhotoMarquee";
import { APPROVED_EVENTS, CONCIERGE_EVENTS } from "@/lib/conciergeEvents";

const ITEMS: MarqueeItem[] = CONCIERGE_EVENTS.map((e) => ({
  src: e.media,
  cap: e.city,
  back: {
    eyebrow: e.city,
    title: e.event ?? e.city,
    text: e.text ?? { ru: "Подробности события скоро появятся.", en: "Event details coming soon." },
    cta: { label: { ru: "Рассчитать стоимость выезда", en: "Calculate the travel cost" }, href: "#calc" },
  },
}));

const RUSSIAN_ITEMS: MarqueeItem[] = APPROVED_EVENTS.map(({ title, text, photo }) => {
  const [city] = title.split(" | ");
  return {
    src: photo === "chair" ? "/assets/alis/yerevan-chair.webp" : photo ? `/assets/alis/approved-${photo}.webp` : "",
    cap: { ru: city, en: city },
    back: {
      title: { ru: title, en: title },
      text: { ru: text, en: text },
      cta: { label: { ru: "Рассчитать стоимость выезда", en: "Calculate the travel cost" }, href: "#calc" },
    },
  };
});

export default function ConciergeEvents() {
  const { lang } = useLang();
  return (
    <PhotoMarquee
      key={lang}
      sectionId="events"
      items={lang === "ru" ? RUSSIAN_ITEMS : ITEMS}
      title={{ ru: "Галерея выездных событий", en: "Gallery of our on-location events" }}
      cta={null}
    />
  );
}
