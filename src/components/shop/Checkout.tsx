"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useShop } from "@/lib/shop";
import { fmtPrice, type Product } from "@/lib/products";
import { sendOrder } from "@/lib/sendLead";
import type { CertificateOrder } from "@/lib/certificate";
import PhoneField, { phoneComplete } from "@/components/ui/PhoneField";

type Delivery = "pickup" | "courier" | "russia" | "ask";
type Contact = "call" | "telegram" | "whatsapp" | "max";
type Pay = "receipt" | "link" | "split";

const card = (on: boolean) =>
  `flex min-h-[140px] flex-col items-center rounded-[12px] border bg-white px-3 py-4 text-center transition-colors sm:min-h-[154px] ${on ? "border-[#17191a] ring-1 ring-inset ring-[#17191a]" : "border-[#17191a]/15 hover:border-[#17191a]/45"}`;
const pill = (on: boolean) =>
  `rounded-full border px-4 py-2 min-h-11 text-[14px] font-medium transition-colors duration-300 ${on ? "border-[#17191a] bg-[#17191a]/[0.05] text-[#17191a]" : "border-[#17191a]/10 text-[#17191a]/60 hover:border-[#17191a]/40"}`;
const contactTone: Record<Contact, string> = {
  call: "border-[#17191a]/15 bg-[#17191a]/[0.04] text-[#17191a] hover:bg-[#17191a]/[0.08] aria-pressed:border-[#17191a] aria-pressed:bg-[#17191a]/10",
  telegram: "border-[#229ed9]/25 bg-[#229ed9]/10 text-[#075576] hover:bg-[#229ed9]/15 aria-pressed:border-[#0878ad] aria-pressed:bg-[#229ed9]/25",
  whatsapp: "border-[#25d366]/30 bg-[#25d366]/10 text-[#11572e] hover:bg-[#25d366]/15 aria-pressed:border-[#168644] aria-pressed:bg-[#25d366]/25",
  max: "border-[#6e1aff]/25 bg-[#6e1aff]/10 text-[#4a208c] hover:bg-[#6e1aff]/15 aria-pressed:border-[#6e1aff] aria-pressed:bg-[#6e1aff]/20",
};
const field = "h-[46px] w-full rounded-[12px] border border-[#17191a]/10 bg-white px-4 py-3 text-[15px] text-[#17191a] outline-none transition-colors placeholder:text-[#17191a]/35 focus:border-[#17191a]/40";
const label = "mb-1.5 block text-[13px] font-medium tracking-[0.02em] text-[#17191a]/50";
const legend = "mb-3 text-[15px] font-semibold text-[#17191a]";
const pageWidth = "mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,40px)]";
const deliveryIcons: Record<Delivery, string> = {
  pickup: "🛍️",
  courier: "🚗",
  russia: "📦",
  ask: "📍",
};

export default function Checkout({ certificate }: { certificate: CertificateOrder | null }) {
  const { lang } = useLang();
  const en = lang === "en";
  const T = (ru: string, e: string) => (en ? e : ru);
  const s = useShop();
  const formRef = useRef<HTMLFormElement>(null);
  const sending = useRef(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [gift, setGift] = useState(false);
  const [rName, setRName] = useState("");
  const [rPhone, setRPhone] = useState("");
  const [delivery, setDelivery] = useState<Delivery>(certificate?.format === "delivery" ? "courier" : "pickup");
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [flat, setFlat] = useState("");
  const [courierNote, setCourierNote] = useState("");
  const [email, setEmail] = useState("");
  const [withCard, setWithCard] = useState(false);
  const [cardText, setCardText] = useState("");
  const [contact, setContact] = useState<Contact>("call");
  const [contactValue, setContactValue] = useState("");
  const [comment, setComment] = useState("");
  const [pay, setPay] = useState<Pay>("link");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [deliveryState, setDeliveryState] = useState<"idle" | "sending" | "error">("idle");

  const electronic = certificate?.format === "electronic";
  const backHref = certificate ? "/certificate" : "/shop";
  const certificateFormat = electronic
    ? T("Электронный на email", "Electronic by email")
    : certificate?.format === "pickup"
      ? T("Бумажный, самовывоз", "Printed, salon pickup")
      : T("Бумажный, доставка", "Printed, delivery");
  const certificateProduct: Product | null = certificate && {
    id: "certificate",
    name: { ru: "Подарочный сертификат ÁLIS BEAUTY", en: "ÁLIS BEAUTY gift certificate" },
    desc: { ru: certificateFormat, en: certificateFormat },
    tag: { ru: "Сертификат", en: "Certificate" },
    price: certificate.amount,
    img: "/assets/alis/approved-6136.webp",
  };
  const items = certificateProduct
    ? [{ id: certificateProduct.id, qty: 1, p: certificateProduct }]
    : s.cart.flatMap((item) => {
      const p = s.productById(item.id);
      return p ? [{ ...item, p }] : [];
    });
  const subtotal = items.reduce((total, { p, qty }) => total + p.price * qty, 0);

  const methods: { id: Delivery; title: string; note: string; price: string }[] = [
    { id: "pickup", title: T("Самовывоз", "Pick-up"), note: T("Салон, ул. Пархоменко, 53", "Salon, 53 Parkhomenko St."), price: T("Бесплатно", "Free") },
    { id: "courier", title: T("Курьер", "Courier"), note: T("По Новороссийску, до двери", "Novorossiysk, to your door"), price: T("По согласованию", "To be confirmed") },
    { id: "russia", title: T("По России", "Across Russia"), note: T("Службой доставки", "By a delivery service"), price: T("По тарифу", "By tariff") },
    { id: "ask", title: T("Узнать у получателя", "Ask the recipient"), note: T("Уточним адрес и время", "We'll confirm the address and time"), price: T("По согласованию", "To be confirmed") },
  ];
  const deliveryMethods = methods.filter(({ id }) => {
    if (certificate?.format === "pickup") return id === "pickup";
    if (certificate?.format === "delivery" && id === "pickup") return false;
    return id !== "ask" || gift;
  });
  const deliveryMethod = methods.find(({ id }) => id === delivery)!;
  const CONTACTS: { id: Contact; title: string; hint: string; ph?: string }[] = [
    { id: "call", title: T("Звонок", "Call"), hint: T("Позвоним на номер, указанный выше.", "We'll call the number above.") },
    { id: "telegram", title: "Telegram", hint: T("Укажите @username или телефон в Telegram.", "Enter your @username or phone in Telegram."), ph: "@username" },
    { id: "whatsapp", title: "WhatsApp", hint: T("Номер в международном формате.", "Enter an international phone number."), ph: "+7 (000) 000-00-00" },
    { id: "max", title: "MAX", hint: T("Укажите телефон или username в MAX.", "Enter your phone or username in MAX."), ph: T("Телефон или username", "Phone or username") },
  ];
  const deliveryPrice = electronic ? T("Бесплатно", "Free") : deliveryMethod.price;
  const needAddr = !electronic && (delivery === "courier" || delivery === "russia");
  const needRecipientPhone = !electronic && delivery === "ask";
  const paymentOptions: { id: Pay; title: string; note: string; crm: string }[] = [
    { id: "link", title: T("Онлайн картой", "Online by card"), note: T("Ссылка после подтверждения", "Link after confirmation"), crm: "Онлайн по ссылке" },
    { id: "split", title: T("Яндекс Сплит", "Yandex Split"), note: T("Возможность оплаты частями уточнит менеджер", "Our manager will confirm whether instalments are available"), crm: "Запрос на оплату через Яндекс Сплит" },
  ];
  if (!electronic && delivery === "pickup") {
    paymentOptions.unshift({ id: "receipt", title: T("В салоне", "At the salon"), note: T("Картой или наличными при получении", "Card or cash on collection"), crm: "При получении в салоне" });
  }
  const payment = paymentOptions.find(({ id }) => id === pay) ?? paymentOptions[0];
  const contactMethod = CONTACTS.find(({ id }) => id === contact)!;
  const errs = {
    name: !name.trim(),
    phone: !phoneComplete(phone),
    consent: !consent,
    rName: gift && !rName.trim(),
    rPhone: gift && !electronic && (needRecipientPhone || !!rPhone) && !phoneComplete(rPhone),
    email: electronic && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
    city: !electronic && delivery === "russia" && !city.trim(),
    street: needAddr && !street.trim(),
    contact: contact === "whatsapp"
      ? !/^\+\d{8,15}$/.test(contactValue.replace(/[\s()-]/g, ""))
      : contact !== "call" && contactValue.trim().length < 3,
  };
  const ok = !Object.values(errs).some(Boolean);
  const bad = (k: keyof typeof errs) => tried && errs[k];
  const ring = (k: keyof typeof errs) => (bad(k) ? "!border-[#b42318]/60" : "");

  const pendingPrice = items.some(({ p }) => p.pricePending);
  const totalLabel = pendingPrice
    ? T("Уточняется", "To be confirmed")
    : fmtPrice(subtotal, en);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current || !items.length) return;
    setTried(true);
    if (!ok) {
      requestAnimationFrame(() => {
        const invalid = formRef.current?.querySelector("[data-err='1']");
        invalid?.scrollIntoView({ block: "center" });
        invalid?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
      });
      return;
    }
    const dateField = event.currentTarget.elements.namedItem("deliveryDate");
    if (dateField instanceof HTMLInputElement && !dateField.reportValidity()) return;
    sending.current = true;
    setDeliveryState("sending");
    const formData = new FormData(event.currentTarget);
    const id = await sendOrder({
      name: name.trim(),
      phone,
      details: {
        Форма: certificate ? "Подарочный сертификат" : "Оформление заказа (магазин)",
        Состав: items.map(({ p, qty, id }) => `${p.name.ru} × ${qty} — ${p.pricePending ? "уточнить" : `${p.price * qty} ₽`}${id.startsWith("box:") ? `; ${p.desc.ru}` : ""}`).join("; "),
        "Сумма товаров": pendingPrice ? "Уточнить у менеджера" : `${subtotal} ₽`,
        ...(certificate && { Номинал: `${certificate.amount} ₽`, Формат: certificateFormat }),
        Получатель: gift ? rName.trim() : name.trim(),
        ...(gift && !electronic && rPhone && { "Телефон получателя": rPhone }),
        ...(electronic && { Email: email.trim() }),
        Получение: electronic ? "По email" : deliveryMethod.title,
        ...(needAddr && { Адрес: [delivery === "russia" ? city.trim() : "Новороссийск", street.trim(), delivery === "courier" && flat.trim()].filter(Boolean).join(", ") }),
        ...(!electronic && delivery === "courier" && {
          "Комментарий курьеру": courierNote.trim(),
          "Желаемая дата": String(formData.get("deliveryDate") ?? ""),
          "Желаемое время": String(formData.get("deliveryTime") ?? ""),
        }),
        ...(certificate ? { Поздравление: cardText.trim() } : { Открытка: withCard ? cardText.trim() || "Да" : "Нет" }),
        "Способ связи": contactMethod.title,
        "Контакт для связи": contact === "call" ? phone : contactValue.trim(),
        Оплата: payment.crm,
        Комментарий: comment.trim(),
      },
    });
    if (!id) {
      sending.current = false;
      setDeliveryState("error");
      return;
    }
    if (!certificate) s.clear();
    setDone(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Ошибка под полем — как у Paloma
  const err = (k: keyof typeof errs, text: string) => (bad(k) ? <p className="mt-1.5 text-[12px] text-[#b42318]">{text}</p> : null);

  // Шапка как у Paloma: высота 60, «←︎ Назад» слева, логотип и «Ваш заказ» по центру, крестик справа
  const top = (
    <header className="sticky top-0 z-30 border-b border-[#17191a]/[0.08] bg-white/[0.92] backdrop-blur-md">
      <div className={`grid h-[60px] grid-cols-[1fr_auto_1fr] items-center ${pageWidth}`}>
        <Link href={backHref} className="flex items-center gap-2 justify-self-start text-[14px] text-[#17191a]/60 transition-colors hover:text-[#17191a]">
          <span aria-hidden className="text-[16px]">←︎</span> <span className="hidden sm:inline">{T("Назад", "Back")}</span>
        </Link>
        <div className="text-center leading-tight">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#17191a]/35">ÁLIS BEAUTY</p>
          <h1 className="!text-[15px] font-semibold text-[#17191a]">{T("Оформление заказа", "Checkout")}</h1>
        </div>
        <Link href="/shop" aria-label={T("Закрыть", "Close")} className="flex h-9 w-9 items-center justify-center justify-self-end text-[18px] text-[#17191a]/60 transition-colors hover:text-[#17191a]">✕︎</Link>
      </div>
    </header>
  );

  const primaryBtn = "flex min-h-11 w-full items-center justify-center rounded-[12px] bg-[#17191a] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#363332] disabled:opacity-50";

  if (done)
    return (
      <>
        {top}
        <div className="mx-auto flex min-h-[70vh] w-full max-w-[520px] flex-col items-center justify-center px-6 py-16 text-center">
          <span aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full bg-[#17191a] text-[24px] text-white">✓︎</span>
          <h2 className="mt-6 !text-[28px] font-normal text-[#17191a]">{T("Заказ принят!", "Order received!")}</h2>
          <p className="mt-2 text-[13px] text-[#17191a]/50">№ {done}</p>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#17191a]/65">
            {T("Мы свяжемся с вами в ближайшее время, подтвердим наличие, состав и итоговую стоимость. Оплата — только после согласования.", "We'll contact you shortly to confirm availability, the order and the final price. Payment only after confirmation.")}
          </p>
          <Link href="/shop" className={`mt-8 !w-auto ${primaryBtn}`}>{T("Продолжить покупки →︎", "Continue shopping →︎")}</Link>
        </div>
      </>
    );

  if (!certificate && !s.ready) {
    return <>{top}<div className="p-10 text-center text-sm" role="status">{T("Загружаем корзину…", "Loading your cart…")}</div></>;
  }

  if (!items.length)
    return (
      <>
        {top}
        <div className="mx-auto flex min-h-[70vh] w-full max-w-[520px] flex-col items-center justify-center px-6 py-16 text-center">
          <h2 className="!text-[28px] font-normal text-[#17191a]">{T("Корзина пуста", "Your cart is empty")}</h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#17191a]/60">{T("Добавьте средства, мерч или подарочный бокс — мы соберём всё с заботой.", "Add products, merch or a gift box — we'll put it all together with care.")}</p>
          <Link href="/shop/catalog" className={`mt-8 !w-auto ${primaryBtn}`}>{T("Перейти в каталог", "Go to the catalogue")}</Link>
        </div>
      </>
    );

  return (
    <>
      {top}
      <main className={`pb-28 pt-[clamp(24px,4vw,48px)] ${pageWidth}`}>
        <form ref={formRef} onSubmit={submit} noValidate className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-8 xl:gap-12">
          {/* ===== Слева: форма ===== */}
          <div className="min-w-0 divide-y divide-[#17191a]/10 rounded-[28px] sm:rounded-[36px] border border-[#17191a]/10 bg-white px-4 [&>section]:py-4 sm:px-6 sm:[&>section]:py-6">
            {/* Контакты */}
            <section><fieldset>
              <legend className={legend}>{T("Ваши контакты", "Your contacts")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <div data-err={bad("name") ? 1 : 0}>
                  <label htmlFor="co-name" className={label}>{T("Ваше имя", "Your name")} <span className="text-[#17191a]">*</span></label>
                  <input id="co-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required maxLength={120} aria-invalid={bad("name")} className={`${field} ${ring("name")}`} />
                  {err("name", T("Введите ваше имя", "Enter your name"))}
                </div>
                <div data-err={bad("phone") ? 1 : 0}>
                  <label htmlFor="co-phone" className={label}>{T("Телефон", "Phone")} <span className="text-[#17191a]">*</span></label>
                  <PhoneField id="co-phone" required lang={lang} value={phone} onChange={setPhone} error={bad("phone")} className="!h-[46px] !rounded-[12px] border border-[#17191a]/10 focus-within:border-[#17191a]/40" />
                  {err("phone", T("Введите номер телефона", "Enter your phone number"))}
                </div>
                <div className="sm:col-span-2" data-err={bad("consent") ? 1 : 0}>
                  <Check checked={consent} onChange={setConsent} bad={bad("consent")}>
                    {T("Даю согласие на обработку ", "I agree to the processing of my ")}
                    <a href="/policy" className="underline underline-offset-2">{T("персональных данных", "personal data")}</a>
                    {T(" и принимаю ", " and accept the ")}
                    <a href="/offer" className="underline underline-offset-2">{T("оферту", "offer")}</a>.
                  </Check>
                  {err("consent", T("Нужно согласие на обработку персональных данных.", "Consent to personal data processing is required."))}
                </div>
              </div>
            </fieldset></section>

            {/* Получатель */}
            <section><fieldset>
              <legend className={legend}>{T("Получатель", "Recipient")}</legend>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => {
                  setGift(false);
                  if (delivery === "ask") setDelivery("courier");
                }} aria-pressed={!gift} className={pill(!gift)}>{T("Я получатель", "It's for me")}</button>
                <button type="button" onClick={() => setGift(true)} aria-pressed={gift} className={pill(gift)}>{T("Другой получатель", "Someone else")}</button>
              </div>
              {gift && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className={electronic ? "sm:col-span-2" : ""} data-err={bad("rName") ? 1 : 0}>
                    <label htmlFor="co-recipient" className={label}>{T("Имя получателя", "Recipient's name")} <span className="text-[#17191a]">*</span></label>
                    <input id="co-recipient" value={rName} onChange={(e) => setRName(e.target.value)} maxLength={120} required aria-invalid={bad("rName")} className={`${field} ${ring("rName")}`} />
                    {err("rName", T("Введите имя получателя", "Enter the recipient's name"))}
                  </div>
                  {!electronic && <div data-err={bad("rPhone") ? 1 : 0}>
                    <label htmlFor="co-recipient-phone" className={label}>{T("Телефон получателя", "Recipient's phone")}{needRecipientPhone ? " *" : ""}</label>
                    <PhoneField id="co-recipient-phone" required={needRecipientPhone} lang={lang} value={rPhone} onChange={setRPhone} error={bad("rPhone")} className="!h-[46px] !rounded-[12px] border border-[#17191a]/10 focus-within:border-[#17191a]/40" />
                    {err("rPhone", T("Проверьте номер получателя", "Check the recipient's phone number"))}
                  </div>}
                </div>
              )}
              {electronic && <div className="mt-3" data-err={bad("email") ? 1 : 0}>
                <label htmlFor="co-email" className={label}>{T("Email для отправки сертификата", "Email for the certificate")} *</label>
                <input id="co-email" type="email" autoComplete={gift ? "off" : "email"} value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} required aria-invalid={bad("email")} className={`${field} ${ring("email")}`} />
                {err("email", T("Введите действующий email", "Enter a valid email address"))}
              </div>}
            </fieldset></section>

            {/* Получение */}
            {!electronic && <section><fieldset>
              <legend className={legend}>{T("Получение", "Delivery")}</legend>
              <div className={`grid gap-2 ${deliveryMethods.length >= 3 ? "sm:grid-cols-3" : deliveryMethods.length === 2 ? "sm:grid-cols-2" : ""}`}>
                {deliveryMethods.map((d) => (
                  <button key={d.id} type="button" onClick={() => setDelivery(d.id)} aria-pressed={delivery === d.id} className={card(delivery === d.id)}>
                    <span aria-hidden className="mb-2 text-[21px] leading-none">{deliveryIcons[d.id]}</span>
                    <span className="text-[13px] font-semibold leading-snug text-[#17191a]">{d.title}</span>
                    <span className="mt-1.5 text-[11px] leading-[1.45] text-[#17191a]/60">{d.note}</span>
                    <span className="mt-auto pt-2.5 text-[13px] font-semibold text-[#17191a]">{d.price}</span>
                  </button>
                ))}
              </div>
              {needAddr && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div data-err={bad("city") ? 1 : 0}>
                    <label htmlFor="co-city" className={label}>{T("Город", "City")}{delivery === "russia" && <span className="text-[#17191a]"> *</span>}</label>
                    <input id="co-city" value={delivery === "courier" ? T("Новороссийск", "Novorossiysk") : city} readOnly={delivery === "courier"} required={delivery === "russia"} aria-invalid={bad("city")} maxLength={100} onChange={(e) => setCity(e.target.value)} className={`${field} ${ring("city")} ${delivery === "courier" ? "text-[#17191a]/60" : ""}`} />
                    {err("city", T("Укажите город", "Enter the city"))}
                  </div>
                  <div data-err={bad("street") ? 1 : 0}>
                    <label htmlFor="co-street" className={label}>{delivery === "russia" ? T("Адрес или пункт выдачи", "Address or pick-up point") : T("Улица и дом", "Street and building")} <span className="text-[#17191a]">*</span></label>
                    <input id="co-street" value={street} onChange={(e) => setStreet(e.target.value)} required aria-invalid={bad("street")} maxLength={250} className={`${field} ${ring("street")}`} />
                    {err("street", T("Укажите адрес", "Enter the address"))}
                  </div>
                  {delivery === "courier" && (
                    <>
                      <div>
                        <label htmlFor="co-flat" className={label}>{T("Квартира / подъезд / этаж", "Flat / entrance / floor")}</label>
                        <input id="co-flat" value={flat} onChange={(e) => setFlat(e.target.value)} maxLength={120} className={field} />
                      </div>
                      <div>
                        <label htmlFor="co-courier-note" className={label}>{T("Комментарий курьеру", "Note for the courier")}</label>
                        <input id="co-courier-note" value={courierNote} onChange={(e) => setCourierNote(e.target.value)} maxLength={250} className={field} />
                      </div>
                      <label className={label}>{T("Желаемая дата", "Preferred date")}
                        <input name="deliveryDate" type="date" min={new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow" }).format()} className={`${field} mt-1.5`} />
                      </label>
                      <label className={label}>{T("Желаемое время", "Preferred time")}
                        <input name="deliveryTime" type="time" className={`${field} mt-1.5`} />
                      </label>
                    </>
                  )}
                </div>
              )}
              <p className="mt-3 text-[12px] leading-[1.5] text-[#17191a]/65">
                {T("Менеджер заранее согласует день и время получения.", "Our manager will agree the day and time in advance.")}
              </p>
            </fieldset></section>}

            {/* Открытка */}
            <section><fieldset>
              <legend className={legend}>{certificate ? T("Поздравление", "Greeting") : T("Открытка", "Greeting card")}</legend>
              {!certificate && <Check checked={withCard} onChange={setWithCard}>{T("Добавить открытку бесплатно", "Add a free card")}</Check>}
              {(withCard || certificate) && (
                <div className={certificate ? "" : "mt-3"}>
                  <label htmlFor="co-greeting" className={label}>{T("Пожелание получателю", "Message for the recipient")}</label>
                  <textarea id="co-greeting" value={cardText} onChange={(e) => setCardText(e.target.value)} rows={2} maxLength={150} className={`${field} h-auto py-2.5`} />
                  <p className="mt-1.5 text-[12px] text-[#17191a]/45">{T("До 150 символов", "Up to 150 characters")} · {cardText.length}/150</p>
                </div>
              )}
            </fieldset></section>

            {/* Способ связи */}
            <section><fieldset>
              <legend className={legend}>{T("Удобный способ связи", "Preferred way to contact you")}</legend>
              <p className="-mt-1.5 mb-3 text-[13px] leading-[1.5] text-[#17191a]/50">{T("Менеджер свяжется с вами, чтобы подтвердить наличие, состав и стоимость.", "Our manager will contact you to confirm availability, the order and the price.")}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CONTACTS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      if (contact === c.id) return;
                      setContact(c.id);
                      setContactValue("");
                    }}
                    aria-pressed={contact === c.id}
                    className={`rounded-[12px] border px-2.5 py-3 text-center text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${contactTone[c.id]}`}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
              <div className="mt-3" data-err={bad("contact") ? 1 : 0}>
                {contactMethod.ph && <label className={label}>{T("Ваш контакт", "Your contact")} · {contactMethod.title} *
                  <input value={contactValue} onChange={(e) => setContactValue(e.target.value)} type={contact === "whatsapp" ? "tel" : "text"} placeholder={contactMethod.ph} required aria-invalid={bad("contact")} maxLength={100} className={`${field} ${ring("contact")} mt-1.5`} />
                </label>}
                <p className={`mt-1.5 text-[12px] ${bad("contact") ? "text-[#b42318]" : "text-[#17191a]/55"}`}>{contactMethod.hint}</p>
              </div>
            </fieldset></section>

            {/* Комментарий */}
            <section><fieldset>
              <legend className={legend}>{T("Комментарий к заказу", "Order comment")}</legend>
              <textarea aria-label={T("Комментарий к заказу", "Order comment")} value={comment} onChange={(e) => setComment(e.target.value)} rows={2} maxLength={500} placeholder={T("Пожелания к заказу", "Order notes")} className={`${field} h-auto py-2.5`} />
            </fieldset></section>

          </div>

          {/* ===== Справа: состав, итог, оплата и кнопка ===== */}
          <aside id="co-summary" className="scroll-mt-20 lg:sticky lg:top-[80px]">
            <div className="rounded-[16px] border border-[#17191a]/10 bg-white p-4 sm:p-5">
              <h2 className="!text-[17px] font-semibold text-[#17191a]">{T("Состав заказа", "Order summary")}</h2>
              <div className="mt-3 max-h-[34vh] space-y-3 overflow-y-auto">
                {items.map(({ id, qty, p }) => (
                  <div key={id} className="flex gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt="" width={56} height={56} className={`h-14 w-14 shrink-0 rounded-[8px] bg-white ${certificate ? "object-contain" : "object-cover"}`} />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[13px] font-medium leading-[1.3] text-[#17191a]">{p.name[lang]}</span>
                      {(certificate || id.startsWith("box:")) && <span className="mt-1 text-[11px] leading-relaxed text-[#17191a]/65">{p.desc[lang]}</span>}
                      {!certificate && <div className="mt-auto flex items-center gap-1 pt-1.5">
                        <button type="button" disabled={deliveryState === "sending"} onClick={() => s.setQty(id, qty - 1)} aria-label={`${T("Уменьшить количество", "Decrease quantity")}: ${p.name[lang]}`} className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#17191a]/15 text-sm">−</button>
                        <span className="w-5 text-center text-[14px] font-semibold tabular-nums">{qty}</span>
                        <button type="button" disabled={deliveryState === "sending"} onClick={() => s.setQty(id, qty + 1)} aria-label={`${T("Увеличить количество", "Increase quantity")}: ${p.name[lang]}`} className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#17191a]/15 text-sm">+</button>
                      </div>}
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <span className="whitespace-nowrap text-[14px] font-semibold text-[#17191a]">{p.pricePending ? T("По запросу", "On request") : fmtPrice(p.price * qty, en)}</span>
                      {!certificate && <button type="button" disabled={deliveryState === "sending"} onClick={() => s.remove(id)} aria-label={`${T("Удалить", "Remove")}: ${p.name[lang]}`} className="py-1 text-[11px] text-[#17191a]/60 underline underline-offset-2 hover:text-[#17191a]">{T("Удалить", "Remove")}</button>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-[#17191a]/10 pt-4 text-[14px]">
                <div className="flex justify-between"><span className="text-[#17191a]/65">{certificate ? T("Номинал", "Certificate value") : T("Товары", "Items")}</span><span className="font-semibold">{totalLabel}</span></div>
                {!electronic && <div className="flex justify-between gap-4"><span className="text-[#17191a]/65">{T("Получение", "Delivery")}</span><span className="text-right font-semibold">{deliveryPrice}</span></div>}
                {!certificate && withCard && <div className="flex justify-between"><span className="text-[#17191a]/65">{T("Открытка", "Card")}</span><span className="font-semibold">{T("Бесплатно", "Free")}</span></div>}
                <div className="mt-1 flex items-baseline justify-between border-t border-[#17191a]/10 pt-3">
                  <span className="text-[15px] font-bold">{!electronic && delivery !== "pickup" ? T("Итого без доставки", "Total before delivery") : T("Итого", "Total")}</span>
                  <span className="text-[16px] font-bold" aria-live="polite">{totalLabel}</span>
                </div>
              </div>
              <fieldset className="mt-4 space-y-2">
                <legend className="mb-2 text-[14px] font-semibold text-[#17191a]">{T("Способ оплаты", "Payment method")}</legend>
                {paymentOptions.map(({ id, title, note }) => (
                  <label key={id} className={`flex cursor-pointer items-start gap-2.5 rounded-[10px] border bg-white px-3 py-2 transition-colors ${payment.id === id ? "border-[#17191a]" : "border-[#17191a]/15 hover:border-[#17191a]/45"}`}>
                    <input type="radio" name="payment" value={id} checked={payment.id === id} onChange={() => setPay(id)} className="mt-1 accent-[#17191a]" />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold">{title}</span>
                      <span className="block text-[11px] leading-snug text-[#17191a]/65">{note}</span>
                    </span>
                  </label>
                ))}
              </fieldset>

              {tried && !ok && <p className="mt-4 text-[13px] text-[#b42318]">{T("Заполните обязательные поля и дайте согласие — они подсвечены в форме.", "Fill in the required fields and give your consent — they are highlighted in the form.")}</p>}
              {deliveryState === "error" && <p role="alert" className="mt-4 text-sm text-red-800">{T("Не удалось отправить заказ. Попробуйте ещё раз.", "Could not send your order. Please try again.")}</p>}
              <button type="submit" disabled={deliveryState === "sending"} className={`mt-4 ${primaryBtn}`}>{deliveryState === "sending" ? T("Отправляем…", "Sending…") : T("Оформить заказ", "Place order")}</button>
              <p className="mt-2 text-center text-[11px] leading-relaxed text-[#17191a]/65">{T("Менеджер подтвердит заказ и итоговую стоимость перед оплатой.", "Our manager will confirm your order and the final total before payment.")}</p>
            </div>
          </aside>
        </form>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#17191a]/10 bg-white px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <div className="text-[13px] font-semibold">
          <span className="block text-[11px] font-normal text-[#17191a]/65">{T("Товары", "Items")}</span>
          {totalLabel}
        </div>
        <a href="#co-summary" className={`${primaryBtn} !w-auto text-center`}>{T("К итогу заказа", "Order summary")} <span aria-hidden className="ml-1.5">↓</span></a>
      </div>
    </>
  );
}

function Check({ checked, onChange, bad, children }: { checked: boolean; onChange: (v: boolean) => void; bad?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={bad} className={`mt-px h-5 w-5 shrink-0 cursor-pointer accent-[#17191a] ${bad ? "outline outline-[#b42318]/60" : ""}`} />
      <span className={`text-[13px] leading-[1.5] ${bad ? "text-[#b42318]" : "text-[#17191a]/70"}`}>{children}</span>
    </label>
  );
}
