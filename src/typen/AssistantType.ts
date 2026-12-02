import type { TagesWetter } from "./wetter";

// Form
export interface AssistantFormData {
      startort:string;
      ausflugstyp: string ;
      aktivitaet: string ; 
      reisegruppe:string;
      
}

// destination 
export interface Destination {
     id:number;
     name:string;
     region:string;
     typ:string;
     breitengrad: number;
     laengengrad: number;

}

// destination and weather

export interface DestinationWithWeather{
      destination: Destination ;
      weather: TagesWetter;
}

// Sending request 

export interface SendingRequest {
      formData: AssistantFormData;
      destinations: DestinationWithWeather[];
}