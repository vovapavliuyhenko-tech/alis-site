"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { HairQuiz } from "./HairQuiz";

const SEEN_KEY = "alis-hair-care-invite-seen";

export default function HairCarePrompt() {
  const { lang } = useLang();
  const en = lang === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const quizTitle = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [view, setView] = useState<"invite" | "quiz">("invite");

  const markSeen = () => {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* Storage can be unavailable. */ }
  };

  const openQuiz = () => {
    if (timer.current) clearTimeout(timer.current);
    markSeen();
    setView("quiz");
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1" || sessionStorage.getItem("alis-hair-quiz-sent") === "1";
    } catch { /* The invitation still works without storage. */ }
    if (seen) return;

    timer.current = setTimeout(() => {
      if (!dialog.current || dialog.current.open || document.querySelector("dialog[open], [aria-modal='true']")) return;
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* Storage can be unavailable. */ }
      setView("invite");
      dialog.current.showModal();
    }, 3000);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (view === "quiz" && dialog.current?.open) quizTitle.current?.focus();
  }, [view]);

  return (
    <section id="hair-care" className="bg-white py-4 sm:py-6">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <button
          type="button"
          onClick={openQuiz}
          aria-haspopup="dialog"
          aria-controls="hair-care-dialog"
          className="group flex w-full items-center justify-between gap-4 rounded-[14px] border border-[#17191a] bg-[#17191a] px-5 py-4 text-left text-[11px] uppercase tracking-[0.16em] text-white transition-colors duration-500 hover:bg-white hover:text-[#17191a] focus-visible:bg-white focus-visible:text-[#17191a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191a] sm:px-7 sm:py-5 sm:text-[12px]"
        >
          <span>{en ? "Find your hair care in 30 seconds" : "Подобрать уход за волосами за 30 секунд"}</span>
          <span aria-hidden className="shrink-0 text-[15px] transition-transform duration-500 group-hover:translate-x-1.5">→︎</span>
        </button>
      </div>

      <dialog
        ref={dialog}
        id="hair-care-dialog"
        aria-labelledby="hair-care-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className={`fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-none overflow-y-auto overscroll-contain rounded-[22px] border-0 bg-white p-0 text-[#17191a] shadow-[0_24px_90px_rgba(0,0,0,.2)] backdrop:bg-black/50 backdrop:backdrop-blur-[2px] sm:rounded-[28px] ${view === "quiz" ? "sm:w-[94%] sm:max-w-[1100px]" : "sm:w-[90%] sm:max-w-[920px]"}`}
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={en ? "Close" : "Закрыть"}
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#17191a]/15 bg-white text-[23px] font-light leading-none text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white sm:right-5 sm:top-5"
          >×</button>
          {view === "invite" ? (
            <div className="grid sm:grid-cols-2">
              <div className="flex flex-col justify-center px-6 pb-7 pt-14 sm:px-9 sm:py-12 lg:px-12">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/50">ÁLIS BEAUTY</p>
                <h2 id="hair-care-dialog-title" className="mt-4 !text-[clamp(23px,3vw,34px)] font-normal leading-[1.15]">
                  {en ? "Hair care chosen for you" : "Подберём уход для ваших волос"}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#17191a]/65 sm:text-[16px]">
                  {en ? "Answer five questions in 30 seconds and our stylist will contact you with a personalised selection." : "Ответьте на 5 вопросов за 30 секунд, и наш стилист свяжется с вами и подберёт средства для ваших волос."}
                </p>
                <button type="button" onClick={openQuiz} className="mt-6 flex w-full items-center justify-between gap-3 rounded-[14px] border border-[#17191a] bg-[#17191a] px-5 py-4 text-left text-[11px] uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-white hover:text-[#17191a] sm:py-4">
                  {en ? "Start the questionnaire" : "Начать подбор"} <span aria-hidden>→︎</span>
                </button>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/alis/work_hair_waves.jpg" alt="" className="h-[150px] w-full object-cover object-[50%_40%] sm:h-full sm:min-h-[330px]" />
            </div>
          ) : (
            <div className="px-4 pb-4 pt-5 sm:px-7 sm:pb-7 sm:pt-7">
              <h2 ref={quizTitle} tabIndex={-1} id="hair-care-dialog-title" className="pr-12 text-[18px] font-medium outline-none sm:text-[22px]">
                {en ? "Hair care questionnaire" : "Анкета подбора ухода"}
              </h2>
              <HairQuiz compact />
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
