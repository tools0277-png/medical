import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askGemini(prompt: string, context: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: `You are a helpful statistical assistant for the "Pharma-Decision Analytics" infographic. 
          Use the following context to answer questions accurately.
          
          CONTEXT:
          ${context}
          
          QUESTION:
          ${prompt}` }]
        }
      ],
      config: {
        systemInstruction: "You are an expert in statistics and survey analysis. Be concise and professional. If you don't know the answer, say you don't have enough data from the current study."
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while connecting to the AI service.";
  }
}
