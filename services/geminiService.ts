
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this example, we'll throw an error if the key is missing.
  console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = "gemini-2.5-flash";

export const generateChefSpecial = async (): Promise<{ title: string; description: string }> => {
  if (!API_KEY) {
     return {
        title: "Avocado Toast",
        description: "Our classic! Thick-cut sourdough, fresh avocado, chili flakes, and a squeeze of lime. A simple, yet perfect start to your day."
     }
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: "Generate a creative, plant-based daily special dish. The dish should sound delicious and suitable for a modern, health-conscious restaurant. The style should be fresh and enticing.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'The creative and short name of the dish.'
            },
            description: {
              type: Type.STRING,
              description: 'A brief, enticing description of the dish (2-3 sentences).'
            }
          }
        }
      }
    });

    const jsonString = response.text.trim();
    const special = JSON.parse(jsonString);
    
    // Basic validation
    if (special && typeof special.title === 'string' && typeof special.description === 'string') {
        return special;
    } else {
        throw new Error("Invalid format received from API");
    }

  } catch (error) {
    console.error("Error generating chef special:", error);
    // Return a fallback special on error
    return {
      title: "Golden Lentil Soup",
      description: "A hearty and warming soup with turmeric, ginger, and coconut milk. Served with a side of toasted sourdough for dipping."
    };
  }
};
