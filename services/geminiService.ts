
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBusinessResponse = async (prompt: string, history: any[] = []) => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: `You are Nexus AI, a highly sophisticated Business Support Specialist. 
        Your goal is to help the administrative team with:
        1. Drafting corporate notices and emails.
        2. Summarizing meeting minutes and reports.
        3. Answering policy-related questions.
        4. Researching industry trends using Google Search.
        Always maintain a professional, helpful, and concise tone. 
        Format your responses with clear headings and bullet points where applicable. 
        If the user asks in Korean, respond in Korean.`,
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || "No response generated.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Source',
      uri: chunk.web?.uri || '#'
    })) || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
