import type React from "react";
import type { AssistantFormData } from "../typen/AssistantType";
import { useState } from "react";
import "./AssistantForm.css";

interface FormProps{
      onSubmit:(data:AssistantFormData)=>void ; 
}
  
function AssistantForm({onSubmit}:FormProps){
   const [formData , setFormData] = useState<AssistantFormData>({
      startort:"",
      ausflugstyp:"",
      aktivitaet:"",
      reisegruppe:"",
     
   });   
  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      onSubmit(formData);
  }

  const handleInputChange = (e:React.ChangeEvent<HTMLInputElement>) :void => {
      const {name , value} = e.target ; 
      setFormData(prev => ({...prev , [name]:value}));
  }

  const handleSelectChange = (e:React.ChangeEvent<HTMLSelectElement>):void => {
      const {name , value} = e.target ; 
      setFormData(prev => ({...prev , [name]:value}));
  }

  return (
   <>
   <form onSubmit={handleSubmit} className="ausflug-form">
     <div className="form-group" >
       <label >Von wo starten Sie ? :</label>
      <input 
      type="text"
      name="startort"
      value={formData.startort}
      onChange={handleInputChange}
      placeholder="z.B wien , st.pölten oder baden"
      />
     </div>
     <div className="form-group">
      <label >Ausflugtyp : </label>
      <select 
      name="ausflugstyp"
      value={formData.ausflugstyp}
      onChange={handleSelectChange} 
      >
            <option value="egal">egal</option>
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
      </select>
      </div> 
      <div className="form-group" >
            <label>Welche Aktivität interessiert Sie ? </label>
            <select 
            name="aktivitaet"
            value={formData.aktivitaet}
            onChange={handleSelectChange}
             >
                  <option value="">-------</option>
                  <option value="wander">wander</option>
                  <option value="natur">natur</option>
                  <option value="kultur">kultur</option>
                  <option value="familie">familie</option>
            </select>
      </div>
       <div className="form-group">
            <label>Mit wem resisen Sie ? </label>
            <select 
            name="reisegruppe"
            value={formData.reisegruppe}
            onChange={handleSelectChange}
             >
                  <option value="alleine">Alleine</option>
                  <option value="paar">Paar</option>
                  <option value="fmailie">Familie</option>
                  <option value="kultur">Freunde</option>
            </select>
      </div>
      <button type="submit">Submit</button>
      

   </form>
   </>

  );
}

export default AssistantForm