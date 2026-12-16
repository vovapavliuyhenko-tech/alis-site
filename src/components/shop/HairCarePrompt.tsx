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
        }} className="group flex min-h-14 w-full items-center justify-between rounded-[16px] bg-[#17191a] px-5 text-left text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-[#2b2d2e] sm:px-7 sm:text-[13px]">
          <span>{en ? "Find your hair care" : "Подобрать уход за волосами"}</span>
          <span aria-hidden className="ml-4 text-[20px] font-normal transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </button>
      </div>
      <dialog ref={dialog} aria-labelledby="hair-prompt-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          if (location.hash === "#hair-care") history.replaceState(null, "", location.pathname + location.search);
        }}
        className={`hair-dialog fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-none overflow-y-auto rounded-[24px] bg-white text-ink shadow-[0_24px_90px_rgba(0,0,0,.2)] backdrop:bg-black/50 ${view === "quiz" ? "sm:w-[94%] sm:max-w-5xl p-4 sm:p-6" : "sm:max-w-[720px] p-0"}`}>
        {view === "invite" ? (
          <div>
            <div className="relative h-[clamp(170px,38vh,350px)] overflow-hidden bg-[#e8e1da]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/alis/work_hair_waves.jpg" alt="" className="h-full w-full object-cover object-[50%_40%]" />
              <button type="button" onClick={() => dialog.current?.close()} aria-label={en ? "Close" : "Закрыть"} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/20 text-[30px] font-light leading-none text-white transition-colors hover:bg-black/40 sm:right-5 sm:top-5">×</button>
            </div>
            <div className="bg-[#f3efeb] px-5 pb-5 pt-6 text-center sm:px-8 sm:pb-7 sm:pt-8">
              <h2 id="hair-prompt-title" className="!text-[clamp(22px,3.3vw,34px)] font-normal leading-[1.15]">{en ? "Hair care chosen for you" : "Подберём уход для ваших волос"}</h2>
              <p className="mx-auto mt-3 max-w-[52ch] text-[14px] leading-relaxed text-ink/65 sm:text-[16px]">{en ? "Answer 5 questions and a specialist will suggest products for your hair." : "Ответьте на 5 вопросов, и специалист подберёт средства под ваш тип волос и цели."}</p>
              <button type="button" onClick={() => setView("quiz")} className="mt-5 min-h-12 w-full rounded-[14px] bg-ink px-4 py-3 text-[15px] font-medium text-white transition-colors hover:bg-ink/85 sm:mt-6">
                {en ? "Start the quiz" : "Подобрать уход"}
              </button>
            </div>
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
