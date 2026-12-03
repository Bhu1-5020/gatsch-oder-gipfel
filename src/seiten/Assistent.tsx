import { useState } from "react";
import AssistantForm from "../komponenten/AssistantForm";
import type { AssistantFormData} from "../typen/AssistantType";
import "./Assistent.css"
import { ausflugsziele } from "../daten/ausflugsdaten";
import { useWeather } from "../hooks/useWeather";
import type { Ausflugsziel } from "../typen/ausflugsziel";




// Der Assistent für die Ausflugszeile(KI-Teil): Platzhalter, wird von dir (Bhuwan) gemacht
function Assistent(): React.JSX.Element {

   const [inputData , setInputData] = useState<AssistantFormData>({
         startort:"",
         ausflugstyp:"",
         aktivitaet:"",
         reisegruppe:"",
       });
   const [ destination , setDestination] = useState<Ausflugsziel[]>(ausflugsziele);
   const weather = useWeather(ausflugsziele);

   
   const handleUserSubmit = async(data:AssistantFormData) => {
     setInputData(data);
      // destination with weather
      //Combine weather and destination using map
      if(weather.daten){
        const weatherData = weather.daten; 
        const desitnationWithWeather = ausflugsziele.map((ziel , index) => {
          return { destination : ziel , weather: weatherData[index]};
        });
    
      //Filter destination with typ
       const filterDestination = desitnationWithWeather.filter((item) => item.destination.typ === data.ausflugstyp);
      
       // Request to Gemini
       const dataForGemini = filterDestination.map((item) => {
           return {destination: item.destination , 
            weather:item.weather.daily.time.map((date , index) => {
              return {
                datum:data,
                temperaturMax: item.weather.daily.temperature_2m_max[index],
                niederschlag: item.weather.daily.precipitation_sum[index],
                wetterCode: item.weather.daily.weather_code[index]
              };
            }) };
       });
       console.log(dataForGemini);
     
      }
      
  }

  return (
    <section className="assistent-section" >
      <h1>KI Ausflugsassistent</h1>
      <h3>Wählen Sie Ihre Interessen aus und lassen Sie sich passende Ausflugsziele empfehlen</h3>
      <div>
        <AssistantForm onSubmit={handleUserSubmit}/>
        </div>
        
      <div>
        
      </div>
    </section>
  );
}

export default Assistent;
