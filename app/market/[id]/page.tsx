import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { Disclaimer } from "@/components/Disclaimer";
import { getProduct } from "@/lib/products";

// In Next 15 sind params ein Promise und müssen awaited werden.
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <main>
      <ProductDetail product={product} />
      <Disclaimer />
    </main>
  );
}
