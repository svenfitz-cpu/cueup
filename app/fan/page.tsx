import Link from "next/link";
import { Disclaimer } from "@/components/Disclaimer";
import { getEvent, getCrews } from "@/lib/events";
import { listProducts } from "@/lib/products";

// --- Dummy: der eingeloggte Fan ---
const FAN = {
  handle: "@du",
  name: "Lea",
  initials: "LE",
  isPremium: false,
  attendingEventIds: ["evt-cgn-0712", "evt-ham-0726"],
  joinedCrewId: "crew-1",
};

function fmtDate(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "Europe/Berlin",
  }).format(new Date(iso));
}

function fmtTime(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin",
  }).format(new Date(iso));
}

export default function FanPage() {
  const myEvents = FAN.attendingEventIds
    .map((id) => getEvent(id))
    .filter((e): e is NonNullable<typeof e> => e !== null);

  const nextEvent = myEvents[0];
  const myCrew = nextEvent
    ? getCrews(nextEvent.id).find((c) => c.id === FAN.joinedCrewId)
    : undefined;

  // Daten-Fluss: Empfehlungen aus der Stadt meines nächsten Events
  const recos = listProducts().filter(
    (p) => nextEvent && p.sellerCity === nextEvent.city,
  );

  return (
    <main className="mx-auto w-full max-w-md px-4 pb-16">
      {/* Begrüßung */}
      <header className="flex items-center justify-between pt-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink to-lime text-sm font-black text-black">
            {FAN.initials}
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-widest text-muted">Meine Sicht</p>
            <h1 className="text-xl font-black">Hey {FAN.name} 👋</h1>
          </div>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-bold ${
            FAN.isPremium
              ? "border-pink/60 bg-pink/10 text-pink"
              : "border-line bg-surface text-muted"
          }`}
        >
          {FAN.isPremium ? "First Cue" : "Free"}
        </span>
      </header>

      {/* First-Cue-Upsell (nur Free) */}
      {!FAN.isPremium && (
        <Link
          href="/market"
          className="mt-4 flex items-center justify-between rounded-2xl border border-pink/30 bg-pink/5 p-4"
        >
          <div>
            <p className="text-sm font-bold text-pink">⚡ Verpass keinen Drop</p>
            <p className="mt-0.5 text-xs text-muted">
              First Cue · 1,99 €/Monat – 15 Min Vorsprung auf neue Inserate.
            </p>
          </div>
          <span className="text-pink">→</span>
        </Link>
      )}

      {/* Meine nächsten Events */}
      <section className="mt-7">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Deine Events</h2>
          <Link href="/events" className="text-xs font-bold text-lime">
            alle ansehen →
          </Link>
        </div>

        <div className="mt-3 space-y-3">
          {myEvents.map((e) => (
            <Link
              key={e.id}
              href={`/events/${e.id}`}
              className="flex gap-3 overflow-hidden rounded-2xl border border-line bg-surface p-2.5 transition active:scale-[0.99]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={e.coverImage}
                alt={e.title}
                className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{e.title}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {fmtDate(e.startsAt)} · 📍 {e.city}
                </p>
                <span className="mt-1.5 inline-block rounded-full bg-lime/15 px-2 py-0.5 text-[10px] font-bold text-lime">
                  ✓ du bist dabei
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Meine Crew */}
      {myCrew && myCrew.type === "ride" && nextEvent && (
        <section className="mt-7">
          <h2 className="text-lg font-extrabold">
            Deine Crew<span className="text-pink">Up</span>
          </h2>
          <div className="mt-3 rounded-2xl border border-lime/30 bg-lime/5 p-4">
            <p className="text-sm font-bold">
              🚗 Mitfahrt nach {nextEvent.city}
            </p>
            <p className="mt-1 text-xs text-muted">
              ab {myCrew.origin} · {fmtTime(myCrew.departure)} · mit {myCrew.host.handle}
            </p>
            <div className="mt-3 flex -space-x-2">
              {myCrew.members.map((m) => (
                <span
                  key={m.handle}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink to-lime text-[11px] font-black text-black ring-2 ring-bg"
                >
                  {m.initials}
                </span>
              ))}
            </div>
            <Link
              href={`/events/${nextEvent.id}`}
              className="mt-3 inline-block text-xs font-bold text-lime"
            >
              Crew-Details →
            </Link>
          </div>
        </section>
      )}

      {/* Für dich im Market (Geo-/Intent-Bezug) */}
      {recos.length > 0 && nextEvent && (
        <section className="mt-7">
          <h2 className="text-lg font-extrabold">Für dich 💃</h2>
          <p className="mt-0.5 text-xs text-muted">
            Weil du nach {nextEvent.city} fährst – Neon-Wear von dort:
          </p>
          <div className="-mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
            {recos.map((p) => (
              <Link
                key={p.id}
                href={`/market/${p.id}`}
                className="w-36 flex-shrink-0 overflow-hidden rounded-2xl border border-line bg-surface transition active:scale-[0.98]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} className="aspect-square w-full object-cover" />
                <div className="p-2">
                  <p className="truncate text-[11px] font-bold">{p.title}</p>
                  <p className="text-sm font-black text-pink">
                    € {p.priceEur.toLocaleString("de-DE")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Schnell-Navigation */}
      <section className="mt-8 grid grid-cols-2 gap-3">
        <Link
          href="/events"
          className="rounded-xl bg-lime py-3.5 text-center font-extrabold text-black active:scale-[0.98]"
        >
          🎟️ Events
        </Link>
        <Link
          href="/market"
          className="rounded-xl border border-pink/50 py-3.5 text-center font-extrabold text-pink active:scale-[0.98]"
        >
          🛍️ Market
        </Link>
      </section>

      <Disclaimer />
    </main>
  );
}
