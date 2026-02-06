
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStoreGrounding = async (address: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite-latest",
      contents: `Provide a helpful description and a Google Maps link for this location: ${address}`,
      config: {
        tools: [{ googleMaps: {} }],
      },
    });
    
    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    return {
      text,
      links: groundingChunks?.filter(chunk => chunk.maps).map(chunk => chunk.maps) || []
    };
  } catch (error) {
    console.error("Error fetching store grounding:", error);
    return { text: "Visit us at our physical store!", links: [] };
  }
};

export const getBookRecommendation = async (category: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Give me a one-sentence inspiring quote about reading books in the ${category} genre.`,
    });
    return response.text;
  } catch (error) {
    return "Books are a uniquely portable magic.";
  }
};

export const generateBookCover = async (title: string, author: string, category: string) => {
  try {
    const prompt = `A professional and artistic book cover for a book titled "${title}" by ${author}. 
    The genre is ${category}. The style should be modern, clean, and visually striking. 
    No text on the cover except possibly the title and author in elegant typography. 
    High resolution, 4k, beautiful lighting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned");
  } catch (error) {
    console.error("Error generating book cover:", error);
    throw error;
  }
};
