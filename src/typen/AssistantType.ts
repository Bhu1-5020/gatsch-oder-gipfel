import type { Ausflugsziel } from "./ausflugsziel";


// Form
export interface AssistantFormData {
      startort:string;
      ausflugstyp: string ;
      aktivitaet: string ; 
      reisegruppe:string;
      
}
// destination and weather
export interface DestinationWithWeather{
      destination: Ausflugsziel ;
      weather: {
            datum: string, 
            temperaturMax:number;
            niederschlag:number;
            wetterCode:number;
      }[];
}

// Sending request 

export interface SendingRequest {
      formData: AssistantFormData;
      destinations: DestinationWithWeather[];
}

//Gemini Response 

export interface GeminiRecommendation {
  name: string;
  region: string;
  reason: string;
  weatherSummary: string;
}

export interface GeminiResponse {
  intro: string;
  recommendations: GeminiRecommendation[];
}