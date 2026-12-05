import { useState } from "react";
import AssistantForm from "../komponenten/AssistantForm";
import type { AssistantFormData, GeminiResponse, SendingRequest} from "../typen/AssistantType";
import "./Assistent.css"
import { ausflugsziele } from "../daten/ausflugsdaten";
import { useWeather } from "../hooks/useWeather";
import { geminiKompletierung } from "../services/geminiService";



// Der Assistent für die Ausflugszeile(KI-Teil): Platzhalter, wird von dir (Bhuwan) gemacht
function Assistent(): React.JSX.Element {


   const [geminiResult , setGeminiResult] = useState<GeminiResponse | null>(null);
   const weather = useWeather(ausflugsziele);
   
   const [isLoading , setIsLoading] = useState<boolean>(false);
   const [error , setError] = useState<string | null>(null);
   
   
   const handleUserSubmit = async(data:AssistantFormData) => {
      setError(null) ;
      setGeminiResult(null);
        
      
      try {
        setIsLoading(true);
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
            weather:item.weather.daily.time.map((date , index) => ({
               datum:date,
                temperaturMax: item.weather.daily.temperature_2m_max[index],
                niederschlag: item.weather.daily.precipitation_sum[index],
                wetterCode: item.weather.daily.weather_code[index]
            }) 
          )};
       });

       const requestSending: SendingRequest = {formData:data , destinations:dataForGemini};
       const result = await geminiKompletierung(requestSending );
        setGeminiResult(result);
      }
        
      } catch (error) {
        setError ( error instanceof Error ? error.message : "Ein Fehler ist aufgetreten.");
      } finally{
        setIsLoading(false);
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
           {/*Loading*/}
           {isLoading && <p>KI erstellt Ihre Empfehlungen...</p>}
              {/*error*/}
            {error && <p>{error}</p>}
        </div>
      <div className="recommendation" >
          {/*success*/}
        {geminiResult && (
          <div>
            <h3>{geminiResult.intro}</h3>
            {geminiResult.recommendations.map((z , index)=>(
              <div key={z.name} className="recommendation-card" >
                 <h4>{z.name}</h4>
                 <p>{z.region}</p>
                 <p>{z.reason}</p>
                 <p>{z.weatherSummary}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Assistent;
