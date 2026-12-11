import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactsBlock from "@/components/pages/ContactsBlock";

// Страница контактов — один блок в стиле главной.
export const metadata: Metadata = {
  title: "Контакты и адрес — ÁLIS BEAUTY",
  description: "Адрес салона в Новороссийске и контакты для записи и связи с командой Concierge.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <main>
      <Header />
      <div className="relative z-10 bg-white">
        <ContactsBlock />
      </div>
      <Footer />
    </main>
  );
}
