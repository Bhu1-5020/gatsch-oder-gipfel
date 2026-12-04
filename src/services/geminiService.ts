import type { SendingRequest } from "../typen/AssistantType";
     
export async function geminiKompletierung(requestData:SendingRequest):Promise<void> {

       const url:string = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";
       const api_key = import.meta.env.VITE_GEMINI_API_KEY as string ; 
      
        
           
       
      
}