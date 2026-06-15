"use client";

import { useMemo, useState } from "react";
import type { Crew, CrewType, RideCrew, RoomCrew } from "@/lib/events";

const ME = { handle: "@du", initials: "DU" };

function fmtTime(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin",
  }).format(new Date(iso));
}

function Avatar({ initials, ring }: { initials: string; ring?: boolean }) {
  return (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink to-lime text-[11px] font-black text-black ${
        ring ? "ring-2 ring-bg" : ""
      }`}
    >
      {initials}
    </span>
  );
}

function SpotBar({ crew }: { crew: Crew }) {
  const free = crew.spotsTotal - crew.members.length;
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {crew.members.map((m) => (
          <Avatar key={m.handle} initials={m.initials} ring />
        ))}
        {Array.from({ length: free }).map((_, i) => (
          <span
            key={i}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-line bg-surface text-xs text-muted ring-2 ring-bg"
          >
            +
          </span>
        ))}
      </div>
      <span className={`text-xs font-semibold ${free > 0 ? "text-lime" : "text-muted"}`}>
        {free > 0 ? `${free} frei` : "voll"}
      </span>
    </div>
  );
}

function CrewCard({ crew, onJoin }: { crew: Crew; onJoin: (id: string) => void }) {
  const free = crew.spotsTotal - crew.members.length;
  const joined = crew.members.some((m) => m.handle === ME.handle);

  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Avatar initials={crew.host.initials} />
          <div>
            <p className="text-sm font-bold">{crew.host.handle}</p>
            <p className="text-[11px] text-muted">organisiert</p>
          </div>
        </div>
        {crew.type === "room" && (
          <span className="rounded-full bg-pink/15 px-2.5 py-1 text-xs font-bold text-pink">
            {(crew as RoomCrew).costPerPersonEur} € p. P.
          </span>
        )}
      </div>

      {crew.type === "ride" ? (
        <div className="mt-3 flex items-center gap-2 text-sm font-semibold">
          <span className="text-lime">●</span>
          <span>{(crew as RideCrew).origin}</span>
          <span className="text-muted">→ Event</span>
          <span className="ml-auto text-xs font-normal text-muted">
            {fmtTime((crew as RideCrew).departure)}
          </span>
        </div>
      ) : (
        <div className="mt-3 text-sm font-semibold">
          🏨 {(crew as RoomCrew).hotel}
          <span className="ml-2 text-xs font-normal text-muted">
            {(crew as RoomCrew).nights} Nacht
          </span>
        </div>
      )}

      {crew.note && <p className="mt-2 text-xs leading-relaxed text-muted">{crew.note}</p>}

      <div className="mt-4 flex items-center justify-between">
        <SpotBar crew={crew} />
        <button
          disabled={free <= 0 || joined}
          onClick={() => onJoin(crew.id)}
          className={`rounded-lg px-4 py-2 text-sm font-extrabold transition active:scale-[0.97] ${
            joined
              ? "bg-surface-2 text-lime"
              : free > 0
                ? "bg-lime text-black"
                : "cursor-not-allowed bg-surface-2 text-muted"
          }`}
        >
          {joined ? "✓ dabei" : free > 0 ? "Beitreten" : "Voll"}
        </button>
      </div>
    </div>
  );
}

export function CrewUp({ eventId, initialCrews }: { eventId: string; initialCrews: Crew[] }) {
  const [tab, setTab] = useState<CrewType>("ride");
  const [crews, setCrews] = useState<Crew[]>(initialCrews);
  const [creating, setCreating] = useState(false);

  const visible = useMemo(() => crews.filter((c) => c.type === tab), [crews, tab]);

  function handleJoin(id: string) {
    setCrews((prev) =>
      prev.map((c) =>
        c.id === id && c.members.length < c.spotsTotal
          ? ({ ...c, members: [...c.members, ME] } as Crew)
          : c,
      ),
    );
  }

  function handleCreate(form: FormData) {
    const note = String(form.get("note") ?? "");
    const spots = Math.max(1, Number(form.get("spots") ?? 1));
    const base = {
      id: `crew-${Date.now()}`,
      eventId,
      host: ME,
      note,
      spotsTotal: spots + 1,
      members: [ME],
    };
    const crew: Crew =
      tab === "ride"
        ? { ...base, type: "ride", origin: String(form.get("detail") ?? "Mein Start"), departure: new Date().toISOString() }
        : { ...base, type: "room", hotel: String(form.get("detail") ?? "Mein Hotel"), nights: 1, costPerPersonEur: Number(form.get("cost") ?? 0) };
    setCrews((prev) => [crew, ...prev]);
    setCreating(false);
  }

  return (
    <section className="mt-6 px-4">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-extrabold">
          Crew<span className="text-pink">Up</span>
        </h2>
        <span className="rounded-full bg-pink/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-pink">
          gemeinsam hin
        </span>
      </div>
      <p className="mt-1 text-xs text-muted">
        Teile die Fahrt oder ein Hotelzimmer mit der Crew – günstiger &amp; mit mehr Vibe.
      </p>

      {/* Tabs */}
      <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-surface p-1">
        {(["ride", "room"] as CrewType[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg py-2 text-sm font-bold transition ${
              tab === t ? "bg-lime text-black" : "text-muted"
            }`}
          >
            {t === "ride" ? "🚗 Mitfahrt" : "🏨 Übernachtung"}
          </button>
        ))}
      </div>

      {/* Liste */}
      <div className="mt-4 space-y-3">
        {visible.length === 0 && (
          <p className="rounded-2xl border border-dashed border-line bg-surface/50 p-6 text-center text-sm text-muted">
            Noch keine {tab === "ride" ? "Mitfahrt" : "Übernachtung"}. Starte die erste Crew!
          </p>
        )}
        {visible.map((c) => (
          <CrewCard key={c.id} crew={c} onJoin={handleJoin} />
        ))}
      </div>

      {/* Crew starten */}
      {creating ? (
        <form
          action={handleCreate}
          className="mt-3 space-y-3 rounded-2xl border border-pink/40 bg-pink/5 p-4"
        >
          <input
            name="detail"
            required
            placeholder={tab === "ride" ? "Abfahrtsort (z. B. Hamburg)" : "Hotelname"}
            className="w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-pink"
          />
          <div className="flex gap-3">
            <input
              name="spots"
              type="number"
              min={1}
              defaultValue={2}
              className="w-24 rounded-lg border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-pink"
            />
            {tab === "room" && (
              <input
                name="cost"
                type="number"
                min={0}
                placeholder="€ p. P."
                className="w-28 rounded-lg border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-pink"
              />
            )}
            <span className="self-center text-xs text-muted">
              {tab === "ride" ? "freie Plätze" : "freie Betten"}
            </span>
          </div>
          <textarea
            name="note"
            rows={2}
            placeholder="Notiz an die Crew…"
            className="w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-pink"
          />
          <div className="flex gap-2">
            <button className="flex-1 rounded-lg bg-pink py-2.5 text-sm font-extrabold text-black active:scale-[0.98]">
              Crew veröffentlichen
            </button>
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="rounded-lg border border-line px-4 text-sm font-semibold text-muted"
            >
              Abbrechen
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setCreating(true)}
          className="mt-3 w-full rounded-xl border border-dashed border-pink/50 py-3.5 text-sm font-bold text-pink transition active:scale-[0.99]"
        >
          + Eigene {tab === "ride" ? "Mitfahrt" : "Übernachtung"} starten
        </button>
      )}
    </section>
  );
}
