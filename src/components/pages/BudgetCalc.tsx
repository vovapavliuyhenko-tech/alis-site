"use client";
// АНКЕТА «РАССЧИТАТЬ БЮДЖЕТ» (консьерж-сервис) — встроена в тёмную плашку
// «Ваша дата может быть уже занята» (#calc), без всплывающего окна. Ссылки href="#calc"
// просто прокручивают к ней. 4 коротких вопроса кнопками →︎ дата, имя, телефон →︎ подходящий
// пакет (SOLO / BRIDAL / TEAM / DESTINATION). Цен пока нет — точную смету присылает
// менеджер. Ответы уходят в CRM (тип «concierge»).
import { useEffect, useState } from "react";
import CandidateQuiz, { CandidateIntro } from "@/components/pages/CandidateQuiz";
import { useLang } from "@/lib/i18n";
import { sendLead } from "@/lib/sendLead";
import PhoneField, { phoneComplete } from "@/components/ui/PhoneField";
import DateField from "@/components/ui/DateField";

type Loc = { ru: string; en: string };
type Q = { key: string; q: Loc; opts: Loc[]; multi?: boolean };

const QS: Q[] = [
  { key: "format", q: { ru: "Какой у вас повод?", en: "What's the occasion?" }, opts: [
    { ru: "Свадьба", en: "Wedding" }, { ru: "Съёмка", en: "Shoot" }, { ru: "Мероприятие", en: "Event" }, { ru: "Для бизнеса", en: "For business" },
  ] },
  { key: "people", q: { ru: "Сколько человек готовим?", en: "How many people?" }, opts: [
    { ru: "1", en: "1" }, { ru: "2–4", en: "2–4" }, { ru: "5–10", en: "5–10" }, { ru: "Больше 10", en: "More than 10" },
  ] },
  { key: "place", q: { ru: "Где событие?", en: "Where is the event?" }, opts: [
    { ru: "Новороссийск и край", en: "Novorossiysk & region" }, { ru: "Другой город России", en: "Elsewhere in Russia" }, { ru: "Европа", en: "Europe" }, { ru: "СНГ", en: "CIS" },
  ] },
  { key: "services", multi: true, q: { ru: "Что нужно?", en: "What do you need?" }, opts: [
    { ru: "Макияж", en: "Makeup" }, { ru: "Причёска", en: "Hair" }, { ru: "Ногти", en: "Nails" }, { ru: "Сопровождение", en: "Stay-on support" },
  ] },
];

// Плитки «ваши ответы» слева (компьютер)
const SUMMARY: { key: string; label: Loc }[] = [
  { key: "format", label: { ru: "Повод", en: "Occasion" } },
  { key: "people", label: { ru: "Гостей", en: "People" } },
  { key: "place", label: { ru: "Место", en: "Place" } },
  { key: "date", label: { ru: "Дата", en: "Date" } },
  { key: "services", label: { ru: "Услуги", en: "Services" } },
];

// Подходящий пакет по ответам
function pickPack(a: Record<string, string[]>): string {
  const place = a.place?.[0];
  if (place && place !== "Новороссийск и край") return "DESTINATION";
  if (a.format?.[0] === "Свадьба") return "BRIDAL";
  if (a.people?.[0] && a.people[0] !== "1") return "TEAM";
  return "SOLO";
}

function ManagerNote({ en }: { en: boolean }) {
  return (
    <p className="flex items-start gap-3 rounded-[14px] border border-[#17191a]/10 bg-[#f6f4f1] px-4 py-3.5 text-[13px] leading-[1.5] text-[#17191a] sm:text-[14px]">
      <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#17191a]" />
      <span>{en ? "Our manager will contact you after you submit your request to clarify the event details." : "Менеджер свяжется с вами после отправки заявки и уточнит детали выезда."}</span>
    </p>
  );
}

export default function BudgetCalc() {
  const { lang } = useLang();
  const en = lang === "en";
  const [step, setStep] = useState(0); // 0..3 вопросы, 4 — контакты, 5 — результат
  const [ans, setAns] = useState<Record<string, string[]>>({});
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  // Вкладки последнего блока: клиент («Рассчитать выезд») / специалист («Хочу в команду» — анкета кандидата).
  // Ссылка с #team (меню «Вакансии →︎ Консьерж» и т. п.) сразу открывает анкету кандидата.
  const [mode, setMode] = useState<"client" | "team">("client");
  useEffect(() => {
    const go = () => {
      if (location.hash === "#team" || location.hash === "#career") {
        setMode("team");
        document.getElementById("calc")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (location.hash === "#calc") setMode("client");
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const choose = (q: Q, v: string) => {
    if (q.multi) {
      const cur = ans[q.key] || [];
      setAns({ ...ans, [q.key]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] });
      return;
    }
    setAns({ ...ans, [q.key]: [v] });
    setStep((s) => s + 1);
  };

  const phoneOk = phoneComplete(phone);
  const [delivery, setDelivery] = useState<"idle" | "sending" | "error">("idle");
  const send = async () => {
    if (!phoneOk || !consent || delivery === "sending") return;
    setDelivery("sending");
    const delivered = await sendLead({
      kind: "concierge",
      name,
      phone,
      details: {
        Форма: "Рассчитать бюджет (анкета)",
        Повод: ans.format?.join(", "),
        Человек: ans.people?.join(", "),
        Место: ans.place?.join(", "),
        Услуги: ans.services?.join(", "),
        Дата: date,
        Пакет: pickPack(ans),
      },
    });
    setDelivery(delivered ? "idle" : "error");
    if (delivered) setStep(5);
  };

  const q = QS[step];
  const pack = pickPack(ans);
  const btn = "flex w-full items-center justify-center rounded-[12px] border border-[#17191a] bg-[#17191a] py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#17191a] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#17191a] disabled:hover:text-white sm:py-3.5 sm:text-[12px] sm:tracking-[0.16em]";
  const field = "h-[46px] w-full rounded-[14px] bg-[#f6f4f1] px-4 focus:ring-1 focus:ring-[#17191a]/25 text-[13px] text-[#17191a] outline-none placeholder:text-[#17191a]/35 sm:h-[48px] sm:rounded-[16px] sm:px-5 sm:text-[15px] autofill:shadow-[inset_0_0_0_1000px_#fff] autofill:[-webkit-text-fill-color:#17191a]";
  const link = "text-[11px] uppercase tracking-[0.14em] text-[#17191a]/55 transition-colors hover:text-[#17191a] disabled:opacity-35";

  return (
    <section id="calc" className="scroll-mt-24 bg-white section-y">
      {/* Компьютер: слева заголовок и ваши ответы (заполняются по ходу), справа — шаги анкеты */}
      <div className="r-reveal mx-auto grid w-[96%] max-w-[1760px] gap-5 rounded-[22px] border border-[#17191a]/[0.06] bg-white px-4 py-7 text-[#17191a] shadow-[0_24px_50px_-28px_rgba(23,25,26,0.35)] sm:gap-8 sm:rounded-[28px] sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-10 lg:px-20 lg:py-14">
        {/* Переключатель: клиент / специалист */}
        <div className="flex justify-center lg:col-span-2">
          <div className="relative inline-grid grid-cols-2 rounded-full bg-[#f6f4f1] p-1">
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#17191a] transition-transform duration-500 ease-[cubic-bezier(.22,.61,.36,1)]"
              style={{ transform: mode === "team" ? "translateX(100%)" : "none" }}
            />
            {([["client", en ? "Calculate the trip" : "Рассчитать выезд"], ["team", en ? "Join the team" : "Хочу в команду"]] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                aria-pressed={mode === id}
                className={`relative z-10 rounded-full px-4 py-2.5 text-[10.5px] uppercase tracking-[0.12em] transition-colors duration-500 sm:px-8 sm:text-[12px] ${mode === id ? "text-white" : "text-[#17191a]/60 hover:text-[#17191a]"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === "team" ? (
          <>
            <CandidateIntro />
            <CandidateQuiz />
          </>
        ) : (
        <>
        <div className="flex flex-col text-left">
          <h2 className="text-[#17191a]">{en ? "Your date may already be taken" : "Ваша дата может быть уже занята"}</h2>
          <p className="mt-2 !text-[12.5px] text-[#17191a]/65 sm:mt-3 sm:!text-[15px]">{en ? "We’ll prepare a personalised estimate based on your preferences." : "Мы подготовим индивидуальный расчёт стоимости с учётом ваших пожеланий."}</p>
          {/* Ваши ответы — только на компьютере: плитки заполняются по ходу анкеты,
              пустые — пунктиром; внизу — пакет, который подходит по ответам */}
          <div className="mt-7 hidden flex-1 flex-col justify-end lg:flex">
            <div className="grid grid-cols-2 gap-2">
              {SUMMARY.map((row) => {
                const v = row.key === "date"
                  ? (date ? date.split("-").reverse().join(".") : "")
                  : (ans[row.key] || []).map((r) => QS.find((x) => x.key === row.key)?.opts.find((o) => o.ru === r)?.[lang] || r);
                const filled = Array.isArray(v) ? v.length > 0 : !!v;
                return (
                  <div
                    key={row.key}
                    className={`rounded-[14px] border px-4 py-2.5 transition-colors duration-500 ${row.key === "services" ? "col-span-2" : ""} ${
                      filled ? "border-transparent bg-[#f6f4f1]" : "border-transparent bg-[#f6f4f1]/55"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#17191a]/45">{row.label[lang]}</span>
                      <span key={filled ? "on" : "off"} className={`hidden h-1.5 w-1.5 rounded-full transition-colors duration-500 ${filled ? "bg-[#17191a] animate-[alis-dot_.9s_ease-out]" : "bg-[#17191a]/12"}`} />
                    </div>
                    {Array.isArray(v) && row.key === "services" ? (
                      <div className="mt-2 flex min-h-[26px] flex-wrap gap-1.5">
                        {v.length ? v.map((x) => (
                          <span key={x} className="animate-[alis-chip_.45s_cubic-bezier(.2,.9,.3,1.3)] rounded-full bg-white px-2.5 py-0.5 text-[12px] text-[#17191a]">{x}</span>
                        )) : <span className="text-[16px] text-[#17191a]/20">—</span>}
                      </div>
                    ) : (
                      <p className="mt-1 overflow-hidden font-display text-[16px] tracking-[0.02em]">
                        <span key={(Array.isArray(v) ? v.join(",") : v) || "—"} className={`block ${filled ? "animate-[alis-val_.55s_cubic-bezier(.2,.8,.2,1)] text-[#17191a]" : "text-[#17191a]/20"}`}>{(Array.isArray(v) ? v.join(", ") : v) || "—"}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-2"><ManagerNote en={en} /></div>
            {/* Подходящий пакет — аккуратная белая плашка, появляется после первого ответа */}
            <div className={`mt-2 flex items-center justify-between rounded-[14px] bg-[#17191a] px-4 py-3 text-white transition-all duration-500 ${ans.format?.length ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/55">{en ? "Your package" : "Вам подходит пакет"}</span>
              <span key={pack} className="font-display text-[16px] uppercase tracking-[0.1em]">
                {pack.split("").map((ch, k) => (
                  <span key={k} className="inline-block animate-[alis-letter_.5s_cubic-bezier(.2,.8,.2,1)_both]" style={{ animationDelay: `${k * 0.04}s` }}>{ch}</span>
                ))}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full text-left">
          {/* Прогресс */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45">
              {step < 5 ? `${en ? "Step" : "Шаг"} ${step + 1} / 5` : en ? "Done" : "Готово"}
            </span>
          </div>
          <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-[#17191a]/12">
            <div className="h-full bg-[#17191a] transition-all duration-500" style={{ width: `${(Math.min(step, 5) / 5) * 100}%` }} />
          </div>

          {step < 4 && q && (
            <div key={step} className="animate-[alis-calc-in_.4s_ease]">
              <p className="mt-4 font-display text-[13px] uppercase tracking-[0.04em] sm:mt-5 sm:text-[17px]">{q.q[lang]}</p>
              {q.multi && <p className="mt-1 !text-[11px] text-[#17191a]/50 sm:!text-[12.5px]">{en ? "You can pick several" : "Можно выбрать несколько"}</p>}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {q.opts.map((o) => {
                  const on = (ans[q.key] || []).includes(o.ru);
                  return (
                    <button
                      key={o.ru}
                      style={{ animationDelay: `${q.opts.indexOf(o) * 0.06}s` }}
                      type="button"
                      onClick={() => choose(q, o.ru)}
                      className={`animate-[alis-calc-in_.45s_ease_both] flex min-h-[42px] items-center justify-center rounded-[12px] border px-2.5 py-2 text-center text-[11.5px] leading-tight transition-all active:scale-[0.97] sm:min-h-0 sm:py-3 sm:rounded-[16px] sm:text-[14px] ${on ? "border-[#17191a] bg-[#17191a] text-white" : "border-transparent bg-[#f6f4f1] text-[#17191a] hover:border-[#17191a]/30"}`}
                    >
                      {o[lang]}
                    </button>
                  );
                })}
              </div>
              {q.key === "services" && <div className="mt-4 lg:hidden"><ManagerNote en={en} /></div>}
              <div className="mt-5 flex items-center justify-between">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className={link}>←︎ {en ? "Back" : "Назад"}</button> : <span />}
                {q.multi && (
                  <button type="button" onClick={() => setStep(step + 1)} disabled={!(ans[q.key] || []).length} className={link}>
                    {en ? "Next" : "Далее"} →︎
                  </button>
                )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-[alis-calc-in_.4s_ease]">
              <p className="mt-4 font-display text-[13px] uppercase tracking-[0.04em] sm:mt-5 sm:text-[17px]">{en ? "Where to send the estimate?" : "Куда прислать расчёт?"}</p>
              <div className="mt-4 flex flex-col gap-2">
                <DateField lang={lang} value={date} onChange={setDate} className="[&>button]:!bg-[#f6f4f1]" />
                <input type="text" placeholder={en ? "Name" : "Имя"} value={name} onChange={(e) => setName(e.target.value)} className={field} />
                <PhoneField lang={lang} value={phone} onChange={setPhone} className="!bg-[#f6f4f1]" />
              </div>
              <label className="mt-4 flex cursor-pointer items-center gap-2.5">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="h-4 w-4 shrink-0 cursor-pointer accent-[#17191a]" />
                <span className="whitespace-nowrap text-[clamp(10px,2.8vw,11px)] text-[#17191a]/55">
                  {en ? "I agree to the processing of my " : "Даю согласие на обработку "}
                  <a href="/policy" className="underline underline-offset-2">{en ? "personal data" : "персональных данных"}</a>
                </span>
              </label>
              <button type="button" onClick={send} disabled={!phoneOk || !consent || delivery === "sending"} className={`mt-4 ${btn}`}>{delivery === "sending" ? (en ? "Sending…" : "Отправляем…") : (en ? "Calculate the budget" : "Рассчитать бюджет")}</button>
              {delivery === "error" && <p role="alert" className="mt-2 text-sm text-red-800">{en ? "Could not send your request. Please try again." : "Не удалось отправить заявку. Попробуйте ещё раз."}</p>}
              <button type="button" onClick={() => setStep(3)} className={`mt-4 ${link}`}>←︎ {en ? "Back" : "Назад"}</button>
            </div>
          )}

          {step === 5 && (
            <div className="animate-[alis-calc-in_.4s_ease] py-4 text-center">
              <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45">{en ? "Your package" : "Вам подходит пакет"}</p>
              <p className="mx-auto mt-3 inline-block rounded-full border border-[#17191a]/25 px-5 py-2 font-display text-[15px] uppercase tracking-[0.18em] sm:text-[17px]">{pack}</p>
              <p className="mx-auto mt-3 max-w-[34ch] !text-[12.5px] leading-[1.55] text-[#17191a]/70 sm:!text-[14px]">
                {en ? "Thank you! We will reply within 15 minutes and send the exact estimate." : "Спасибо! Ответим за 15 минут и пришлём точную смету."}
              </p>
            </div>
          )}
        </div>
        </>
        )}
      </div>
      <style>{`
        @keyframes alis-calc-in { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
        @keyframes alis-val { from { opacity: 0; transform: translateY(100%) } to { opacity: 1; transform: none } }
        @keyframes alis-chip { from { opacity: 0; transform: scale(.6) } to { opacity: 1; transform: none } }
        @keyframes alis-dot { 0% { box-shadow: 0 0 0 0 rgba(255,255,255,.5) } 100% { box-shadow: 0 0 0 10px rgba(255,255,255,0) } }
        @keyframes alis-letter { from { opacity: 0; transform: translateY(60%) } to { opacity: 1; transform: none } }
        @media (prefers-reduced-motion: reduce) { #calc * { animation: none !important } }
      `}</style>
    </section>
  );
}
