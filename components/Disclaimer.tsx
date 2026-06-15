export function Disclaimer() {
  return (
    <footer className="mx-auto mt-10 w-full max-w-md border-t border-line px-4 py-8 text-[11px] leading-relaxed text-muted">
      <p className="font-semibold text-white/80">CueUp</p>
      <p className="mt-2">
        CueUp ist eine unabhängige Plattform für die Dance-Fitness-Community und
        steht in keinerlei Verbindung zu, ist nicht autorisiert, gesponsert oder
        anderweitig mit Zumba Fitness, LLC oder anderen Marken- bzw.
        Programminhabern affiliiert. Alle genannten Marken-, Produkt- und
        Programmnamen (z. B. „Zumba®“, „STRONG Nation®“) sind Eigentum ihrer
        jeweiligen Inhaber. Die Nennung dient ausschließlich der beschreibenden
        Kennzeichnung gebraucht angebotener Originalware durch die jeweiligen
        Verkäufer (nominative Markennennung).
      </p>
      <p className="mt-2">
        CueUp ist ein Vermittlungs-Marktplatz: Verträge über angebotene Artikel
        kommen ausschließlich zwischen den jeweiligen Nutzern zustande. Verkäufer
        sichern zu, ausschließlich echte, rechtmäßig erworbene Originalware
        anzubieten; das Anbieten von Fälschungen ist untersagt.
      </p>
      <p className="mt-3 text-muted/70">
        © {new Date().getFullYear()} CueUp. Alle Rechte vorbehalten.
      </p>
    </footer>
  );
}
