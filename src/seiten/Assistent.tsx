import { useState } from "react";
import AssistantForm from "../komponenten/AssistantForm";
import type { AssistantFormData, Destination } from "../typen/AssistantType";
import "./Assistent.css"
import { ausflugsziele } from "../daten/ausflugsdaten";


// Der Assistent für die Ausflugszeile(KI-Teil): Platzhalter, wird von dir (Bhuwan) gemacht
function Assistent(): React.JSX.Element {

   const [inputData , setInputData] = useState<AssistantFormData>({
         startort:"",
         ausflugstyp:"",
         aktivitaet:"",
         reisegruppe:"",
       });

   const [ destination , setDestination] = useState<Destination[]>(ausflugsziele);

  
  const handleUserSubmit = async(data:AssistantFormData) => {
        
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
