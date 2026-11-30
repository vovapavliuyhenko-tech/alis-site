import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactsBlock from "@/components/pages/ContactsBlock";

// Страница контактов — один блок в стиле главной.
export const metadata: Metadata = {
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
