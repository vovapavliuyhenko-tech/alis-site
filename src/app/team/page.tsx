import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlockLabel from "@/components/ui/BlockLabel";
import TeamIntro from "@/components/pages/TeamIntro";
// import SalonCompare from "@/components/pages/SalonCompare"; // сравнение скрыто по просьбе заказчицы
import { TeamPeople } from "@/components/pages/TeamJoin";
import Vacancies from "@/components/pages/Vacancies";
import VacanciesScroll from "@/components/pages/VacanciesScroll";
import JoinQuiz from "@/components/pages/JoinQuiz";

export const metadata: Metadata = {
  title: "Команда — ÁLIS BEAUTY",
  description: "Познакомьтесь со специалистами салона и выездной команды ÁLIS BEAUTY.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <main>
      <Header />

      {/* 1 — Обложка: фото + кнопка к вакансиям (без логотипа и эффектов) */}
      <TeamIntro title={{ ru: "Команда ÁLIS BEAUTY — люди,\nкоторым доверяют свою красоту", en: "The ÁLIS BEAUTY team — people trusted with beauty" }} button={{ label: { ru: "Смотреть вакансии", en: "View vacancies" }, href: "#vacancies" }} button2={{ label: { ru: "Оставить заявку", en: "Apply" }, href: "#join" }} />

      {/* Порядок по брифу: команда →︎ международная команда →︎ салон (кого ищем, как присоединиться) →︎ анкета.
          space-y — дополнительный воздух между блоками поверх общего section-y. */}
      {/* Маркер конца героя — после него у шапки появляется подложка. Стоит СНАРУЖИ белой
          обёртки: иначе отступ первого блока «проваливается» и видна полоса фона. */}
      <div id="hero-end" aria-hidden className="h-0" />
      <div className="relative z-10 bg-white page-end">

        {/* 2 — Команда: основатель, директор консьерж-направления, управляющая салона */}
        <BlockLabel ru="Команда" en="Team" />
        <TeamPeople />

        {/* 3 — Почему мы, а не другой салон (мини-сравнение).
            Якоря #international / #salon — для пунктов меню «Вакансии». */}
        {/* Блок международной команды (InternationalTeam) — убран по просьбе заказчицы */}
        <div id="international" aria-hidden className="scroll-mt-24" />
        <div id="salon" aria-hidden className="scroll-mt-24" />
        {/* <SalonCompare /> — скрыт */}

        {/* 4 — Кого ищем (#vacancies) →︎ как присоединиться */}
        <BlockLabel ru="Стать частью команды салона красоты в Новороссийске" en="Join the salon team in Novorossiysk" />
        <Vacancies />
        {/* «Как присоединиться?» — 4 шага, карточки едут вбок при прокрутке */}
        <BlockLabel ru="Как присоединиться" en="How to join" />
        <VacanciesScroll />

        {/* 5 — Анкета (#join) */}
        <JoinQuiz />
      </div>

      <Footer />
    </main>
  );
}
