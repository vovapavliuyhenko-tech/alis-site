"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { sendLead } from "@/lib/sendLead";
import PhoneField, { phoneComplete } from "@/components/ui/PhoneField";

export default function CertificateRequest() {
  const { lang } = useLang();
  const t = (ru: string, en: string) => lang === "en" ? en : ru;
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [format, setFormat] = useState<"electronic" | "paper">("electronic");
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3";

  return (
    <section id="certificates" className="scroll-mt-24 bg-white pb-16 lg:pb-24">
      <div className="relative mx-auto mb-10 flex min-h-[300px] w-[96%] max-w-[1760px] items-end overflow-hidden rounded-b-[28px] bg-[#ece7e3] sm:min-h-[420px]">
        <div className="absolute inset-y-0 right-0 w-[58%]">
          <Image src="/assets/alis/approved-6135.webp" alt={t("Упаковка ÁLIS BEAUTY", "ÁLIS BEAUTY packaging")} fill priority sizes="58vw" className="object-contain mix-blend-multiply" />
        </div>
        <div className="relative w-[48%] px-4 py-8 sm:px-10 lg:px-16 lg:py-12">
          <p className="text-[10px] uppercase tracking-[0.18em] text-ink/60 sm:text-xs">ÁLIS BEAUTY</p>
          <h1 className="mt-3 text-xl font-normal leading-tight text-ink sm:text-4xl lg:text-5xl">{t("Подарочный сертификат", "Gift certificate")}</h1>
          <p className="mt-3 text-xs text-ink/70 sm:text-base">{t("Подарите время для красоты.", "Give the gift of beauty.")}</p>
          <a href="#certificate-form" className="mt-5 inline-flex rounded-full bg-ink px-5 py-3 text-xs text-white sm:px-7 sm:text-sm">{t("Оформить заявку", "Request a certificate")}</a>
        </div>
      </div>
      <div className="mx-auto grid w-[92%] max-w-6xl gap-10 md:grid-cols-2">
        <div className="grid grid-cols-2 items-center gap-3 bg-white">
          {[["6136", t("Сертификат ÁLIS BEAUTY", "ÁLIS BEAUTY gift certificate")], ["6135", t("Подарочная упаковка", "Gift packaging")]].map(([photo, alt]) => (
            <div key={photo} className="relative aspect-square">
              <Image src={`/assets/alis/approved-${photo}.webp`} alt={alt} fill sizes="(max-width: 767px) 46vw, 270px" className="object-contain" />
            </div>
          ))}
        </div>
        <div id="certificate-form" className="scroll-mt-24">
          <h2>{t("Подарочный сертификат", "Gift certificate")}</h2>
          <p className="mt-3">{t("Укажите номинал и пожелания. Менеджер подтвердит условия оформления.", "Choose an amount and add your preferences. Our manager will confirm the details.")}</p>
          {status === "sent" ? <p role="status" className="mt-4">{t("Заявка отправлена.", "Request sent.")}</p> : (
            <form className="mt-5 grid gap-3" onSubmit={async (event) => {
              event.preventDefault();
              if (!phoneComplete(phone) || status === "sending") return;
              const data = new FormData(event.currentTarget);
              setStatus("sending");
              const sent = await sendLead({ kind: "shop", phone, name: String(data.get("buyer")), details: {
                Форма: "Подарочный сертификат", Номинал: amount, Формат: format === "electronic" ? "Электронный" : "Бумажный",
                Получатель: data.get("recipient"), Email: data.get("email"), Пожелание: data.get("wish"),
              } });
              setStatus(sent ? "sent" : "error");
            }}>
              <label>{t("Номинал, ₽", "Amount, ₽")}<input type="number" min="1" step="1" required value={amount} onChange={(e) => setAmount(e.target.value)} className={field} /></label>
              <fieldset>
                <legend>{t("Формат", "Format")}</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(["electronic", "paper"] as const).map((value) => (
                    <button key={value} type="button" aria-pressed={format === value} onClick={() => setFormat(value)} className={`rounded-xl border px-3 py-3 text-sm ${format === value ? "border-ink bg-ink text-white" : "border-ink/15"}`}>
                      {value === "electronic" ? t("Электронный", "Electronic") : t("Бумажный", "Paper")}
                    </button>
                  ))}
                </div>
              </fieldset>
              {format === "electronic" && <label>{t("Email для получения", "Recipient email")}<input type="email" name="email" required autoComplete="email" className={field} /></label>}
              <label>{t("Ваше имя", "Your name")}<input name="buyer" autoComplete="name" required maxLength={100} className={field} /></label>
              <label>{t("Имя получателя", "Recipient's name")}<input name="recipient" required maxLength={100} className={field} /></label>
              <label>{t("Пожелание", "Message")}<textarea name="wish" rows={2} maxLength={250} className={field} /></label>
              <PhoneField lang={lang} value={phone} onChange={setPhone} />
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" required className="mt-1" /><span>{t("Согласие на обработку", "Consent to processing")} <a className="underline" href="/policy">{t("персональных данных", "personal data")}</a></span></label>
              <button disabled={!phoneComplete(phone) || status === "sending"} className="rounded-full bg-ink px-5 py-3 text-white disabled:opacity-40">{status === "sending" ? t("Отправляем…", "Sending…") : t("Оставить заявку", "Send request")}</button>
              {status === "error" && <p role="alert">{t("Не удалось отправить заявку. Попробуйте ещё раз.", "Could not send your request. Please try again.")}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
