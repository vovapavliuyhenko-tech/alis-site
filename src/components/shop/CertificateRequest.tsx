"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { sendLead } from "@/lib/sendLead";
import PhoneField, { phoneComplete } from "@/components/ui/PhoneField";

const AMOUNTS = [2000, 3000, 5000, 7000, 10000];
type Format = "electronic" | "pickup" | "delivery";
type Contact = "whatsapp" | "telegram" | "max";

export default function CertificateRequest() {
  const { lang } = useLang();
  const en = lang === "en";
  const t = (ru: string, english: string) => en ? english : ru;
  const [step, setStep] = useState(0);
  const [amount, setAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [format, setFormat] = useState<Format>("electronic");
  const [contact, setContact] = useState<Contact>("whatsapp");
  const [buyer, setBuyer] = useState("");
  const [phone, setPhone] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const finalAmount = customAmount ? Number(customAmount) : amount;
  const validAmount = Number.isFinite(finalAmount) && finalAmount >= 500 && finalAmount <= 500000;
  const validContact = contact === "whatsapp" ? phoneComplete(phone) : contactValue.trim().length >= 3;
  const formatNames: Record<Format, string> = {
    electronic: t("Электронный на email", "Electronic by email"),
    pickup: t("Бумажный, самовывоз из салона", "Printed, salon pickup"),
    delivery: t("Бумажный, доставка", "Printed, delivery"),
  };
  const card = (selected: boolean) => `rounded-[16px] border p-4 text-left transition-colors duration-300 sm:p-5 ${selected ? "border-[#17191a] ring-1 ring-[#17191a]" : "border-[#17191a]/12 hover:border-[#17191a]/40"}`;
  const field = "h-12 w-full rounded-[14px] bg-[#f6f4f1] px-4 text-[14px] text-[#17191a] outline-none placeholder:text-[#17191a]/40 focus:ring-1 focus:ring-[#17191a]/25";

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!buyer.trim() || !validAmount || !validContact || !consent || status === "sending") return;
    const formData = new FormData(event.currentTarget);
    setStatus("sending");
    const sent = await sendLead({
      kind: "shop",
      name: buyer.trim(),
      phone: contact === "whatsapp" ? phone : "",
      details: {
        Форма: "Подарочный сертификат",
        Номинал: `${finalAmount} ₽`,
        Формат: formatNames[format],
        Получатель: String(formData.get("recipient") ?? ""),
        Email: format === "electronic" ? String(formData.get("email") ?? "") : "",
        Адрес: format === "delivery" ? String(formData.get("address") ?? "") : "",
        Поздравление: String(formData.get("wish") ?? ""),
        "Удобный способ связи": contact === "whatsapp" ? "WhatsApp" : contact === "telegram" ? "Telegram" : "MAX",
        "Контакт для связи": contact === "whatsapp" ? phone : contactValue.trim(),
        Оплата: String(formData.get("payment") ?? "") === "online" ? "Онлайн, ссылку пришлёт менеджер после подтверждения" : "В салоне",
      },
    });
    setStatus(sent ? "sent" : "error");
  };

  return (
    <section id="certificates" className="scroll-mt-24 bg-white pb-16 pt-3 lg:pb-24">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <div className="mb-7 text-center sm:mb-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45">ÁLIS BEAUTY</p>
          <h1 className="mt-2 text-[#17191a]">{t("Подарочный сертификат", "Gift certificate")}</h1>
        </div>

        <div className="grid overflow-hidden rounded-[22px] border border-[#17191a]/[0.07] bg-white shadow-[0_24px_50px_-28px_rgba(23,25,26,0.28)] sm:rounded-[28px] lg:min-h-[590px] lg:grid-cols-2">
          <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden bg-[#f6f4f1] p-5 sm:min-h-[420px] sm:p-8 lg:min-h-0 lg:border-r lg:border-[#17191a]/[0.07]">
            <div className="relative flex h-[290px] w-full max-w-[620px] -translate-y-5 items-center justify-center sm:h-[390px] lg:h-[460px]">
              <div aria-hidden={envelopeOpen} className={`absolute left-1/2 top-1/2 w-[94%] -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-[750ms] ease-[cubic-bezier(.22,.75,.25,1)] sm:w-[90%] ${envelopeOpen ? "scale-[.92] opacity-0" : "scale-100 opacity-100"}`}>
                <div className="relative aspect-[1.47] drop-shadow-[0_22px_30px_rgba(80,24,24,.2)]">
                  <Image src="/assets/alis/gift-envelope.png" alt={t("Закрытый подарочный конверт ÁLIS BEAUTY", "Closed ÁLIS BEAUTY gift envelope")} fill priority sizes="(max-width: 1023px) 85vw, 40vw" className="object-cover object-left" />
                </div>
              </div>

              <div aria-hidden={!envelopeOpen} className="absolute left-1/2 top-1/2 w-[74%] max-w-[390px] -translate-x-1/2 -translate-y-1/2">
                <div className={`transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(.22,.75,.25,1)] ${envelopeOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-5 scale-[.94] opacity-0"}`}>
                  <div className="relative aspect-[87/100] drop-shadow-[0_22px_30px_rgba(80,24,24,.2)]">
                    <Image src="/assets/alis/gift-envelope.png" alt="" fill sizes="(max-width: 1023px) 70vw, 34vw" className="object-cover object-right" />
                    <div className={`absolute left-1/2 top-[24%] z-10 w-[112%] -translate-x-1/2 transition-[opacity,transform] delay-[180ms] duration-[750ms] ease-[cubic-bezier(.22,.75,.25,1)] ${envelopeOpen ? "translate-y-0 opacity-100" : "translate-y-14 opacity-0"}`}>
                      <div className="relative aspect-[1290/779] overflow-hidden rounded-t-[18px] drop-shadow-[0_12px_20px_rgba(50,22,18,.24)]">
                        <Image src="/assets/alis/approved-6136.webp" alt={t("Подарочный сертификат ÁLIS BEAUTY", "ÁLIS BEAUTY gift certificate")} fill sizes="(max-width: 1023px) 80vw, 34vw" className="object-contain" />
                        <div className="absolute left-[27%] top-[53%] flex h-[8%] w-[46%] items-center justify-center bg-[#f3e7d4] text-center text-[clamp(8px,1vw,13px)] font-medium text-[#74332d]">
                          {t("на сумму", "value")} {validAmount ? finalAmount.toLocaleString("ru-RU") : "—"} ₽
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-[14px] bg-white/90 px-4 py-3 text-center backdrop-blur-sm sm:inset-x-8 sm:bottom-8">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#17191a]/50">{t("Номинал сертификата", "Certificate value")}</span>
              <p className="mt-1 font-display text-[25px] tabular-nums text-[#17191a]">{validAmount ? `${finalAmount.toLocaleString("ru-RU")} ₽` : t("Выберите сумму", "Choose an amount")}</p>
              <p className="text-[12px] text-[#17191a]/55">{formatNames[format]}</p>
            </div>
          </div>

          <div className="flex min-h-[510px] flex-col p-4 sm:p-8 lg:p-10">
            {status === "sent" ? (
              <div role="status" className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center">
                <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-[#17191a] text-xl text-white">✓</span>
                <h2 className="mt-5 text-[#17191a]">{t("Заявка на сертификат отправлена", "Certificate request sent")}</h2>
                <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-[#17191a]/65">
                  {t("Менеджер свяжется с вами, подтвердит детали и отправит ссылку для онлайн-оплаты либо согласует оплату в салоне.", "Our manager will confirm the details and send an online payment link or arrange payment at the salon.")}
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-1 flex-col">
                <div className="flex gap-2" aria-label={t("Шаги оформления", "Order steps")}>
                  {[0, 1, 2].map((n) => <span key={n} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${n <= step ? "bg-[#17191a]" : "bg-[#17191a]/12"}`} />)}
                </div>
                <p className="mt-4 text-[10px] uppercase tracking-[0.17em] text-[#17191a]/45">
                  {t("Шаг", "Step")} {step + 1} {t("из 3", "of 3")} · {[t("Сумма", "Amount"), t("Формат", "Format"), t("Получатель и оплата", "Recipient & payment")][step]}
                </p>

                <div key={step} className="mt-2 flex-1 animate-[box-in_.4s_cubic-bezier(.22,.61,.36,1)]">
                  {step === 0 && (
                    <>
                      <h2 className="text-[#17191a]">{t("Выберите сумму", "Choose an amount")}</h2>
                      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {AMOUNTS.map((value) => (
                          <button key={value} type="button" aria-pressed={!customAmount && amount === value} onFocus={() => setEnvelopeOpen(true)} onClick={() => { setEnvelopeOpen(true); setAmount(value); setCustomAmount(""); }} className={`rounded-[14px] border px-3 py-3.5 text-[14px] tabular-nums transition-colors sm:py-4 sm:text-[15px] ${!customAmount && amount === value ? "border-[#17191a] bg-[#17191a] text-white" : "border-[#17191a]/12 hover:border-[#17191a]/45"}`}>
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
                        ] as [Format, string, string][]).map(([id, title, note]) => (
                          <button key={id} type="button" aria-pressed={format === id} onClick={() => setFormat(id)} className={card(format === id)}>
                            <span className="block text-[15px] font-medium text-[#17191a]">{title}</span>
                            <span className="mt-1 block text-[12px] leading-relaxed text-[#17191a]/55">{note}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h2 className="text-[#17191a]">{t("Детали сертификата", "Certificate details")}</h2>
                      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        <label className="text-[12px] text-[#17191a]/60">{t("Имя получателя", "Recipient name")}<input name="recipient" required maxLength={100} className={`${field} mt-1`} /></label>
                        <label className="text-[12px] text-[#17191a]/60">{t("Ваше имя", "Your name")}<input value={buyer} onChange={(event) => setBuyer(event.target.value)} required maxLength={100} autoComplete="name" className={`${field} mt-1`} /></label>
                        {format === "electronic" && <label className="text-[12px] text-[#17191a]/60 sm:col-span-2">{t("Email для отправки сертификата", "Email to receive the certificate")}<input name="email" type="email" required autoComplete="email" className={`${field} mt-1`} /></label>}
                        {format === "delivery" && <label className="text-[12px] text-[#17191a]/60 sm:col-span-2">{t("Адрес доставки", "Delivery address")}<input name="address" required maxLength={250} placeholder={t("Город, улица, дом, квартира", "City, street, building, apartment")} className={`${field} mt-1`} /></label>}
                      </div>
                      <label className="mt-3 block text-[12px] text-[#17191a]/60">{t("Поздравление (по желанию)", "Greeting (optional)")}<textarea name="wish" rows={2} maxLength={500} className={`${field} mt-1 h-auto py-3`} /></label>

                      <fieldset className="mt-4">
                        <legend className="text-[12px] text-[#17191a]/60">{t("Куда связаться по заказу", "How should we contact you?")}</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {([["whatsapp", "WhatsApp"], ["telegram", "Telegram"], ["max", "MAX"]] as [Contact, string][]).map(([id, title]) => (
                            <button key={id} type="button" aria-pressed={contact === id} onClick={() => setContact(id)} className={`rounded-full border px-3 py-2 text-[12px] transition-colors ${contact === id ? "border-[#17191a] bg-[#17191a] text-white" : "border-[#17191a]/15 text-[#17191a]"}`}>{title}</button>
                          ))}
                        </div>
                      </fieldset>
                      {contact === "whatsapp" ? (
                        <PhoneField lang={lang} value={phone} onChange={setPhone} className="mt-2 !bg-[#f6f4f1]" />
                      ) : (
                        <input value={contactValue} onChange={(event) => setContactValue(event.target.value)} required minLength={3} maxLength={100} placeholder={contact === "telegram" ? "@username" : t("Телефон или username в MAX", "Phone number or MAX username")} className={`${field} mt-2`} />
                      )}

                      <div className="mt-4">
                        <p className="text-[12px] text-[#17191a]/60">{t("Способ оплаты", "Payment method")}</p>
                        <label className="mt-2 flex cursor-pointer items-start gap-2 rounded-[12px] border border-[#17191a]/12 p-3 text-[12px]">
                          <input type="radio" name="payment" value="online" defaultChecked className="mt-0.5 accent-[#17191a]" />
                          <span><span className="block font-medium">{t("Онлайн по ссылке", "Online by payment link")}</span><span className="mt-0.5 block text-[#17191a]/55">{t("Менеджер пришлёт ссылку после подтверждения заказа.", "The manager will send a link after confirming the order.")}</span></span>
                        </label>
                        {format === "pickup" && (
                          <label className="mt-2 flex cursor-pointer items-start gap-2 rounded-[12px] border border-[#17191a]/12 p-3 text-[12px]">
                            <input type="radio" name="payment" value="salon" className="mt-0.5 accent-[#17191a]" />
                            <span><span className="block font-medium">{t("При получении в салоне", "At the salon")}</span><span className="mt-0.5 block text-[#17191a]/55">{t("Оплатите при самовывозе.", "Pay when picking up the certificate.")}</span></span>
                          </label>
                        )}
                      </div>
                      <label className="mt-4 flex cursor-pointer items-start gap-2 text-[11px] leading-relaxed text-[#17191a]/60">
                        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required className="mt-0.5 h-4 w-4 shrink-0 accent-[#17191a]" />
                        <span>{t("Согласие на обработку ", "I consent to processing of my ")}<a className="underline" href="/policy">{t("персональных данных", "personal data")}</a>{t(" и принятие ", " and accept the ")}<a className="underline" href="/offer">{t("оферты", "terms")}</a>.</span>
                      </label>
                    </>
                  )}
                </div>

                {status === "error" && <p role="alert" className="mt-3 text-[13px] text-red-800">{t("Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.", "Could not submit the request. Check your connection and try again.")}</p>}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#17191a]/10 pt-4">
                  {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="min-h-11 px-3 text-[12px] text-[#17191a]/60 hover:text-[#17191a]">← {t("Назад", "Back")}</button> : <span className="text-[12px] text-[#17191a]/55">{validAmount ? `${finalAmount.toLocaleString("ru-RU")} ₽` : t("Выберите сумму", "Choose an amount")}</span>}
                  {step < 2 ? (
                    <button type="button" disabled={step === 0 && !validAmount} onClick={() => setStep(step + 1)} className="min-h-11 rounded-full bg-[#17191a] px-7 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-opacity disabled:opacity-35">{t("Далее", "Next")} →</button>
                  ) : (
                    <button type="submit" disabled={!buyer.trim() || !validAmount || !validContact || !consent || status === "sending"} className="min-h-11 rounded-full bg-[#17191a] px-6 text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-opacity disabled:opacity-35 sm:px-7">
                      {status === "sending" ? t("Отправляем…", "Sending…") : t("Оформить сертификат", "Place certificate order")}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes box-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } } @media (prefers-reduced-motion: reduce) { #certificates * { animation: none !important; transition-duration: 0.01ms !important; } }`}</style>
    </section>
  );
}
