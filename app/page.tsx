import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-black tracking-tight">
        Cue<span className="text-lime">Up</span>
      </h1>
      <p className="text-sm text-muted">
        Events &amp; Style-Market der Dance-Community. Mock-Demo – wische dich durch:
      </p>
      <div className="flex w-full flex-col gap-3">
        <Link
          href="/fan"
          className="rounded-xl bg-lime px-6 py-3.5 font-extrabold text-black transition active:scale-[0.98]"
        >
          👤 Meine Sicht (Fan-Demo)
        </Link>
        <Link
          href="/events"
          className="rounded-xl border border-line px-6 py-3.5 font-extrabold transition active:scale-[0.98]"
        >
          🎟️ Events &amp; CrewUp
        </Link>
        <Link
          href="/market"
          className="rounded-xl border border-pink/50 px-6 py-3.5 font-extrabold text-pink transition active:scale-[0.98]"
        >
          🛍️ Style-Market (First Cue)
        </Link>
      </div>
      <p className="text-[11px] text-muted/70">
        Alles Dummy-Daten – nur als Eindruck von Look &amp; Funktion.
      </p>
    </main>
  );
}
