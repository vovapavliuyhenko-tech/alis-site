"use client";
// СТРАНИЦА «ВАКАНСИИ» — блоки по брифу заказчицы:
//  TeamPeople       — «Команда ÁLIS BEAUTY — люди, которым доверяют свою красоту»: 3 карточки
//                     (основатель, директор, менеджер);
//  JoinInternational — #international: работа на событиях в разных городах и странах;
//  JoinSalon        — #salon: команда салона в Новороссийске, «Кого ищем» (список ниже — Vacancies);
//  JoinSteps        — «Как присоединиться?» 4 шага и кнопка к анкете #join.
import { useState } from "react";
import { useLang } from "@/lib/i18n";

type Loc = { ru: string; en: string };

const MANAGER_WA = "https://wa.me/79888887728"; // «Получить подробные условия» — менеджер консьерж-сервиса

const PEOPLE: { role: Loc; name: Loc; photo: string; position?: string; bio: Loc }[] = [
  {
    role: { ru: "Управляющий менеджер салона красоты и HR", en: "Beauty Salon and HR Manager" },
    name: { ru: "Ани Макунц", en: "Ani Makunts" },
    photo: "/assets/alis/team-zera.webp",
    position: "50% 22%",
    bio: {
      ru: "Мой путь в индустрии красоты начался с профессии стилиста по волосам. Именно тогда я поняла, что красота — это не только результат, но и эмоции, атмосфера и впечатления, которые остаются после.\n\nСегодня я создаю эту атмосферу уже с другой стороны: объединяю людей, таланты и профессионализм, уделяя внимание каждой детали. Для меня важно чувствовать желания гостей, находить решения и создавать пространство, в которое хочется возвращаться.\n\nВедь за безупречным сервисом всегда стоит большая любовь к своему делу.",
      en: "My path in the beauty industry began as a hair stylist. That was when I realised beauty is not only the result, but also the emotions, atmosphere and impressions that stay with you.\n\nToday I create that atmosphere from another side: bringing people, talent and professionalism together, with care for every detail. It matters to me to understand our guests, find solutions and create a space they want to return to.\n\nBehind impeccable service there is always a deep love for the work.",
    },
  },
  {
    role: { ru: "Основатель ÁLIS BEAUTY", en: "Founder of ÁLIS BEAUTY" },
    name: { ru: "Дайана Тарзян", en: "Daiana Tarzyan" },
    photo: "/assets/alis/team-daiana.webp",
    bio: {
      ru: "Создавая салон красоты и наш уникальный concierge-сервис, я хотела объединить людей, горящих своим делом и творчеством, с чистой душой и открытым сердцем, которые смогут увидеть и соединить вашу внутреннюю красоту с внешней.\n\nМне также хотелось обеспечить качественный сервис и позаботиться о каждой детали так, чтобы у наших гостей были исключительно приятные ощущения и спокойная атмосфера, в которой можно настроиться на любовь.\n\nЗа три года работы мы учли все нюансы и научились предугадывать желания, что является нашим большим преимуществом.",
      en: "When creating our beauty salon and unique concierge service, I wanted to bring together people who love their craft and creativity, with pure souls and open hearts, who can see and connect your inner and outer beauty.\n\nI also wanted to provide high quality service and care for every detail, so our guests experience only pleasant feelings and a calm atmosphere where they can open themselves to love.\n\nOver three years, we have learned to anticipate wishes and taken every nuance into account. This is one of our greatest strengths.",
    },
  },
  {
    role: { ru: "Директор салона красоты и консьерж-сервиса", en: "Director of the Beauty Salon and Concierge Service" },
    name: { ru: "Зера", en: "Zera" },
    photo: "/assets/alis/team-ani.webp",
    bio: {
      ru: "За каждой красивой историей есть тот, кто соединяет её детали воедино: людей, таланты, возможности и сотни, казалось бы, незаметных нюансов. Всё начинается с первого диалога, постепенно обретает форму, наполняется нужными людьми и складывается в единую картинку.\n\nОт подбора команды до последних штрихов, от первых пожеланий клиента до атмосферы самого события — именно в этом и заключается особая магия нашего сервиса.",
      en: "Behind every beautiful story is someone who brings its details together: people, talent, opportunities and hundreds of seemingly small nuances. It all begins with a conversation, gradually takes shape, gathers the right people and becomes one complete picture.\n\nFrom choosing the team to the final touches, from a client’s first wishes to the atmosphere of the event itself — that is the special magic of our service.",
    },
  },
];

// На наведении карточка плавно переворачивается, открывая краткий профиль.
export function TeamPeople() {
  const { lang } = useLang();
  const en = lang === "en";
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="people" className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <h2 className="sr-only">
          {en ? "The ÁLIS BEAUTY team — people trusted with beauty" : "Команда ÁLIS BEAUTY — люди, которым доверяют свою красоту"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-3 lg:gap-4">
          {PEOPLE.map((p, i) => (
            <button
              key={p.role.ru}
              type="button"
              aria-label={`${p.name[lang]} — ${p.role[lang]}`}
              aria-pressed={flipped === i}
              onClick={() => setFlipped((value) => value === i ? null : i)}
              className="group relative block w-full text-left [perspective:1200px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17191a] focus-visible:ring-offset-4"
            >
              <span className={`relative block h-[400px] w-full rounded-[20px] shadow-[0_24px_60px_-30px_rgba(23,25,26,0.28)] transition-transform duration-[560ms] sm:duration-[950ms] ease-[cubic-bezier(.22,.61,.36,1)] [transform-style:preserve-3d] [will-change:transform] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] sm:h-[380px] lg:h-[420px] ${flipped === i ? "[transform:rotateY(180deg)]" : ""}`}>
                <span className="absolute inset-0 overflow-hidden rounded-[20px] [backface-visibility:hidden]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.photo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ objectPosition: p.position ?? "50% 14%" }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-[#17191a]/75 shadow-sm backdrop-blur-sm sm:right-5 sm:top-5 sm:text-[10px]">
                    <span aria-hidden className="text-[13px] leading-none">↻</span>
                    <span className="hidden [@media(hover:hover)]:inline">{en ? "Hover" : "Наведите"}</span>
                    <span className="inline [@media(hover:hover)]:hidden">{en ? "Tap" : "Нажмите"}</span>
                  </span>
                  <span className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
                    <span className="block font-display text-[17px] uppercase tracking-[0.04em] sm:text-[21px]">{p.name[lang]}</span>
                    <span aria-hidden className="mt-3 block h-px w-10 bg-white/65" />
                    <span className="mt-3 block text-[9px] uppercase tracking-[0.15em] text-white/80 sm:text-[10px]">{p.role[lang]}</span>
                  </span>
                </span>
                <span className="absolute inset-0 flex flex-col overflow-y-auto rounded-[20px] border border-[#17191a]/10 bg-white p-5 text-[#17191a] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-6 lg:p-7">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-[#17191a]/50 sm:text-[10px]">{p.role[lang]}</span>
                  <span className="mt-2 font-display text-[19px] uppercase leading-tight tracking-[0.03em] sm:text-[22px]">{p.name[lang]}</span>
                  <span aria-hidden className="my-4 block h-px w-full bg-[#17191a]/15" />
                  <span className="whitespace-pre-line text-[13px] leading-[1.5] text-[#17191a]/75 sm:text-[12px] sm:leading-[1.55]">{p.bio[lang]}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// Общая раскладка «текст + фото» для двух направлений
function Split({ id, photo, reverse, children }: { id: string; photo: string; reverse?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto grid w-[96%] max-w-[1760px] items-stretch gap-4 md:grid-cols-2 lg:gap-6">
        <div className={`r-reveal relative min-h-[320px] overflow-hidden rounded-[28px] sm:min-h-[460px] ${reverse ? "md:order-1" : "md:order-2"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className={`r-reveal flex flex-col justify-center py-2 text-center md:py-6 md:text-left ${reverse ? "md:order-2 md:pl-6 lg:pl-14" : "md:order-1 md:pr-6 lg:pr-14"}`}>
          {children}
        </div>
      </div>
    </section>
  );
}

export function JoinInternational() {
  const { lang } = useLang();
  const en = lang === "en";
  const PERKS = en
    ? ["Orders in Russia, the CIS and Europe", "Training", "50% of the order value", "A kit with consumables and a uniform"]
    : ["Заказы в России, СНГ и Европе", "Обучение", "50% от стоимости заказа", "Кейс с расходными материалами и форма"];
  return (
    <Split id="international" photo="/assets/tild6530-383_-2___1_.jpg">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45 sm:text-[11px]">{en ? "International beauty team" : "Международная beauty-команда"}</p>
      <h2 className="mt-3 text-[#17191a]">{en ? "Work at events in different cities and countries — under the ÁLIS BEAUTY brand" : "Работайте на событиях в разных городах и странах — под брендом ÁLIS BEAUTY"}</h2>
      <p className="mx-auto mt-3 max-w-[52ch] !text-[12.5px] leading-[1.6] text-[#17191a]/65 sm:!text-[15px] md:mx-0">
        {en ? "We find the big orders, you create the looks. No hunting for clients and no spending on materials." : "Мы находим крупные заказы, вы создаёте образы. Без поиска клиентов и вложений в материалы."}
      </p>
      <ul className="mx-auto mt-6 w-full max-w-[460px] border-t border-[#17191a]/10 text-left md:mx-0">
        {PERKS.map((p) => (
          <li key={p} className="flex items-center gap-3 border-b border-[#17191a]/10 py-3 text-[13px] text-[#17191a] sm:text-[15px]">
            <span aria-hidden className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#17191a] text-[10px] text-white">✓︎</span>
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-6 grid w-full max-w-[460px] gap-2 self-center sm:grid-cols-2 md:self-start">
        <a href="#join" className="flex items-center justify-center text-center sm:whitespace-nowrap rounded-[12px] border border-[#17191a] bg-[#17191a] px-3 py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#17191a] sm:py-4">
          {en ? "Fill in the form" : "Заполнить анкету"}
        </a>
        <a href={MANAGER_WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center text-center sm:whitespace-nowrap rounded-[12px] border border-[#17191a]/25 px-3 py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[#17191a] transition-colors duration-300 hover:border-[#17191a] sm:py-4">
          {en ? "Get full terms" : "Получить подробные условия"}
        </a>
      </div>
    </Split>
  );
}

export function JoinSalon() {
  const { lang } = useLang();
  const en = lang === "en";
  return (
    <Split id="salon" photo="/assets/alis/img_6009.jpg" reverse>
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#17191a]/45 sm:text-[11px]">{en ? "Salon in Novorossiysk" : "Салон в Новороссийске"}</p>
      <h2 className="mt-3 text-[#17191a]">{en ? "Join the team of our beauty salon in Novorossiysk" : "Стать частью команды салона красоты в Новороссийске"}</h2>
      <p className="mx-auto mt-3 max-w-[52ch] !text-[12.5px] leading-[1.6] text-[#17191a]/65 sm:!text-[15px] md:mx-0">
        {en ? "Who we're looking for — see the list below. Pick your role and fill in the form." : "Кого ищем — список ниже. Выберите свою роль и заполните анкету."}
      </p>
    </Split>
  );
}

export function JoinSteps() {
  const { lang } = useLang();
  const en = lang === "en";
  const STEPS: Loc[] = [
    { ru: "Заполните анкету и прикрепите 10 работ", en: "Fill in the form and attach 10 works" },
    { ru: "Пройдите собеседование", en: "Have an interview" },
    { ru: "Сделайте пробную работу по стандартам ÁLIS BEAUTY", en: "Do a trial work to ÁLIS BEAUTY standards" },
    { ru: "Получите работу", en: "Get the job" },
  ];
  return (
    <section id="steps" className="scroll-mt-24 bg-white section-y">
      <div className="mx-auto w-[96%] max-w-[1760px]">
        <h2 className="section-heading r-reveal text-center text-[#17191a]">{en ? "How to join?" : "Как присоединиться?"}</h2>
        <ol className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4 lg:gap-4">
          {STEPS.map((s, i) => (
            <li
              key={s.ru}
              className={`r-reveal flex min-h-[120px] flex-col justify-between rounded-[20px] p-5 sm:min-h-[180px] sm:p-7 ${i === STEPS.length - 1 ? "bg-[#17191a] text-white" : "border border-[#17191a]/12 bg-white text-[#17191a]"}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className={`font-display text-[20px] lg:text-[28px] ${i === STEPS.length - 1 ? "text-white/40" : "text-[#17191a]/30"}`}>{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-4 font-display text-[14px] leading-[1.35] tracking-[0.01em] sm:text-[17px]">{s[lang]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex justify-center">
          <a href="#join" className="flex w-full max-w-[340px] items-center justify-center rounded-[12px] border border-[#17191a] bg-[#17191a] py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#17191a] sm:py-4 sm:text-[12px] sm:tracking-[0.16em]">
            {en ? "Apply" : "Подать заявку"}
          </a>
        </div>
      </div>
    </section>
  );
}

// Две кнопки под блоком «почему мы»: анкета и подробные условия у менеджера
export function JoinButtons() {
  const { lang } = useLang();
  const en = lang === "en";
  return (
    <div className="mx-auto mt-6 grid w-[96%] max-w-[760px] gap-2 sm:grid-cols-2 sm:gap-3">
      <a href="#join" className="flex items-center justify-center text-center sm:whitespace-nowrap rounded-[12px] border border-[#17191a] bg-[#17191a] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#17191a] sm:py-4 sm:text-[12px]">
        {en ? "Fill in the form" : "Заполнить анкету"}
      </a>
      <a href={MANAGER_WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center text-center sm:whitespace-nowrap rounded-[12px] border border-[#17191a]/25 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#17191a] transition-colors duration-300 hover:border-[#17191a] sm:py-4 sm:text-[12px]">
        {en ? "Get full terms" : "Получить подробные условия"}
      </a>
    </div>
  );
}
