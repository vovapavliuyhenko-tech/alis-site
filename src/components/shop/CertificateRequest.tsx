"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./CertificateRequest.module.css";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { validCertificateAmount, type CertificateFormat } from "@/lib/certificate";

const AMOUNTS = [2000, 3000, 5000, 7000, 10000];

export default function CertificateRequest() {
  const { lang } = useLang();
  const en = lang === "en";
  const t = (ru: string, english: string) => en ? english : ru;
  const [step, setStep] = useState(0);
  const [amount, setAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [format, setFormat] = useState<CertificateFormat>("electronic");
  const finalAmount = customAmount ? Number(customAmount) : amount;
  const validAmount = validCertificateAmount(finalAmount);
  const formatNames: Record<CertificateFormat, string> = {
    electronic: t("Электронный на email", "Electronic by email"),
    pickup: t("Бумажный, самовывоз из салона", "Printed, salon pickup"),
    delivery: t("Бумажный, доставка", "Printed, delivery"),
  };
  const card = (selected: boolean) => `rounded-[16px] border p-4 text-left transition-colors duration-300 sm:p-5 ${selected ? "border-[#17191a] ring-1 ring-[#17191a]" : "border-[#17191a]/12 hover:border-[#17191a]/40"}`;
  const field = "h-12 w-full rounded-[14px] bg-[#f6f4f1] px-4 text-[14px] text-[#17191a] outline-none placeholder:text-[#17191a]/40 focus:ring-1 focus:ring-[#17191a]/25";

  return (
    <section id="certificates" className="scroll-mt-24 bg-white pb-16 pt-3 lg:pb-24">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <div className="section-heading text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45">ÁLIS BEAUTY</p>
          <h1 className="mt-2 text-[#17191a]">{t("Подарочный сертификат", "Gift certificate")}</h1>
        </div>

        <div className="grid overflow-hidden rounded-[22px] border border-[#17191a]/[0.07] bg-white shadow-[0_24px_50px_-28px_rgba(23,25,26,0.28)] sm:rounded-[28px] lg:min-h-[590px] lg:grid-cols-2">
          <div className="flex flex-col items-center justify-center gap-3 bg-[#f6f4f1] p-4 sm:p-8 lg:border-r lg:border-[#17191a]/[0.07]">
            <div className="w-full max-w-[260px] sm:max-w-[365px]">
              <div className={styles.envelope} data-open={envelopeOpen}>
                {([styles.back, styles.pocket, styles.closed]).map((layer) => (
                  <div key={layer} className={`${styles.layer} ${layer}`} aria-hidden={layer !== styles.closed || envelopeOpen}>
                    <div className={styles.sprite}>
                      <Image
                        src="/assets/alis/gift-envelope-lossless.webp"
                        alt={layer === styles.closed ? t("Закрытый подарочный конверт ÁLIS BEAUTY", "Closed ÁLIS BEAUTY gift envelope") : ""}
                        fill
                        sizes="(max-width: 639px) 610px, 860px"
                        loading="eager"
                      />
                    </div>
                  </div>
                ))}
                <div className={styles.paper} aria-hidden={!envelopeOpen}>
                  <div className={styles.certificate}>
                    <div className="absolute inset-0 overflow-hidden rounded-t-[12px] shadow-[0_3px_10px_rgba(50,22,18,.24)]">
                      <Image src="/assets/alis/approved-6136.webp" alt={t("Подарочный сертификат ÁLIS BEAUTY", "ÁLIS BEAUTY gift certificate")} fill sizes="(max-width: 639px) 215px, 300px" loading="eager" />
                      <div className="absolute left-[27%] top-[53%] flex h-[8%] w-[46%] items-center justify-center bg-[#f3e7d4] text-center text-[clamp(7px,1vw,11px)] font-medium text-[#74332d]">
                        {validAmount ? `${t("на сумму", "value")} ${finalAmount.toLocaleString("ru-RU")} ₽` : "—"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full rounded-[14px] bg-white/90 px-4 py-3 text-center">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#17191a]/50">{t("Номинал сертификата", "Certificate value")}</span>
              <p className="mt-1 font-display text-[25px] tabular-nums text-[#17191a]">{validAmount ? `${finalAmount.toLocaleString("ru-RU")} ₽` : t("Выберите сумму", "Choose an amount")}</p>
              <p className="text-[12px] text-[#17191a]/55">{formatNames[format]}</p>
            </div>
          </div>

          <div className="flex min-h-[510px] flex-col p-4 sm:p-8 lg:p-10">
            <div className="flex flex-1 flex-col">
              <div className="flex gap-2" aria-label={t("Шаги оформления", "Order steps")}>
                {[0, 1].map((n) => <span key={n} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${n <= step ? "bg-[#17191a]" : "bg-[#17191a]/12"}`} />)}
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.17em] text-[#17191a]/45">
                {t("Шаг", "Step")} {step + 1} {t("из 2", "of 2")} · {[t("Сумма", "Amount"), t("Формат", "Format")][step]}
              </p>

              <div key={step} className="mt-2 flex-1 animate-[box-in_.4s_cubic-bezier(.22,.61,.36,1)]">
                {step === 0 && (
                  <>
                    <h2 className="text-[#17191a]">{t("Выберите сумму", "Choose an amount")}</h2>
                    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {AMOUNTS.map((value) => (
                        <button key={value} type="button" aria-pressed={!customAmount && amount === value} onClick={() => { setEnvelopeOpen(true); setAmount(value); setCustomAmount(""); }} className={`rounded-[14px] border px-3 py-3.5 text-[14px] tabular-nums transition-colors sm:py-4 sm:text-[15px] ${!customAmount && amount === value ? "border-[#17191a] bg-[#17191a] text-white" : "border-[#17191a]/12 hover:border-[#17191a]/45"}`}>
                          {value.toLocaleString("ru-RU")} ₽
                        </button>
                      ))}
                    </div>
                    <label className="mt-5 block text-[12px] text-[#17191a]/60">
                      {t("Или укажите свою сумму от 500 до 500 000 ₽", "Or enter an amount from 500 to 500,000 ₽")}
                      <input type="number" min="500" max="500000" step="100" value={customAmount} onFocus={() => setEnvelopeOpen(true)} onChange={(event) => { setEnvelopeOpen(true); setCustomAmount(event.target.value); }} placeholder={t("Своя сумма", "Custom amount")} className={`${field} mt-2`} />
                    </label>
                    {customAmount && !validAmount && <p className="mt-2 text-[12px] text-red-800">{t("Введите сумму от 500 до 500 000 ₽.", "Enter an amount from 500 to 500,000 ₽.")}</p>}
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2 className="text-[#17191a]">{t("Как вручить сертификат?", "How would you like to give it?")}</h2>
                    <div className="mt-5 grid gap-2.5">
                      {([
                        ["electronic", t("Электронный", "Electronic"), t("Отправим получателю на email", "Sent to the recipient by email")],
                        ["pickup", t("Бумажный, самовывоз", "Printed, salon pickup"), t("Заберите сертификат в салоне ÁLIS BEAUTY", "Pick up the certificate at ÁLIS BEAUTY")],
                        ["delivery", t("Бумажный, доставка", "Printed, delivery"), t("Укажите адрес получателя на следующем шаге", "Enter the recipient's address on the next step")],
                      ] as [CertificateFormat, string, string][]).map(([id, title, note]) => (
                        <button key={id} type="button" aria-pressed={format === id} onClick={() => setFormat(id)} className={card(format === id)}>
                          <span className="block text-[15px] font-medium text-[#17191a]">{title}</span>
                          <span className="mt-1 block text-[12px] leading-relaxed text-[#17191a]/55">{note}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#17191a]/10 pt-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="min-h-11 px-3 text-[12px] text-[#17191a]/60 hover:text-[#17191a]">← {t("Назад", "Back")}</button> : <span className="text-[12px] text-[#17191a]/55">{validAmount ? `${finalAmount.toLocaleString("ru-RU")} ₽` : t("Выберите сумму", "Choose an amount")}</span>}
                {step === 0 ? (
                  <button type="button" disabled={step === 0 && !validAmount} onClick={() => setStep(step + 1)} className="min-h-11 rounded-full bg-[#17191a] px-7 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-opacity disabled:opacity-35">{t("Далее", "Next")} →</button>
                ) : (
                  <Link
                    href={{ pathname: "/checkout", query: { certificate: finalAmount, format } }}
                    className="inline-flex min-h-11 items-center rounded-full bg-[#17191a] px-5 text-[11px] font-medium uppercase tracking-[0.1em] text-white sm:px-7"
                  >
                    {t("К оформлению", "Checkout")} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes box-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } } @media (prefers-reduced-motion: reduce) { #certificates * { animation: none !important; transition-duration: 0.01ms !important; } }`}</style>
    </section>
  );
}
