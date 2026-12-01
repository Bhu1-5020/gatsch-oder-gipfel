import type { ReactNode } from "react";
import { useState } from "react";
import ZielKachel from "../komponenten/ZielKachel.tsx";
import { ausflugsziele, regionen } from "../daten/ausflugsdaten.ts";
import useFetch from "../hooks/useFetch.ts";
import type { WetterAntwort } from "../typen/wetter.ts";
import "./Startseite.css"; // CSS reinholen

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

  // ----- Tag-Auswahl -----
  // aus dem Modul 4, Abschnitt3: useState merkt sich, welcher Tag gerade ausgewählt wird vom User
  // tag ist der aktuelle Wert, setTag ist die Funktion, mit der man ihn ändern kann
  // Startwert ist 0, das ist heute (Position 0 in den Wetter-Listen, wue in typen/wetter.ts).
  // Muss wie useFetch vor den if-Abfragen unten stehen, weil es auch ein Hook ist.
  const [tag, setTag] = useState<number>(0);

  // event handle wird aufgerufen, wenn jemand in der Auswahlliste einen anderen Tag nimmt
  // Name mit "handle" am Anfang, wie im Modul 04, Abschnitt 9.2 vorgegeben
  // event.target.value ist immer ein Text (zB "3"), darum wandelt Number() ihn in eine Zahl um.
  const handleTagAendern = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ): void => {
    setTag(Number(event.target.value));
  };

  // ----- Regions-Auswahl -----
  // useState merkt sich, welche Region gerade ausgewählt ist
  // Als Startwert "alle" einstellen, dass am Anfang alle Ziele gezeigt werden
  const [gewaehlteRegion, setGewaehlteRegion] = useState<string>("alle");

  // den event-handler für die Regions-Liste, number() brauche ich hier nicht, weil region eh ein Text ist
  const handleRegionAendern = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ): void => {
    setGewaehlteRegion(event.target.value);
  };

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
  // const tag = 0;

  // Die Einträge für die Tag-Auswahl bauen, einen pro Vorhersage-Tag.
  // Die Tage (zB "2026-11-29") stehen in daily.time und sind immer gleich für jedes Ausflugsziel,
  // deshalb gleich vom ersten Ziel nehmen (Position 0).
  // getDay() gibt mir den Wochentag als Zahl zurück: 0 = Sonntag, bis 6 = Samstag
  // Mit dieser Zahl hole ich den Namen aus der Liste wochentage.
  const wochentage = [
    "Sonntag",
    "Montag",
    "Dienstag",
    "Mittwoch",
    "Donnerstag",
    "Freitag",
    "Samstag",
  ];
  const tagOptionen: ReactNode[] = [];
  for (let i = 0; i < wetter.daten[0].daily.time.length; i++) {
    const datum = new Date(wetter.daten[0].daily.time[i]);
    let beschriftung = wochentage[datum.getDay()];
    if (i === 0) {
      beschriftung = "Heute";
    }
    if (i === 1) {
      beschriftung = "Morgen";
    }
    tagOptionen.push(
      // key: das Datum nehmen, weil es eindeutig ist
      // Aus dem Skript: Nie die Position i als key nehmen Modul 04, Abschnitt 2.2
      // value: die Position i, weil ich damit in den Wetter-Listen nachschaue
      <option key={wetter.daten[0].daily.time[i]} value={i}>
        {beschriftung}
      </option>,
    );
  }
  // Die Einträge für die Regions-Auswahl erstellen, insgesamt 15 Stück, aus ausflugsdaten.ts
  const regionOptionen: ReactNode[] = [];
  for (let i = 0; i < regionen.length; i++) {
    regionOptionen.push(
      // key: die id der Region, weil sie eindeutig ist
      <option key={regionen[i].id} value={regionen[i].name}>
        {regionen[i].name}
      </option>,
    );
  }
  const kacheln: ReactNode[] = [];
  // Hier brauchen wir die Position i als index, weil Open-Meteo die Antworten in derselben Reihenfolge schickt
  // wie unsere Koordinaten: Antwort Nr. i gehört zu Ziel Nr. i, darum die for-Schleife
  for (let i = 0; i < ausflugsziele.length; i++) {
    if (
      gewaehlteRegion === "alle" ||
      ausflugsziele[i].region === gewaehlteRegion
    ) {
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
    } // Ende vom if
  } // Ende vom for

  return (
    <section>
      <h1>Wo ist es jetzt gerade schön?</h1>
      {/* Es ist eine kontrollierte Auswahlliste wie im Skript Modul 04, Abschnitt 5.1:
        value={tag} zeigt immer den Wert aus dem State, onChange meldet die Änderungen
        label mit htmlFor="tag" gehört zur Liste mit id="tag". Auf den Text klicken wählt die Liste aus. */}
      <label htmlFor="tag">Tag: </label>
      <select id="tag" value={tag} onChange={handleTagAendern}>
        {tagOptionen}
      </select>
      {/* Zweite kontrollierte Auswahlliste, gleich gebaut wie die Tag-Auswahl.
          Der erste Eintrag "Alle Regionen" steht fix hier, die 15 Regionen kommen aus regionOptionen. */}
      <label htmlFor="region"> Region: </label>
      <select
        id="region"
        value={gewaehlteRegion}
        onChange={handleRegionAendern}
      >
        <option value="alle">Alle Regionen</option>
        {regionOptionen}
      </select>
      {/* className statt class wie in HTML - Skript Modul 04, 2.1. Wie die Liste aussieht, kommt von Startseite.css. */}
      <ul className="startseite-kacheln">{kacheln}</ul>
      {/* Muss ich laut Lizenz von Open-Meteo (CC BY 4.0) machen: Quelle nennen, wie in typen/wetter.ts.
          Hier ein normales <a>, weil es eine fremde Webseite ist. Link ist nur für Seiten innerhalb unserer App. */}
      <p>
        Wetterdaten: <a href="https://open-meteo.com/">Open-Meteo.com</a>
      </p>
    </section>
  );
}

export default Startseite;
