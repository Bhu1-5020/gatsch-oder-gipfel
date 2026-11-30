// ===== Infos zur Wetter-Schnittstelle (Open-Meteo), Stand 29.11.2026 =====
//
// Adresse: https://api.open-meteo.com/v1/forecast
// api braucht keinen Schlüssel und auch keine Anmeldung.
//
// Laut den Nutzungsbedingungen (https://open-meteo.com/en/terms) ist die kostenlose Nutzung für meinen nicht-kommerziellen Zweck erlaubt.
// Bedingung: die Lizenz CC BY 4.0. Die verlangt, dass die Quelle genannt wird.
// Deshalb muss in der WEb-app sichtbar stehen: "Wetterdaten: Open-Meteo.com"
//
// Wettermodell: models=geosphere_seamless (GeoSphere Austria)
// Die ersten 2,5 Tage kommen aus einem sehr genauen Modell mit 1-km-Raster (C-LAEF).
// Danach ergänzt Open-Meteo mit dem europäischen Modell ECMWF, bis zu 15 Tage.
// Darum gibt es auch für Samstag und Sonntag Werte.
//
// Grenzen der kostenlosen Nutzung:
// - weniger als 10.000 Abfragen pro Tag, 5.000 pro Stunde, 600 pro Minute
// - Mehrere Orte gehen in EINER Anfrage (bis 1000), Koordinaten mit Komma getrennt: latitude=48.2,47.7&longitude=16.37,15.78
// - Vermutlich zählt jeder Ort als eigene Abfrage. 120 Ziele = 120 Abfragen pro Laden. Wir werden sehen...
// - Ist die Grenze erreicht, schickt Open-Meteo eine Fehlermeldung. Die App zeigt dann den Fehler-Zustand an. Nach einer Weile geht es wieder.
// =========================================================================

// Bauplan für die Wetterdaten pro Tag, so wie Open-Meteo sie unter "daily" schickt.
// Die Feldnamen sind englisch und mit Unterstrich, weil sie genau so in der Antwort von Open-Meteo stehen.
// Ich benenne sie mal nicht um (z. B. in "temperatur") weil TS die Werte sonst in der Antwort nicht mehr findet.
// Jedes Feld ist eine Liste: Position 0 = heute, Position 1 = morgen, usw.
export interface TagesWetter {
  time: string[]; // Datum, z. B. "2026-11-29"
  weather_code: number[]; // Zahl für die Wetterlage, z. B. 0 = klar, 61 = Regen, noch genauer checken!!!
  temperature_2m_max: number[]; // höchste Temperatur des Tages in Grad Celsius
  precipitation_sum: number[]; // Niederschlag für den ganzen Tag in Millimeter
}

// Bauplan für die Antwort von Open-Meteo für EIN spezielles Ausflugsziel.
// Die Antwort der API hätte noch mehr info, ich beschreibe mal nur was ich brauche, aber Höhe wäre noch interessant für später
// Bei mehreren Orten schickt Open-Meteo eine Liste davon, in derselben Reihenfolge wie die Koordinaten.
// Der Typ dafür ist dann WetterAntwort[] (eckige Klammern = "eine Liste davon").
export interface WetterAntwort {
  daily: TagesWetter;
}
// Bauplan für die Wetterdaten pro Stunde, so wie sie die Open-Meteo API unter "hourly" schickt
// Gleich machen wie bei TagesWetter: Jedes Feld ist eine Liste, und die Werte an derselben Position gehören zur selben Stunde.
export interface StundenWetter {
  time: string[]; // Uhrzeit, kommt so von API "2026-12-02T14:00"
  weather_code: number[]; // Zahlencode für die Wetterlage in dieser Stunde, 0 = klar usw.
  temperature_2m: number[]; // Temperatur zu dieser Stunde in Grad Celsius
  precipitation: number[]; // Niederschlag in dieser Stunde in mm
}

// Bauplan für die Antwort von api mit stündlichen Daten für ein einziges Ausflugsziel
// Weil nur ein Ort abgefragt wird, kommt diesmal keine Liste zurück, sondern eine einzelne Antwort
// Deshalb später bei useFetch<StundenWetterAntwort> aufpassen: keine eckige Klammern
export interface StundenWetterAntwort {
  hourly: StundenWetter;
}
