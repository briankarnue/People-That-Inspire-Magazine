import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const summarizeArticle = async (text: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure your environment.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Summarize the following article for a magazine preview in less than 100 words. Keep the tone inspiring and professional.\n\nText: ${text}`,
    });
    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Error summarizing article:", error);
    return "An error occurred while summarizing the article.";
  }
};

export const generateEventDescription = async (eventName: string, location: string): Promise<string> => {
    if (!apiKey) return "API Key missing.";
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Write a short, engaging description for a magazine event named "${eventName}" taking place in ${location}. Target audience: Professional Sierra Leoneans.`,
        });
        return response.text || "Could not generate description.";
    } catch (error) {
        return "Error generating description.";
    }
}
