"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/products";

function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function ProductDetail({ product }: { product: Product }) {
  // Demo-Schalter: zwischen Free-User und First-Cue-Premium wechseln.
  const [isPremium, setIsPremium] = useState(false);
  // now bleibt bis zum Mount null -> keine Hydration-Mismatches durch Date.now().
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const exclusiveUntil = product.listedAt + product.premiumWindowMin * 60_000;
  const mounted = now !== null;
  const msLeft = now !== null ? exclusiveUntil - now : 0;
  const inWindow = mounted ? msLeft > 0 : true; // vor Mount defensiv als gesperrt behandeln
  const locked = inWindow && !isPremium;
  const premiumPreview = inWindow && isPremium; // Premium kauft im Vorab-Fenster

  return (
    <div className="mx-auto w-full max-w-md pb-28">
      {/* Demo-Toggle (in Produktion ersetzt durch echten Auth-/Abo-State) */}
      <div className="flex items-center justify-between px-4 pt-4 text-xs">
        <span className="font-semibold tracking-widest text-muted">CUEUP · STYLE-MARKET</span>
        <button
          onClick={() => setIsPremium((v) => !v)}
          className={`rounded-full border px-3 py-1 font-semibold transition ${
            isPremium
              ? "border-pink/60 bg-pink/10 text-pink"
              : "border-line bg-surface text-muted"
          }`}
        >
          {isPremium ? "First Cue aktiv" : "Free-User"}
        </button>
      </div>

      {/* Produktbild mit Sperr-Overlay */}
      <div className="relative mt-3 aspect-square overflow-hidden rounded-2xl bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.title}
          className={`h-full w-full object-cover transition-all duration-500 ${
            locked ? "scale-105 blur-2xl brightness-50" : ""
          }`}
        />

        {/* Status-Badge oben */}
        <div className="absolute left-3 top-3">
          {premiumPreview && (
            <span className="rounded-full bg-pink px-3 py-1 text-xs font-bold text-black shadow-lg">
              ⚡ FIRST CUE · Exklusiver Vorabzugriff
            </span>
          )}
          {locked && (
            <span className="rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-lime backdrop-blur">
              🔒 Premium-Vorlauf läuft
            </span>
          )}
          {!inWindow && mounted && (
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-black">
              Jetzt für alle verfügbar
            </span>
          )}
        </div>

        {/* Sperr-Overlay für Free-User */}
        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="text-5xl font-black tabular-nums tracking-tight text-lime drop-shadow">
              {mounted ? formatCountdown(msLeft) : "–:––"}
            </span>
            <p className="text-sm font-semibold text-white/90">
              First-Cue-Mitglieder kaufen bereits jetzt.
            </p>
            <p className="text-xs text-muted">
              Für dich freigeschaltet, sobald der Vorlauf endet.
            </p>
          </div>
        )}
      </div>

      {/* Produktinfos */}
      <div className="px-4">
        <h1 className="mt-4 text-xl font-extrabold leading-tight">{product.title}</h1>

        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-line bg-surface px-3 py-1 text-muted">
            {product.brand}
          </span>
          <span className="rounded-full border border-line bg-surface px-3 py-1 text-muted">
            Größe {product.size}
          </span>
          <span className="rounded-full border border-line bg-surface px-3 py-1 text-muted">
            {product.condition}
          </span>
        </div>

        {/* Preis – Cyber-Pink, im Sperrzustand verschleiert */}
        <div className="mt-5 flex items-end justify-between border-b border-line pb-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Preis</p>
            {locked ? (
              <p className="select-none text-3xl font-black text-pink blur-[6px]">€ 888</p>
            ) : (
              <p className="text-3xl font-black text-pink">
                € {product.priceEur.toLocaleString("de-DE")}
              </p>
            )}
          </div>
          <div className="text-right text-sm">
            <p className="font-semibold">{product.sellerName}</p>
            <p className="text-muted">📍 {product.sellerCity}</p>
          </div>
        </div>

        {/* State-übergreifender Hinweis: passendes Event in der Nähe */}
        {product.relatedEventId && (
          <div className="mt-5 rounded-xl border border-lime/30 bg-lime/5 p-4">
            <p className="text-sm font-semibold text-lime">
              🎟️ Passend zu deinem Event-Plan
            </p>
            <p className="mt-1 text-xs text-muted">
              Du hast für die Masterclass in {product.sellerCity} eingecheckt. Dieses
              Outfit kommt aus derselben Stadt – Abholung statt Versand möglich.
            </p>
          </div>
        )}
      </div>

      {/* Sticky CTA-Leiste unten (mobile-first) */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto w-full max-w-md p-4">
          {locked ? (
            <div className="space-y-2">
              <button
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-surface-2 py-4 text-center font-bold text-muted"
              >
                Freigeschaltet in {mounted ? formatCountdown(msLeft) : "–:––"}
              </button>
              <button
                onClick={() => setIsPremium(true)}
                className="w-full rounded-xl bg-pink py-4 text-center font-extrabold text-black transition active:scale-[0.98]"
              >
                ⚡ First Cue freischalten – 1,99 €/Monat &amp; sofort kaufen
              </button>
            </div>
          ) : (
            <button
              onClick={() => alert("Demo: Sofort-Kauf ausgelöst")}
              className="w-full rounded-xl bg-lime py-4 text-center font-extrabold text-black transition active:scale-[0.98]"
            >
              {premiumPreview ? "⚡ Jetzt exklusiv sichern" : "Sofort kaufen"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
