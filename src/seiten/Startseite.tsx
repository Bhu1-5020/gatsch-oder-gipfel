import type { ReactNode } from "react";
import ZielKachel from "../komponenten/ZielKachel.tsx";
import { ausflugsziele } from "../daten/ausflugsdaten.ts";

// Übersicht: Später kommt hier Tag, Regions und indoor / outdoor als Auswahl rein,
// und die Ausflugsziele mit Wetter (Wetter-Teil, mache ich, Martin)
function Startseite() {
  // Leere Liste, in die wir dann die Kacheln reinlegen. ReactNode[] heißt: eine Liste von Dingen, die React anzeigen kann, z. B. HTML-Elemente.
  const kacheln: ReactNode[] = [];

  // Für jedes der 120 Ausflugsziele eine Kachel erstellen und in die Liste legen.

  for (const ziel of ausflugsziele) {
    kacheln.push(
      // Warnung in der Browser-KOnsole weil kein key: React braucht bei Listen für jeden Eintrag eine eindeutige Nummer, weil es sonst beim Neu-Anzeigen nicht weiß, welcher Eintrag welcher ist.

      <li key={ziel.id}>
        <ZielKachel ziel={ziel} />
      </li>,
    );
  }

  return (
    <section>
      <h1>Wo ist es jetzt gerade schön?</h1>
      {/* Die fertige Liste mit allen Kacheln anzeigen */}
      <ul>{kacheln}</ul>
    </section>
  );
}

export default Startseite;
