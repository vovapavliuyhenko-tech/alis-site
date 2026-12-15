"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { HairQuiz } from "./HairQuiz";

const SEEN = "alis-hair-prompt-seen";

export default function HairCarePrompt() {
  const { lang } = useLang();
  const en = lang === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"invite" | "quiz">("invite");

  useEffect(() => {
    const show = (next: "invite" | "quiz") => {
      setView(next);
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    const fromLink = () => {
      if (location.hash === "#hair-care") show("quiz");
    };
    if (location.hash === "#hair-care") {
      fromLink();
    } else {
      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN) === "1" || sessionStorage.getItem("alis-hair-quiz-sent") === "1";
        sessionStorage.setItem(SEEN, "1");
      } catch { /* The prompt still works when storage is unavailable. */ }
      if (!seen) show("invite");
    }
    window.addEventListener("hashchange", fromLink);
    return () => window.removeEventListener("hashchange", fromLink);
  }, []);

  return (
    <section id="hair-care" className="bg-white">
      <div className="mx-auto w-[96%] max-w-[1760px] py-3">
        <button type="button" aria-haspopup="dialog" onClick={() => {
          setView("quiz");
          dialog.current?.showModal();
        }} className="rounded-full border border-ink/15 px-4 py-2 text-[13px] text-ink transition-colors hover:bg-ink hover:text-white">
          {en ? "Find your hair care" : "Подобрать уход за волосами"} <span aria-hidden>→</span>
        </button>
      </div>
      <dialog ref={dialog} aria-labelledby="hair-prompt-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          if (location.hash === "#hair-care") history.replaceState(null, "", location.pathname + location.search);
        }}
        className={`hair-dialog fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-none overflow-y-auto rounded-[24px] bg-white text-ink shadow-[0_24px_90px_rgba(0,0,0,.2)] backdrop:bg-black/50 ${view === "quiz" ? "sm:w-[94%] sm:max-w-5xl p-4 sm:p-6" : "sm:max-w-[440px] p-5 sm:p-6"}`}>
        {view === "invite" ? (
          <div>
            <div className="relative h-36 overflow-hidden rounded-[16px] sm:h-44">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/alis/work_hair_waves.jpg" alt="" className="h-full w-full object-cover object-[50%_40%]" />
              <button type="button" onClick={() => dialog.current?.close()} aria-label={en ? "Close" : "Закрыть"} className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl">×</button>
            </div>
            <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-ink/55">ÁLIS BEAUTY</p>
            <h2 id="hair-prompt-title" className="mt-2 !text-[23px]">{en ? "Hair care chosen for you" : "Подберём уход для ваших волос"}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{en ? "Answer 5 questions and a specialist will suggest products for your hair." : "Ответьте на 5 вопросов, и специалист подберёт средства под ваш тип волос и цели."}</p>
            <button type="button" onClick={() => setView("quiz")} className="mt-5 min-h-11 w-full rounded-[12px] bg-ink px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-ink/85">
              {en ? "Start the quiz" : "Подобрать уход"}
            </button>
            <button type="button" onClick={() => dialog.current?.close()} className="mt-2 min-h-10 w-full text-[13px] text-ink/60 hover:text-ink">
              {en ? "Maybe later" : "Позже"}
            </button>
          </div>
        ) : (
          <div>
            <div className="sticky top-0 z-10 mb-3 flex items-center justify-between gap-3 border-b border-ink/10 bg-white py-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ink/55">ÁLIS BEAUTY</p>
                <h2 id="hair-prompt-title" className="mt-1 !text-[18px] sm:!text-[24px]">{en ? "Find your hair care" : "Подбор ухода за волосами"}</h2>
              </div>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={en ? "Close" : "Закрыть"} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-xl hover:bg-ink hover:text-white">×</button>
            </div>
            <HairQuiz compact />
          </div>
        )}
      </dialog>
    </section>
  );
}
