// Die Wetter API von open-meteo schickt die Wetterlage als Zahlencode nach einem internationalen Standard (WMO-Code)
// Alle Codes stehen in der Open-Meteo-Dokumentation: https://open-meteo.com/en/docs bei "WMO Weather interpretation codes"
// Bei Tageswerten schickt die API das schlechteste Wetter des Tages.
// Für die Website muss ich das zusammenfassen (es sind zu viele Codes) und in verständliche Wetterbeschreibungen übersetzen
// Das mache ich mit der funktion wetterCodeAlsText
// ": string" nach der Klammer ist der Rückgabetyp: Die Funktion gibt einen Text zurück
export function wetterCodeAlsText(code: number): string {
  // die API codes für bewölkt
  if (code === 0) {
    return "Klarer Himmel";
  }
  if (code === 1) {
    return "Überwiegend klar";
  }
  if (code === 2) {
    return "Teilweise bewölkt";
  }
  if (code === 3) {
    return "Bedeckt";
  }

  // die API codes fürNebel
  if (code === 45) {
    return "Nebel";
  }
  if (code === 48) {
    return "Nebel mit Raureif";
  }

  // die API codes für Nieselregen
  if (code === 51) {
    return "Leichter Nieselregen";
  }
  if (code === 53) {
    return "Mäßiger Nieselregen";
  }
  if (code === 55) {
    return "Dichter Nieselregen";
  }
  if (code === 56) {
    return "Leichter gefrierender Nieselregen";
  }
  if (code === 57) {
    return "Dichter gefrierender Nieselregen";
  }

  // die API codes für Regen
  if (code === 61) {
    return "Leichter Regen";
  }
  if (code === 63) {
    return "Mäßiger Regen";
  }
  if (code === 65) {
    return "Starker Regen";
  }
  if (code === 66) {
    return "Leichter gefrierender Regen";
  }
  if (code === 67) {
    return "Starker gefrierender Regen";
  }

  // die API codes für Schnee
  if (code === 71) {
    return "Leichter Schneefall";
  }
  if (code === 73) {
    return "Mäßiger Schneefall";
  }
  if (code === 75) {
    return "Starker Schneefall";
  }
  if (code === 77) {
    return "Schneegriesel";
  }

  // die API codes für Schauer
  if (code === 80) {
    return "Leichte Regenschauer";
  }
  if (code === 81) {
    return "Mäßige Regenschauer";
  }
  if (code === 82) {
    return "Heftige Regenschauer";
  }
  if (code === 85) {
    return "Leichte Schneeschauer";
  }
  if (code === 86) {
    return "Starke Schneeschauer";
  }

  // die API codes für Gewitter

  if (code === 95) {
    return "Gewitter";
  }
  if (code === 96) {
    return "Gewitter mit leichtem Hagel";
  }
  if (code === 97) {
    return "Starkes Gewitter";
  }
  if (code === 99) {
    return "Gewitter mit starkem Hagel";
  }

  // Zur Vorsicht, falls die API mal einen Code schickt, der nicht in der Liste stand
  return "Unbekannt";
}
