import { GoogleGenAI } from "@google/genai";

// Configuration helper that checks multiple environment variable patterns
const getEnv = (key: string) => {
    // 1. Check Vite (import.meta.env)
    try {
        const meta = import.meta as any;
        if (typeof meta !== 'undefined' && meta.env) {
            if (meta.env[`VITE_${key}`]) return meta.env[`VITE_${key}`];
            if (meta.env[key]) return meta.env[key];
        }
    } catch (e) {}

    // 2. Check standard process.env
    if (typeof process !== 'undefined' && process.env) {
        if (process.env[key]) return process.env[key];
        if (process.env[`NEXT_PUBLIC_${key}`]) return process.env[`NEXT_PUBLIC_${key}`];
        if (process.env[`REACT_APP_${key}`]) return process.env[`REACT_APP_${key}`];
    }
    return '';
};

// Initialize the API client. 
// Note: We use the GoogleGenAI class directly from @google/genai v0.2.1
const apiKey = getEnv('API_KEY');
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const summarizeArticle = async (text: string): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key is missing. Article summarization disabled.");
    return "";
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Please provide a concise 2-3 sentence summary of the following article text: ${text}`,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini AI Error (Summarize):", error);
    return "";
  }
};

export const generateEventDescription = async (eventName: string, location: string): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key is missing. Event generation disabled.");
    return "";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, engaging description (approx 40 words) for an event named "${eventName}" taking place at "${location}". Focus on community and inspiration.`,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini AI Error (Event):", error);
    return "";
  }
}