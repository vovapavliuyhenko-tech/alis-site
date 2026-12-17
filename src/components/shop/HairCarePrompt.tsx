"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { HairQuiz } from "./HairQuiz";

export default function HairCarePrompt() {
  const { lang } = useLang();
  const en = lang === "en";
  const [open, setOpen] = useState(false);

  return (
    <section id="hair-care" className="bg-white py-4 sm:py-6">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <div className="flex items-center justify-between gap-4 rounded-[16px] border border-[#17191a]/10 bg-white px-4 py-4 sm:px-7 sm:py-5">
          <div>
            <h2 className="!text-[17px] font-medium text-[#17191a] sm:!text-[21px]">
              {en ? "Find your hair care in 30 seconds" : "Подбери уход за волосами за 30 секунд"}
            </h2>
            <p className="mt-1 text-[12px] leading-relaxed text-[#17191a]/60 sm:text-[14px]">
              {en ? "Answer five questions and our stylist will contact you." : "Ответь на 5 вопросов — мастер свяжется с тобой."}
            </p>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="hair-quiz-panel"
            onClick={() => setOpen((value) => !value)}
            className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#17191a] px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#343536] sm:px-6 sm:text-[12px]"
          >
            <span>{open ? (en ? "Close" : "Свернуть") : (en ? "Start" : "Начать")}</span>
            <span aria-hidden className="text-[16px]">{open ? "−" : "→"}</span>
          </button>
        </div>

        <div
          id="hair-quiz-panel"
          aria-hidden={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            {open && <HairQuiz compact />}
          </div>
        </div>
      </div>
    </section>
  );
}
