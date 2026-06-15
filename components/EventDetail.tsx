import Link from "next/link";
import type { CueEvent } from "@/lib/events";

function fmtDate(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    timeZone: "Europe/Berlin",
  }).format(new Date(iso));
}

function fmtRange(start: string, end: string): string {
  const opts: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin",
  };
  const f = new Intl.DateTimeFormat("de-DE", opts);
  return `${f.format(new Date(start))}–${f.format(new Date(end))} Uhr`;
}

export function EventDetail({ event }: { event: CueEvent }) {
  const full = event.attending / event.capacity;
  const almostFull = full > 0.8;

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Hero */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={event.coverImage} alt={event.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

        {/* Genres */}
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {event.genres.map((g) => (
            <span
              key={g}
              className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-bold text-lime backdrop-blur"
            >
              {g}
            </span>
          ))}
        </div>

        {almostFull && (
          <span className="absolute right-4 top-4 animate-pulse rounded-full bg-pink px-3 py-1 text-xs font-bold text-black">
            🔥 fast ausverkauft
          </span>
        )}

        {/* Titel + Trainer */}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h1 className="text-2xl font-black leading-tight">{event.title}</h1>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink to-lime text-xs font-black text-black">
              {event.trainer.initials}
            </span>
            <div>
              <p className="text-sm font-bold">
                {event.trainer.name}{" "}
                {event.trainer.verified && <span className="text-lime">✔</span>}
              </p>
              <p className="text-[11px] text-muted">{event.trainer.handle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Eckdaten */}
      <div className="space-y-3 px-4 pt-4">
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
          <span className="text-lg">📅</span>
          <div className="text-sm">
            <p className="font-bold capitalize">{fmtDate(event.startsAt)}</p>
            <p className="text-muted">{fmtRange(event.startsAt, event.endsAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
          <span className="text-lg">📍</span>
          <div className="text-sm">
            <p className="font-bold">{event.venue}</p>
            <p className="text-muted">
              {event.city}, {event.country}
            </p>
          </div>
        </div>

        {/* Auslastung */}
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold">{event.attending} dabei</span>
            <span className="text-muted">{event.capacity} Plätze</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div
              className={`h-full rounded-full ${almostFull ? "bg-pink" : "bg-lime"}`}
              style={{ width: `${Math.min(100, full * 100)}%` }}
            />
          </div>
        </div>

        <p className="pt-1 text-sm leading-relaxed text-muted">{event.description}</p>

        {/* Verknüpfung zum Style-Market (Geo/Intent-Brücke) */}
        <Link
          href="/market/rare-001"
          className="flex items-center justify-between rounded-xl border border-pink/30 bg-pink/5 p-4"
        >
          <div>
            <p className="text-sm font-bold text-pink">Front-Row-Outfit gesucht? 💃</p>
            <p className="mt-0.5 text-xs text-muted">
              Seltene Neon-Wear von Verkäufern in {event.city} im Style-Market.
            </p>
          </div>
          <span className="text-pink">→</span>
        </Link>
      </div>

      {/* Sticky Ticket-CTA */}
      <div className="sticky bottom-0 z-20 mt-4 border-t border-line bg-bg/95 px-4 py-4 backdrop-blur">
        <button className="w-full rounded-xl bg-lime py-4 text-center font-extrabold text-black transition active:scale-[0.98]">
          {event.priceEur === null
            ? "Kostenlos eintragen"
            : `Ticket sichern · ${event.priceEur} €`}
        </button>
      </div>
    </div>
  );
}
