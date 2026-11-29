// Wiederverwendbarer Hook zum Laden von Daten aus dem Internet, wie man das genau macht steht in Kompendium Modul 04, Abschnitt 8.1
import { useState, useEffect } from "react";

// Bauplan für das, was der Hook zurückgibt.
// <T> ist ein Platzhalter für "die Art der Daten", übernommen aus Kompendium Modul 02, Generics
// Erst beim Verwenden wird festgelegt, was T ist, z. B. useFetch<WetterAntwort[]>(...).
interface UseFetchErgebnis<T> {
  daten: T | null; // die geladenen Daten, oder null wenn noch nichts da ist
  isLaden: boolean; // ist true, solange geladen wird
  fehler: string | null; // Fehlermeldung, oder null wenn alles geklappt hat
  neuLaden: () => void; // Funktion, mit der man das Laden nochmal starten kann
}

function useFetch<T>(url: string): UseFetchErgebnis<T> {
  // Die drei Zustände beim Laden: Daten, lädt gerade, Fehler (Kompendium Modul 04, Abschnitt 4.4)
  const [daten, setDaten] = useState<T | null>(null);
  const [isLaden, setIsLaden] = useState<boolean>(true);
  const [fehler, setFehler] = useState<string | null>(null);
  // Zähler nur für "neu laden": Jede Erhöhung startet das Laden nochmal, weil zaehler unten im Abhängigkeits-Array von useEffect steht.
  const [zaehler, setZaehler] = useState<number>(0);

  // useEffect: Hier passiert das Laden, und zwar erst nach dem Anzeigen der Seite.
  // Nicht direkt in der Funktion, weil React Komponenten öfter neu anzeigt und dann jedes Mal neu geladen würde (Kompendium Modul 04, Abschnitt 4.1).
  useEffect(() => {
    // Merker, ob die Seite inzwischen verlassen wurde (z. B. Klick auf eine Kachel, während noch geladen wird).
    // Dann darf ich die Ergebnisse nicht mehr eintragen, weil es die Seite schon nicht mehr gibt.
    let abgebrochen = false; // Verhindert State-Update

    // Eigene async-Funktion innerhalb von useEffect, weil useEffect selbst nicht async sein darf
    // (Kompendium Modul 04, Abschnitt 4.4).
    const laden = async (): Promise<void> => {
      setIsLaden(true);
      setFehler(null);

      try {
        const antwort = await fetch(url);
        // fetch meldet Fehler wie 404 oder 500 nicht von selbst, darum muss man es selbst prüfen
        // (Kompendium Modul 03, Abschnitt 4.2). Auch "zu viele Abfragen" wenn die API streikt wird hier landen
        if (!antwort.ok) {
          // Die schrägen Anführungszeichen `...` bauen Text mit einem Wert darin, gleich wie "HTTP Fehler: " + antwort.status
          throw new Error(`HTTP Fehler: ${antwort.status}`);
        }
        const ergebnis: T = await antwort.json();

        if (!abgebrochen) {
          setDaten(ergebnis);
        }
      } catch (err) {
        if (!abgebrochen) {
          // "? :" heißt "wenn, dann, sonst": wenn err ein echter Fehler ist,
          // dann nimm seine Meldung, sonst einfach "Fehler"
          setFehler(err instanceof Error ? err.message : "Fehler");
        }
      } finally {
        // finally läuft immer, egal ob Erfolg oder Fehler: Das Laden ist jedenfalls vorbei.
        if (!abgebrochen) {
          setIsLaden(false);
        }
      }
    };

    laden();

    // Aufräumen: Diese Funktion ruft React auf, wenn die Seite verlassen wird.
    return () => {
      abgebrochen = true; // Cleanup bei Unmount
    };
    // Abhängigkeits-Array: Das Laden startet neu, wenn sich die Adresse (url) ändert,
    // z. B. später durch einen Filter, oder wenn "neu laden" den zaehler erhöht.
  }, [url, zaehler]);

  // neuLaden erhöht den Zähler um 1. Dadurch startet useEffect das Laden nochmal.
  // Die Form "z => z + 1" heißt: nimm den aktuellen Wert z und mach z + 1 daraus (Kompendium Modul 04, Abschnitt 3.2).
  const neuLaden = (): void => setZaehler((z) => z + 1);

  return { daten, isLaden, fehler, neuLaden };
}

export default useFetch;
