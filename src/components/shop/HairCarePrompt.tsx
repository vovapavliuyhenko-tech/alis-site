"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";
import { HairQuiz } from "./HairQuiz";

const SEEN_KEY = "alis-hair-care-invite-seen";

function markSeen() {
  try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* Storage can be unavailable. */ }
}

export default function HairCarePrompt() {
  const { lang } = useLang();
  const en = lang === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openQuiz = () => {
    if (timer.current) clearTimeout(timer.current);
    markSeen();
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1" || sessionStorage.getItem("alis-hair-quiz-sent") === "1";
    } catch { /* The questionnaire still works without storage. */ }
    if (seen) return;
    timer.current = setTimeout(() => {
      const box = document.getElementById("box")?.getBoundingClientRect();
      if (location.hash === "#box" || (box && box.top < window.innerHeight && box.bottom > 0)) return;
      if (!dialog.current || dialog.current.open || document.querySelector("dialog[open], [aria-modal='true']")) return;
      markSeen();
      dialog.current.showModal();
    }, 3000);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  return (
    <section id="hair-care" className="bg-white pt-6 sm:pt-8">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <button
          type="button"
          onClick={openQuiz}
          aria-haspopup="dialog"
          aria-controls="hair-care-dialog"
          className="group flex w-full items-center justify-between gap-4 rounded-[14px] border border-[#17191a] bg-[#17191a] action-pad text-left text-[11px] uppercase tracking-[0.16em] text-white transition-colors duration-500 hover:bg-white hover:text-[#17191a] focus-visible:bg-white focus-visible:text-[#17191a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191a] sm:text-[12px]"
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
        className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-24px)] max-w-none overflow-y-auto overscroll-contain rounded-[22px] border-0 bg-white p-0 text-[#17191a] shadow-[0_24px_90px_rgba(0,0,0,.2)] backdrop:bg-black/50 backdrop:backdrop-blur-[2px] sm:w-[94%] sm:max-w-[1280px] sm:rounded-[28px]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-5 py-3 sm:px-10 sm:py-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#17191a]/50">ÁLIS BEAUTY</span>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={en ? "Close" : "Закрыть"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#17191a]/15 bg-white text-[23px] font-light leading-none text-[#17191a] transition-colors hover:bg-[#17191a] hover:text-white"
          >×</button>
        </div>
        <HairQuiz inDialog />
      </dialog>
    </section>
  );
}
