// Später noch aufpassen: Erlaubte Werte für das Feld "typ": nur "indoor" oder "outdoor".
// Regel: Ein anderer Text ist ein Fehler, weil der Filter auf der Startseite
// es sind 2 Fälle zu unterscheiden: Schlechtwetter = indoor

export type ZielTyp = "indoor" | "outdoor";

// Deklarieren des Objekts Ausflugsziel mit "interface", export: damit kann mein Kollege das auch übernehmen
// Wichtig für später: Die Feldnamen müssen genau so heißen wie in der JSON-Datei mit den gesammelten Ausflugszielen

export interface Ausflugsziel {
  id: number; // eindeutige Nummer, (kleinbuchstaben nehmen, keine abstände)
  name: string;
  region: string; // Name der Region, z. B. "Wachau"
  typ: ZielTyp;
  breitengrad: number; // für Open-Meteo Schnittstelle, damit wir das Wetter genau vom Zielort bekommen
  laengengrad: number;
}

// Bauplan für eine Region (packen wir dann so auf die Startseite und die Aufsflugsziel-Liste).
export interface Region {
  id: number;
  name: string;
}
