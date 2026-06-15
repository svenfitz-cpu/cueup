import { MarketGrid } from "@/components/MarketGrid";
import { Disclaimer } from "@/components/Disclaimer";
import { listProducts } from "@/lib/products";

export default function MarketPage() {
  return (
    <main>
      <MarketGrid products={listProducts()} />
      <Disclaimer />
    </main>
  );
}
