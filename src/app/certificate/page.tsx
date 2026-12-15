import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CertificateRequest from "@/components/shop/CertificateRequest";

export const metadata: Metadata = {
  title: "Подарочный сертификат — ÁLIS BEAUTY",
  description: "Оформление подарочного сертификата ÁLIS BEAUTY.",
  alternates: { canonical: "/certificate" },
};

export default function CertificatePage() {
  return (
    <main>
      <Header />
      <CertificateRequest />
      <Footer />
    </main>
  );
}
