import type { GeminiResponse, SendingRequest } from "../typen/AssistantType";
     
export async function geminiKompletierung(requestData:SendingRequest):Promise<GeminiResponse> {

       const url:string = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent";
       const api_key = import.meta.env.VITE_GEMINI_API_KEY as string ; 
       
       const prompt = `  
        You are a travel recommendation assistant.

        Analyze the following user and destination data:
        ${JSON.stringify(requestData)}
        
        Answer in German.
        IMPORTANT RULES:
       - Recommend destinations ONLY from the provided destination list.
       - Never invent destinations or suggest places outside this list.
       - All recommendations must be from Vienna or Lower Austria.
       - Use the user's starting location to prioritize nearby destinations.
       - If the starting location is empty or missing, still recommend only destinations from the provided list.
       - Never suggest international destinations
        
        Give exactly 3 suitable recommendations.

        For every recommendation:
        - name: Destination name.
        - region: Short region name.
        - reason: Maximum 2 short sentences explaining why it is suitable.
        - weatherSummary: Maximum 1 short sentence describing the weather.

         Return your recommendations in this JSON format:

       {
          "intro": "Natur erleben rund um Krems",
            "recommendations": [
         {
         "name": "Burgruine Dürnstein",
         "region": "Wachau",
         "reason": "Schöne Wanderung mit einem beeindruckenden Ausblick über die Wachau.",
         "weatherSummary": "Überwiegend trocken, etwa 5–8 °C."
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
              return result
       } catch (error) {
               console.error(error);
               throw error;
       }
        
}