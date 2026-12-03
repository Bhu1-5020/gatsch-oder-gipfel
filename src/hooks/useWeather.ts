import useFetch from "./useFetch";
import type { WetterAntwort } from "../typen/wetter.ts";
import type { Ausflugsziel } from "../typen/ausflugsziel.ts";

export function useWeather(ziele: Ausflugsziel[]){
  
  const breitengrade = ziele.map((ziel) => ziel.breitengrad);
  const laengengrade = ziele.map((ziel) => ziel.laengengrad); 
  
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

    return useFetch<WetterAntwort[]>(adresse);
}