import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductView from "@/components/shop/ProductView";
import { PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) return {};
  return {
    title: product.name.ru,
    description: product.desc.ru,
    alternates: { canonical: `/product/${product.id}` },
    openGraph: { title: product.name.ru, description: product.desc.ru, images: [product.img], type: "website" },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <main>
      <Header />
      <ProductView product={product} />
      <Footer />
    </main>
  );
}
