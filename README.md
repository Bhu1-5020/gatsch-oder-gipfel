# Gatsch oder Gipfel?

Ausflugswetter für Wien und Niederösterreich

Gruppenprojekt für ESA 2 im Kurs SED502 Front-End Development (FernFH), Wintersemester 2026.

Gruppe: Bhuwan Thapa, Martin Gölles

## Projektbeschreibung

Die App hilft dabei, je nach Wetter ein passendes Ausflugsziel zu finden. Es gibt 120 Ziele in 15 Regionen in Wien und Niederösterreich, sowohl draußen als auch drinnen.

Die App hat drei Seiten:

1. Startseite: Wetterübersicht für heute und die nächsten sechs Tage, filterbar nach Tag und Region.
2. Ziel-Detail: Wetter am jeweiligen Ausflugsziel für heute, Stunde für Stunde.
3. KI-Ausflugsassistent: Die Google Gemini API analysiert Benutzerpräferenzen, Wetterdaten und Ausflugsziele, um passende Ausflugsempfehlungen mit kurzer Begründung zu erstellen

Gedacht ist die App für Menschen, die von Wien aus einen Tagesausflug planen, egal ob Familien oder Wandergruppen.

## Installation

Voraussetzungen: Node.js (aktuelle LTS-Version, https://nodejs.org/) und Git

Im Terminal folgende Befehle ausführen:

```bash
git clone https://github.com/Bhu1-5020/gatsch-oder-gipfel.git
cd gatsch-oder-gipfel
npm install
npm run dev
```

Danach die im Terminal angezeigte Adresse im Browser öffnen (meist http://localhost:5173).

Für die Wetterdaten braucht man keinen API-Schlüssel. Für den KI-Assistenten muss im Projektordner eine `.env`-Datei mit einem eigenen API-Schlüssel angelegt werden.

Für den KI-Assistenten wird ein eigener Google Gemini API-Schlüssel benötigt.

Im Projektordner eine `.env`-Datei anlegen:

VITE_GEMINI_API_KEY=DEIN_API_SCHLÜSSEL

Der API-Schlüssel kann über Google AI Studio erstellt werden.
Als KI-Modell wird `gemini-3.1-flash-lite` verwendet.

## Verwendete Technologien und APIs

- React 19 mit TypeScript für die Oberfläche
- Vite 8 als Entwicklungsserver und für den Build
- React Router 7 (`react-router-dom`) für die drei Seiten `/`, `/ziel/:id` und `/assistent`
- Open-Meteo Forecast API (https://open-meteo.com/) für tägliche und stündliche Wetterdaten
- Wettermodell `geosphere_seamless` von GeoSphere Austria (1-km-Raster für die ersten 2,5 Tage, danach ergänzt durch ECMWF)
- Eigene JSON-Datei mit Ausflugszielen und Koordinaten

## Zur Wetter-API von Open-Meteo

- Kostenlos und ohne API-Schlüssel für nicht-kommerzielle Nutzung wenn Quelle der Wetter-Daten angegeben wird
- Limits: 600 Abfragen pro Minute, 5.000 pro Stunde und 10.000 pro Tag. Wenn man die Startseite mit allen 120 Zielen öfter lädt, zB wenn man zwischen Start- und Ausflugsdetailseite hin und her springt, dann sind die 600 Abfragen pro Minute recht schnell aufgebraucht.
- Wenn man also ein paar Mal wechselt zwischen Start- und Detailseite kommt bald der HTTP-Fehler 429. Etwa eine Minute warten und auf „Nochmal versuchen“ klicken.

## Aufgabenverteilung

### Martin Gölles (GitHub: MG999mx) - Wetter-Teil

- Projektidee (gemeinsam mit Bhuwan), Zielgruppe und Recherche der 120 Ausflugsziele mit Koordinaten
- Routing und Navigation
- Startseite mit Wetterdaten, Tag- und Regionsauswahl und die Kacheln dazu
- Custom Hook `useFetch` und Übersetzung der Wetter-Codes
- Detailseite mit stündlichem Wetter und rudimentäre Behübschung mit CSS für Kacheln und Tabelle
- README: Projektbeschreibung, Technologien, Installation, Wetter-API, eigener KI-Einsatz und Abweichungen vom Kompendium

### Bhuwan Thapa (GitHub: Bhu1-5020) - KI-Teil

- Projekt-Setup (Vite, React Router)
- Entwicklung des KI-Ausflugsassistenten mit Benutzerformular
- Implementierung des Service geminiService zur Kommunikation mit der Google Gemini API
- Entwicklung des Custom Hooks useWeather für KI-Empfehlungen
- Zusammenführung von Benutzerpräferenzen, Wetterdaten und Ausflugszielinformationen für die KI-Anfrage
- Anzeige der KI-generierten Empfehlungen inklusive Begründung und Wetterzusammenfassung
- Styling des KI-Assistenten, der Formulare und der Ergebnisansicht
- README: Dokumentation des KI-Einsatzes und der Gemini-API-Integration

## KI-Einsatz

### Martin hat Claude (Anthropic, Claude-App) als Lern- und Programmierhilfe verwendet:

- Diskussionen zu den einzelnen Erklärungen bzw. Vorgaben bei der Vorgehensweise aus Kompendiums / Skripts --> Hilfe beim Verstehen
- Recherche der Ausflugsziele und Koordinaten (OpenStreetMap/Nominatim)
- Code-Vorschläge in kleinen Schritten

Die Erklärungen haben mir beim Einstieg in React sehr geholfen, waren aber nicht immer ganz fehlerfrei. Den Code habe ich selbst in VS Code getippt, kommentiert, mit `npm run build` und im Browser getestet und in kleinen Happen committet. Wichtig war mir, dass ich den Code auch selbst verstehe und erklären kann.

### Bhuwan
 - Für die Entwicklung des Projekts wurde ChatGPT als Lern- und Programmierhilfe zum Testen von Funktionen, zur Fehlersuche (Debugging), zur Lösung von Programmierfehlern sowie zur Übersetzung und sprachlichen Verbesserung von Texten eingesetzt

## Abweichungen vom Studienheft/Kompendium

Grundsätzlich habe ich (Martin) mich ganz stark am Kompendium orientiert. Abweichungen gibt es trotzdem:

- Bei der Verarbeitung der Wetterdaten habe ich (Martin) klassische for-Schleifen verwendet, wie ich sie schon in der ESA1 verwendet hatte. Damit war für mich die Zuordnung der Wetterdaten zu den einzelnen Ausflugszielen gut nachvollziehbar. Und ich habe erst zu spät gesehen, dass ich das laut Kompendium eigentlich mit `map()` hätte machen sollen. Wobei mir das nicht intuitiver vorkam, also habe ich es gelassen.
- Bei der Verwendung von Props habe ich teilweise eine andere, etwas ausführlichere Schreibweise gewählt, weil für mich so besser ersichtlich war, woher die Daten kommen. Mit dem vollen Weg sieht man in jeder Zeile, woher ein Wert kommt. Damit war es für mich leichter wiederzuerkennen was ich gemacht hatte.
- Für die Darstellung der Uhrzeiten, für die Wetter-Tabelle und die Gestaltung der Kacheln habe ich auch normale JavaScript-, HTML- und CSS-Elemente verwendet, die ich im letzten Semester beim Kurs Web Development kennengelernt habe. Die kommen so im Kompendium dieser LV aber nicht vor.

## Quellen und Lizenzen

- Wetterdaten: https://open-meteo.com/, Wettermodell von GeoSphere Austria
- Koordinaten: https://www.openstreetmap.org/copyright
- Kompendien SED502; Module 02 bis 05
