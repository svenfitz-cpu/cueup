# CueUp

Eigenständige Plattform für die Dance-Fitness-Community: **Events (Masterclasses)** +
**Style-Market** (Sekundärmarkt für seltene Neon-Dance-Wear). Komplett unabhängig von
sailoo.eu.

## Starten

```bash
npm install
npm run dev
```

Dann öffnen:

- `http://localhost:3000` – Startseite
- `http://localhost:3000/market/rare-001` – **Produkt-Detailseite** (Kern-Demo)

## First-Cue-Demo

Oben rechts auf der Detailseite kann zwischen **Free-User** und **First Cue (Premium)**
umgeschaltet werden, um beide Zustände zu sehen:

- **Free-User** im Vorab-Fenster: Bild unscharf, Preis verschleiert, Kauf gesperrt,
  laufender Countdown + Upsell.
- **First Cue**: sofortiger Vorabzugriff inkl. „Sofort kaufen“.
- Nach Ablauf des Fensters (15 Min): für alle freigeschaltet.

## Tech-Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first Theme in `app/globals.css`)
- Empfohlenes Deployment: Vercel (Edge) · DB später Firestore oder Supabase

## ⚠️ Rechtlicher Hinweis

Der Footer-Disclaimer (`components/Disclaimer.tsx`) reduziert das Risiko rund um die
**Affiliations-/Endorsement-Frage**, ersetzt aber keine anwaltliche Prüfung. Vor dem
Live-Gang sollte ein Fachanwalt für Marken-/IT-Recht Geschäftsmodell, Markennutzung
und AGB prüfen. Details siehe Antwort im Chat.
