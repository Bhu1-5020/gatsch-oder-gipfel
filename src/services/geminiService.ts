import type { GeminiResponse, SendingRequest } from "../typen/AssistantType";
     
export async function geminiKompletierung(requestData:unknown):Promise<GeminiResponse> {

       const url:string = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent";
       const api_key = import.meta.env.VITE_GEMINI_API_KEY as string ; 
       
       const prompt = `  
        You are a travel recommendation assistant.

        Analyze the following user and destination data:
        ${JSON.stringify(requestData)}

         Return your recommendations in this JSON format:

       {
       "intro": "A short introduction",
        "recommendations": [
      {
      "name": "Destination name",
      "region": "Destination region",
      "reason": "Why this destination is suitable",
      "weatherSummary": "Short weather summary"
         }
        ]
       }

     Return only valid JSON. Do not use Markdown code blocks.
     ` ;

      
       try {
          
              const response = await fetch(`${url}?key=${api_key}`, {
                     method:"POST",
                     headers: {
                            "Content-Type":"application/json"
                     },
                     body: JSON.stringify({
                        contents: [
                    {
                     parts: [
                          {
                        text: prompt
                        }]
                       }] ,
                        generationConfig: {
                       responseMimeType: "application/json"
                     }
                    })
              })
              if(!response.ok){
                     const errorData = await response.json();
                     console.error("Gemini API Error:", errorData);
                     throw new Error (`HTTP Error ${response.status} : ${errorData.error?.message}`);
              }

              const data = await response.json();
              const geminiText = data.candidates[0].content.parts[0].text;
              const result = JSON.parse(geminiText);
             //  console.log("Complete Gemini response:", data);
               return result
       } catch (error) {
               console.error(error);
               throw error;
       }
        
}