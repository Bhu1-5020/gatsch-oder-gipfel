import AssistantForm from "../komponenten/AssistantForm";
import "./Assistent.css"

// Der Assistent für die Ausflugszeile(KI-Teil): Platzhalter, wird von dir (Bhuwan) gemacht
function Assistent(): React.JSX.Element {

  const handleUserSubmit = async() => {

  }

  return (
    <section className="assistent-section" >
      <h1>KI Ausflugsassistent</h1>
      <h3>Wählen Sie Ihre Interessen aus und lassen Sie sich passende Ausflugsziele empfehlen</h3>
      <div>
        <AssistantForm onSubmit={handleUserSubmit}/>
      </div>
    </section>
  );
}

export default Assistent;
