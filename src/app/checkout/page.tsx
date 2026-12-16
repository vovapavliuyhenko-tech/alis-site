import type { Metadata } from "next";
import Checkout from "@/components/shop/Checkout";
import { parseCertificateOrder } from "@/lib/certificate";
import { redirect } from "next/navigation";

// Оформление заказа из корзины (по образцу paloma.website/checkout.html) — без шапки и подвала сайта,
// чтобы ничего не отвлекало: сверху «Назад / Ваш заказ / ✕︎».
export const metadata: Metadata = {
  title: "Ваш заказ — ÁLIS BEAUTY",
  robots: { index: false },
  alternates: { canonical: "/checkout" },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ certificate?: string | string[]; format?: string | string[] }>;
}) {
  const { certificate, format } = await searchParams;
  const order = parseCertificateOrder(certificate, format);
  if (certificate !== undefined && !order) redirect("/certificate");

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <Checkout key={order ? `${order.amount}-${order.format}` : "cart"} certificate={order} />
    </div>
  );
}
