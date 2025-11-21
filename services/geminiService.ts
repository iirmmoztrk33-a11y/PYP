
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateStory(): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Bana 5 yaşındaki bir çocuğun seveceği, içerisinde dersler barındıran, kısa ve özgün bir masal anlat.",
      config: {
        systemInstruction: "Sen çocuklara masallar anlatan bilge ve sevecen bir masalcısın. Anlattığın masallar her zaman mutlu sonla biter ve olumlu mesajlar içerir.",
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating story from Gemini API:", error);
    throw new Error("Failed to generate story. Please check your API key and network connection.");
  }
}
