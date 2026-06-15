"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CueEvent, DanceGenre } from "@/lib/events";

function fmtShort(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "Europe/Berlin",
  }).format(new Date(iso));
}

function EventCard({ event }: { event: CueEvent }) {
  const full = event.attending / event.capacity;
  const almostFull = full > 0.8;

  return (
    <Link
      href={`/events/${event.id}`}
      className="block overflow-hidden rounded-2xl border border-line bg-surface transition active:scale-[0.99]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={event.coverImage} alt={event.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-lime backdrop-blur">
          {fmtShort(event.startsAt)}
        </span>
        {almostFull && (
          <span className="absolute right-3 top-3 rounded-full bg-pink px-2.5 py-1 text-[11px] font-bold text-black">
            🔥 fast voll
          </span>
        )}
        {event.priceEur === null && (
          <span className="absolute bottom-3 right-3 rounded-full bg-lime px-2.5 py-1 text-[11px] font-bold text-black">
            gratis
          </span>
        )}
      </div>

      <div className="p-3">
        <h3 className="truncate text-sm font-extrabold">{event.title}</h3>
        <p className="mt-0.5 text-xs text-muted">
          {event.trainer.name} {event.trainer.verified && <span className="text-lime">✔</span>} · 📍{" "}
          {event.city}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          {event.genres.map((g) => (
            <span key={g} className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
              {g}
            </span>
          ))}
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
          <div
            className={`h-full rounded-full ${almostFull ? "bg-pink" : "bg-lime"}`}
            style={{ width: `${Math.min(100, full * 100)}%` }}
          />
        </div>
      </div>
    </Link>
  );
}

export function EventsList({
  events,
  cities,
  genres,
}: {
  events: CueEvent[];
  cities: string[];
  genres: DanceGenre[];
}) {
  const [city, setCity] = useState<string>("Alle");
  const [genre, setGenre] = useState<string>("Alle");

  const visible = useMemo(
    () =>
      events.filter(
        (e) =>
          (city === "Alle" || e.city === city) &&
          (genre === "Alle" || e.genres.includes(genre as DanceGenre)),
      ),
    [events, city, genre],
  );

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-bold transition ${
      active ? "bg-lime text-black" : "border border-line bg-surface text-muted"
    }`;

  return (
    <div className="mx-auto w-full max-w-md px-4 pb-16">
      <header className="pt-6">
        <h1 className="text-2xl font-black">
          Events <span className="text-lime">·</span> Masterclasses
        </h1>
        <p className="mt-1 text-sm text-muted">
          Finde deinen nächsten Star-Trainer und reise mit der Crew an.
        </p>
      </header>

      {/* Filter: Stadt */}
      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        <button onClick={() => setCity("Alle")} className={chip(city === "Alle")}>
          Alle Städte
        </button>
        {cities.map((c) => (
          <button key={c} onClick={() => setCity(c)} className={chip(city === c)}>
            {c}
          </button>
        ))}
      </div>

      {/* Filter: Genre */}
      <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        <button onClick={() => setGenre("Alle")} className={chip(genre === "Alle")}>
          Alle Genres
        </button>
        {genres.map((g) => (
          <button key={g} onClick={() => setGenre(g)} className={chip(genre === g)}>
            {g}
          </button>
        ))}
      </div>

      {/* Liste */}
      <div className="mt-5 space-y-4">
        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line bg-surface/50 p-8 text-center text-sm text-muted">
            Keine Events für diese Filter.
          </p>
        ) : (
          visible.map((e) => <EventCard key={e.id} event={e} />)
        )}
      </div>
    </div>
  );
}
