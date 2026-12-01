// Link ist das <a href="..."> von React. Man schreibt ihn fast gleich,
// nur heißt es "to" statt "href". In einer App mit React Router nimmt man für Links immer Link (genauso wie NavLink in Navigation.tsx).
//
import { Link } from "react-router-dom";
import { wetterCodeAlsText } from "../utils/wetterText.ts";
import "./ZielKachel.css"; // CSS-Datei reinholen, so wie index.css in main.tsx

// Nur der Bauplan für ein Ausflugsziel. Damit prüft TS beim Tippen,
// ob wir die Felder richtig schreiben, z. B. "region" und nicht aus Versehen "regoin"
import type { Ausflugsziel } from "../typen/ausflugsziel.ts";

// Anleitung (Bauplan) für das, was die Kachel von außen bekommt (nennt sich Props)
// Die Kachel bekommt genau ein einziges Ausflugsziel und soll das anzeigen
// Vorteil: Vergisst man beim Verwenden der Kachel das Ziel, meldet TS sofort einen Fehler
interface ZielKachelProps {
  ziel: Ausflugsziel;
  // Die Kachel bekommt die fertigen Zahlen für einen TAg
  // Welcher Tag gewählt ist, entscheidet die Startseite (die Kachel weiß das nicht)
  temperatur: number; // höchste Temperatur des Tages in Grad Celsius
  niederschlag: number; // Niederschlag am ganzen Tag in mm
  wetterCode: number; // Zahl für die Wetterlage (WMO-Code), wird dann später in Text übersetzt
}
function ZielKachel(props: ZielKachelProps): React.JSX.Element {
  // Adresse der Detailseite zusammenbauen, z. B. "/ziel/58". props.ziel.id heißt aus den props das ziel nehmen, und davon die id.
  // Die Nummer muss in die Adresse, weil die Detailseite dann daran erkennt, welches Ziel sie anzeigen soll (siehe auch Route "/ziel/:id" in App.tsx)
  const adresse = "/ziel/" + props.ziel.id;

  // Ab hier steht, was angezeigt wird. Alles in geschwungenen Klammern { } ist ein Wert aus dem Code, alles andere ist normales HTML.
  // <article> statt <div>, weil die Kachel ein abgeschlossener Inhalt ist
  // className="zielkachel" ist das class="..." aus HTML (in React heißt es className, Kompendium Modul 04, 2.1).
  // Wie die Kachel aussieht, steht in ZielKachel.css.
  return (
    <article className="zielkachel">
      {/* auf h2 ändern, weil die Seite schon eine h1-Überschrift hat. Richtige Überschriften-Struktur ist wichtig */}
      <h2>
        <Link to={adresse}>{props.ziel.name}</Link>
      </h2>
      <p>{props.ziel.region}</p>
      <p>{props.ziel.typ}</p>
      <p>Wetter: {wetterCodeAlsText(props.wetterCode)}</p>
      <p>Höchsttemperatur: {props.temperatur} °C</p>
      <p>Niederschlag: {props.niederschlag} mm</p>
    </article>
  );
}

// ZielKachel auch für andere Dateien verwendbar machen!
// "default", weil die Kachel die Hauptsache dieser Datei ist. Beim Holen schreibt man sie daher ohne { }.
export default ZielKachel;
