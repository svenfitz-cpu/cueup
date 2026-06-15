"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/products";

function fmtCountdown(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function ProductCard({
  product,
  now,
  isPremium,
}: {
  product: Product;
  now: number | null;
  isPremium: boolean;
}) {
  const exclusiveUntil = product.listedAt + product.premiumWindowMin * 60_000;
  const mounted = now !== null;
  const msLeft = now !== null ? exclusiveUntil - now : 0;
  const inWindow = mounted ? msLeft > 0 : true;
  const locked = inWindow && !isPremium;
  const fresh = now !== null && now - product.listedAt < 60 * 60_000; // < 1h alt

  return (
    <Link
      href={`/market/${product.id}`}
      className="block overflow-hidden rounded-2xl border border-line bg-surface transition active:scale-[0.98]"
    >
      <div className="relative aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.title}
          className={`h-full w-full object-cover transition-all duration-500 ${
            locked ? "scale-105 blur-xl brightness-50" : ""
          }`}
        />
        {locked ? (
          <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-1 text-[10px] font-bold text-lime backdrop-blur">
            🔒 {mounted ? fmtCountdown(msLeft) : "–:––"}
          </span>
        ) : inWindow && isPremium ? (
          <span className="absolute left-2 top-2 rounded-full bg-pink px-2 py-1 text-[10px] font-bold text-black">
            ⚡ First Cue
          </span>
        ) : fresh ? (
          <span className="absolute left-2 top-2 rounded-full bg-lime px-2 py-1 text-[10px] font-bold text-black">
            neu
          </span>
        ) : null}

        {locked && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🔒</span>
          </div>
        )}
      </div>

      <div className="p-2.5">
        <p className="truncate text-[11px] text-muted">{product.brand}</p>
        <h3 className="truncate text-xs font-bold">{product.title}</h3>
        <div className="mt-1 flex items-center justify-between">
          {locked ? (
            <span className="select-none text-sm font-black text-pink blur-[5px]">€ 88</span>
          ) : (
            <span className="text-sm font-black text-pink">
              € {product.priceEur.toLocaleString("de-DE")}
            </span>
          )}
          <span className="text-[10px] text-muted">{product.size}</span>
        </div>
        <p className="mt-0.5 text-[10px] text-muted">📍 {product.sellerCity}</p>
      </div>
    </Link>
  );
}

export function MarketGrid({ products }: { products: Product[] }) {
  const [isPremium, setIsPremium] = useState(false);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="mx-auto w-full max-w-md px-4 pb-16">
      <header className="flex items-end justify-between pt-6">
        <div>
          <h1 className="text-2xl font-black">
            Style<span className="text-pink">-Market</span>
          </h1>
          <p className="mt-1 text-sm text-muted">Seltene Neon-Wear, in Minuten weg.</p>
        </div>
        <button
          onClick={() => setIsPremium((v) => !v)}
          className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
            isPremium ? "border-pink/60 bg-pink/10 text-pink" : "border-line bg-surface text-muted"
          }`}
        >
          {isPremium ? "First Cue aktiv" : "Free-User"}
        </button>
      </header>

      {/* First-Cue-Promo für Free-User */}
      {!isPremium && (
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-pink/30 bg-pink/5 p-4">
          <div>
            <p className="text-sm font-bold text-pink">⚡ First Cue – 1,99 €/Monat</p>
            <p className="mt-0.5 text-xs text-muted">
              15 Min Vorsprung auf jedes neue Inserat.
            </p>
          </div>
          <button
            onClick={() => setIsPremium(true)}
            className="rounded-lg bg-pink px-3 py-2 text-xs font-extrabold text-black"
          >
            Testen
          </button>
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} now={now} isPremium={isPremium} />
        ))}
      </div>
    </div>
  );
}
