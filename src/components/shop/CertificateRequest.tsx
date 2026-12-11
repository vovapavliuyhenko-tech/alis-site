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
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3";

  return (
    <section id="certificates" className="section-y scroll-mt-24">
      <div className="mx-auto grid w-[92%] max-w-6xl gap-10 md:grid-cols-2">
        <div className="grid grid-cols-2 items-center gap-3 bg-white">
          {[["6136", t("Сертификат ÁLIS BEAUTY", "ÁLIS BEAUTY gift certificate")], ["6135", t("Подарочная упаковка", "Gift packaging")]].map(([photo, alt]) => (
            <div key={photo} className="relative aspect-square">
              <Image src={`/assets/alis/approved-${photo}.webp`} alt={alt} fill sizes="(max-width: 767px) 46vw, 270px" className="object-contain" />
            </div>
          ))}
        </div>
        <div>
          <h2>{t("Подарочный сертификат", "Gift certificate")}</h2>
          <p className="mt-3">{t("Оставьте заявку, чтобы уточнить номинал и условия оформления.", "Send a request to confirm the amount and ordering details.")}</p>
          {status === "sent" ? <p role="status" className="mt-4">{t("Заявка отправлена.", "Request sent.")}</p> : (
            <form className="mt-5 grid gap-3" onSubmit={async (event) => {
              event.preventDefault();
              if (!phoneComplete(phone) || status === "sending") return;
              const data = new FormData(event.currentTarget);
              setStatus("sending");
              const sent = await sendLead({ kind: "shop", phone, name: String(data.get("buyer")), details: {
                Форма: "Подарочный сертификат", Получатель: data.get("recipient"), Пожелание: data.get("wish"),
              } });
              setStatus(sent ? "sent" : "error");
            }}>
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
