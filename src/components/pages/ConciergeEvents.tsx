"use client";
// ГАЛЕРЕЯ ВЫЕЗДНЫХ СОБЫТИЙ — та же бегущая лента, что на главной (PhotoMarquee), но карточки
// переворачиваются: на обороте событие, задача/итог и кнопка «Рассчитать стоимость выезда».
// Данные — src/lib/conciergeEvents.ts.
import { useId, useRef, useState } from "react";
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

export default function ConciergeEvents() {
  const { lang } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [selected, setSelected] = useState<(typeof APPROVED_EVENTS)[number]>();
  const open = (event: (typeof APPROVED_EVENTS)[number]) => {
    setSelected(event);
    dialog.current?.showModal();
  };

  if (lang === "ru") return (
    <section id="events" className="section-y scroll-mt-24">
      <h2 className="mb-6 text-center">Галерея выездных событий</h2>
      <ul className="mx-auto flex w-[92%] max-w-[1760px] snap-x gap-3 overflow-x-auto pb-4">
        {APPROVED_EVENTS.map((event) => (
          <li key={event.title} className="w-56 shrink-0 snap-start sm:w-72">
            <button type="button" aria-haspopup="dialog" onClick={() => open(event)} className="flex aspect-[3/4] w-full flex-col overflow-hidden rounded-[20px] bg-[#f6f4f1] text-left">
              {event.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/assets/alis/approved-${event.photo}.webp`} alt="" loading="lazy" decoding="async" className="min-h-0 flex-1 object-cover" />
              )}
              <span className="mt-auto flex w-full items-center justify-between gap-3 p-5 text-sm">{event.title}<span aria-hidden>+</span></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-labelledby={titleId} className="alis-event-dialog fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white p-6 text-ink backdrop:bg-black/40 sm:max-w-xl sm:p-10">
        <button type="button" onClick={() => dialog.current?.close()} className="mb-6 rounded-full border border-ink/20 px-4 py-2 text-sm">Закрыть</button>
        {selected && <>
          <h3 id={titleId}>{selected.title}</h3>
          {selected.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/assets/alis/approved-${selected.photo}.webp`} alt={selected.title} className="mt-5 max-h-[50dvh] w-full rounded-xl object-contain" />
          )}
          <p className="mt-5 whitespace-pre-line leading-relaxed">{selected.text}</p>
          <a href="#calc" onClick={() => dialog.current?.close()} className="mt-6 inline-block rounded-full bg-ink px-5 py-3 text-sm text-white">Рассчитать стоимость выезда</a>
        </>}
      </dialog>
    </section>
  );
  return (
    <PhotoMarquee
      sectionId="events"
      items={ITEMS}
      title={{ ru: "Галерея выездных событий", en: "Gallery of our on-location events" }}
      cta={null}
    />
  );
}
