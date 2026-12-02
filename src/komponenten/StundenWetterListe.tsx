import type { ReactNode } from "react";
import useFetch from "../hooks/useFetch.ts";
import { wetterCodeAlsText } from "../utils/wetterText.ts";
import type { Ausflugsziel } from "../typen/ausflugsziel.ts";
import type { StundenWetterAntwort } from "../typen/wetter.ts";
import "./StundenWetterListe.css";

// Zeigt das Wetter von heute Stunde für Stunde für EIN Ausflugsziel (auf der Detailseite).
// Eigene Komponente, weil useFetch als Hook ganz oben stehen muss, vor jedem if
// (Kompendium Modul 04, 9.2, Regel 1). In ZielDetail steht aber vorher schon "if (!ziel) return …",
// und erst danach kennen wir die Koordinaten. Diese Komponente bekommt das gefundene Ziel als Prop.
interface StundenWetterListeProps {
  ziel: Ausflugsziel;
}

function StundenWetterListe(props: StundenWetterListeProps): React.JSX.Element {
  // Adresse für EIN Ziel: nur seine Koordinaten, "hourly" statt "daily", forecast_days=1 = nur heute.
  // Gleich aufgebaut wie die Adresse auf der Startseite (Infos dazu in typen/wetter.ts).
  const adresse =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" +
    props.ziel.breitengrad +
    "&longitude=" +
    props.ziel.laengengrad +
    "&hourly=weather_code,temperature_2m,precipitation" +
    "&timezone=Europe/Vienna" +
    "&forecast_days=1" +
    "&models=geosphere_seamless";

  // Ohne eckige Klammern, weil bei einem Ort nur EINE Antwort kommt (siehe typen/wetter.ts).
  const wetter = useFetch<StundenWetterAntwort>(adresse);

  // Die drei Zustände, Schreibweise wie im Kompendium (Modul 04, 8.1, "Verwendung in einer Komponente").
  // "!wetter.daten" heißt: keine Daten vorhanden. Ab dieser Zeile weiß TypeScript, dass die Daten da sind.
  if (wetter.isLaden) return <p>Wetter wird geladen …</p>;
  if (wetter.fehler)
    return <p>Das Wetter konnte nicht geladen werden: {wetter.fehler}</p>;
  if (!wetter.daten) return <p>Keine Wetterdaten vorhanden.</p>;

  // Eine Tabellenzeile pro Stunde.
  // for-Schleife mit Position i wie auf der Startseite, weil die Werte einer Stunde in mehreren
  // Listen an derselben Position stehen. (Das Kompendium zeigt map nur ohne Position.)
  const zeilen: ReactNode[] = [];
  for (let i = 0; i < wetter.daten.hourly.time.length; i++) {
    zeilen.push(
      // key: die Uhrzeit, weil sie eindeutig ist
      <tr key={wetter.daten.hourly.time[i]}>
        {/* slice(11, 16) schneidet aus "2026-11-30T14:00" nur "14:00" heraus (Zeichen 11 bis 15).
            Nicht aus dem Kompendium, aber die einfachste Art, nur die Uhrzeit zu zeigen. */}
        <td>{wetter.daten.hourly.time[i].slice(11, 16)}</td>
        <td>{wetterCodeAlsText(wetter.daten.hourly.weather_code[i])}</td>
        <td>{wetter.daten.hourly.temperature_2m[i]} °C</td>
        <td>{wetter.daten.hourly.precipitation[i]} mm</td>
      </tr>,
    );
  }

  // Eine Tabelle, weil die Daten Zeilen (Stunden) und Spalten (Werte) haben.
  // <th> sind die Spaltenüberschriften. Screenreader lesen sie bei jeder Zelle mit vor.
  return (
    <table className="stundenwetterliste">
      <thead>
        <tr>
          <th>Uhrzeit</th>
          <th>Wetter</th>
          <th>Temperatur</th>
          <th>Niederschlag</th>
        </tr>
      </thead>
      <tbody>{zeilen}</tbody>
    </table>
  );
}

export default StundenWetterListe;
