import { useParams, useNavigate } from "react-router-dom";
import { ausflugsziele } from "../daten/ausflugsdaten.ts";
import type { Ausflugsziel } from "../typen/ausflugsziel.ts";
import StundenWetterListe from "../komponenten/StundenWetterListe.tsx";

// Detailseite für ein Ausflugsziel, wie skript Modul 04, Abschnitt 6.3
// Die id kommt aus der Adresse, später aufpassen id ist text
function ZielDetail(): React.JSX.Element {
  // useParams holt von der Adresse was in App.tsx mit ":" markiert ist (id)
  const { id } = useParams<{ id: string }>();

  // useNavigate hilt, wenn man über den code auf eine andere Seite will: Buttons (Kompendium 6.3)
  const navigate = useNavigate();

  // Das passende Ausflugsziel suchen, mit find() aus dem skript Modul 02, Array-Methoden
  // find geht die Liste durch und gibt das erste Ziel zurück, bei dem die Bedingung so stimmt
  // Findet es keines, gibt es undefined zurück
  const ziel: Ausflugsziel | undefined = ausflugsziele.find(
    (eintrag) => eintrag.id === Number(id),
  );

  // Kein Ziel gefunden, wie im Kompendium: "Produkt nicht gefunden"
  // "!ziel" heißt: ziel ist nicht vorhanden.
  if (!ziel) return <p>Ausflugsziel nicht gefunden</p>;

  return (
    <section>
      {/* navigate(-1) geht eine Seite zurück, wie der Zurück-Button des Browsers, skript 6.3 */}
      <button onClick={() => navigate(-1)}>Zurück</button>
      <h1>{ziel.name}</h1>
      <p>{ziel.region}</p>
      <p>{ziel.typ}</p>
      <h2>Wetter heute, Stunde für Stunde</h2>
      {/* Eigene Komponente, die das Wetter lädt und anzeigt. Sie bekommt das gefundene Ziel als Prop. */}
      <StundenWetterListe ziel={ziel} />
      {/* Ich soll die Quelle nennen, das ist Bedingung für die freie Nutzung der API von Open-Meteo
        Es soll überall stehen, wo wetter angezeigt wird */}
      <p>
        Wetterdaten: <a href="https://open-meteo.com/">Open-Meteo.com</a>
      </p>
    </section>
  );
}

export default ZielDetail;
