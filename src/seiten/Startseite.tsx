import type { ReactNode } from "react";
import ZielKachel from "../komponenten/ZielKachel.tsx";
import { ausflugsziele } from "../daten/ausflugsdaten.ts";
import useFetch from "../hooks/useFetch.ts";
import type { WetterAntwort } from "../typen/wetter.ts";

// Übersicht: Später kommt hier Tag, Regions und indoor / outdoor als Auswahl rein,
// und die Ausflugsziele mit Wetter (Wetter-Teil, mache ich, Martin)
function Startseite(): React.JSX.Element {
  // ----- Zuerst Adresse für die Wetter-Abfrage zusammenbauen -----
  // Open-Meteo API will alle Breitengrade und alle Längengrade immer mit Komma getrennt,
  // darum zusammensammeln aller Breitengrade und alle Längengrade in zwei Listen.
  const breitengrade: number[] = [];
  const laengengrade: number[] = [];
  for (const ziel of ausflugsziele) {
    breitengrade.push(ziel.breitengrad);
    laengengrade.push(ziel.laengengrad);
  }

  // join(",") packt alle Werte einer Liste zu einem Text zusammen, mit Komma dazwischen.
  // Die restlichen Teile sind wie bei meinem Test früher direkt im Browser
  const adresse =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" +
    breitengrade.join(",") +
    "&longitude=" +
    laengengrade.join(",") +
    "&daily=weather_code,temperature_2m_max,precipitation_sum" +
    "&timezone=Europe/Vienna" +
    "&forecast_days=7" +
    "&models=geosphere_seamless";

  // ----- Dann laden mit dem Hook -----
  // <WetterAntwort[]> sagt dem Hook: Es kommt eine Liste von Wetter-Antworten zurück, eine pro Ziel.
  // Der Hook soll vor den if-Abfragen unten stehen, weil Hooks nicht in einem if
  // oder in einer Schleife aufgerufen werden dürfen (steht so im Kompendium Modul 04, Abschnitt 9.2).
  const wetter = useFetch<WetterAntwort[]>(adresse);

  // ----- Die drei Zustände anzeigen (wie im Kompendium Modul 04, Abschnitt 4.4) -----

  // Zustand "lädt": Die Antwort von Open-Meteo API ist noch nicht da.
  if (wetter.isLaden) {
    return <p>Wetter wird geladen …</p>;
  }

  // Zustand "Fehler": z. B. kein Internet, falsche Adresse oder AP Abfrage-Grenze überschritten.
  if (wetter.fehler !== null) {
    return (
      <section>
        <p>Das Wetter konnte nicht geladen werden: {wetter.fehler}</p>
        {/* neuLaden kommt aus Hook und startet das Laden nochmal */}
        <button onClick={wetter.neuLaden}>Nochmal versuchen</button>
      </section>
    );
  }

  // Zur Sicherheit für TS: Wenn nicht mehr geladen wird und kein Fehler da ist,
  // sind die Daten da. TS weiß das aber nicht sicher, weil daten laut Bauplan auch null sein darf.
  // Nach dieser Prüfung ist TS sicher, dass wetter.daten eine Liste ist.
  if (wetter.daten === null) {
    return <p>Keine Wetterdaten vorhanden.</p>;
  }

  // Zustand "Erfolg": Die Wetterdaten sind da.
  // Welcher Tag angezeigt wird: Position 0 = heute (aus typen/wetter.ts).
  // Später wird dieser Wert aus der Tag-Auswahl kommen
  const tag = 0;

  const kacheln: ReactNode[] = [];
  // Hier brauchen wir die Position i als index, weil Open-Meteo die Antworten in derselben Reihenfolge schickt
  // wie unsere Koordinaten: Antwort Nr. i gehört zu Ziel Nr. i, darum die for-Schleife
  for (let i = 0; i < ausflugsziele.length; i++) {
    kacheln.push(
      // key: React braucht bei Listen für jeden Eintrag eine eindeutige Nummer,
      // weil es sonst später nicht weiß, welcher Eintrag welcher ist.
      <li key={ausflugsziele[i].id}>
        <ZielKachel
          ziel={ausflugsziele[i]}
          temperatur={wetter.daten[i].daily.temperature_2m_max[tag]}
          niederschlag={wetter.daten[i].daily.precipitation_sum[tag]}
          wetterCode={wetter.daten[i].daily.weather_code[tag]}
        />
      </li>,
    );
  }

  return (
    <section>
      <h1>Wo ist es jetzt gerade schön?</h1>
      <ul>{kacheln}</ul>
      {/* Muss ich laut Lizenz von Open-Meteo (CC BY 4.0) machen: Quelle nennen, wie in typen/wetter.ts.
          Hier ein normales <a>, weil es eine fremde Webseite ist. Link ist nur für Seiten innerhalb unserer App. */}
      <p>
        Wetterdaten: <a href="https://open-meteo.com/">Open-Meteo.com</a>
      </p>
    </section>
  );
}

export default Startseite;
