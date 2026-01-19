
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

// Standard initialization with named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAdvice = async (userPrompt: string, products: Product[]) => {
  // Use gemini-3-pro-preview for complex reasoning tasks like product recommendations based on specs
  const model = 'gemini-3-pro-preview';
  
  const productContext = products.map(p => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    price: p.price,
    specs: p.specs
  }));

  const response = await ai.models.generateContent({
    model,
    contents: `User is looking for a phone: "${userPrompt}". 
    Based on our catalog: ${JSON.stringify(productContext)}, 
    recommend the single best option and explain why in a short, persuasive tone.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING, description: 'The ID of the recommended product' },
          reasoning: { type: Type.STRING, description: 'Explanation for the recommendation' }
        },
        required: ['productId', 'reasoning']
      }
    }
  });

  try {
    // Access the text property directly
    const text = response.text;
    if (!text) return null;
    return JSON.parse(text.trim());
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
};
