// Schnittstelle zur Ausflugsliste: Liest die JSON-Datei mit allen Regionen und Ausflugszielen ein

import daten from "./ausflugsziele.json";

// Abholen der Typen (Bauplan) die ich in typen/ausflugsziel.ts geschrieben habe
// Das Wort "type" sagt: Das sind nur Baupläne, kein Programmcode.
// Baupläne braucht man nur beim Programmieren, im Browser verschwinden sie wieder.
// Ich muss "type" dazuschreiben, sonst bekomme ich immer einen Fehler
import type { Ausflugsziel, Region } from "../typen/ausflugsziel";

// Die Liste mit allen 120 Ausflugszielen, damit andere Dateien sie verwenden können.
// "as Ausflugsziel[]" damit TS weiß jedes Ziel passt zum Bauplan Ausflugsziel."
// Das ist notwendig, weil TS in der JSON-Datei bei "typ" nur irgendeinen Text sieht und nicht weiß, dort immer nur "indoor" oder "outdoor" ist
export const ausflugsziele = daten.ausflugsziele as Ausflugsziel[];

// Die Liste mit allen 15 Regionen, zum Beispiel für die Auswahl auf der Startseite.
// Hier kein "as" notwendig, weil eine Region nur eine Nummer und einen Namen hat, das erkennt TS in der JSON-Datei ohne extra Anweisung
export const regionen: Region[] = daten.regionen;
