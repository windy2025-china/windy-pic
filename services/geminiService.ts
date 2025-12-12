import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types";

const getSystemInstruction = () => {
  return `You are an expert AI image editor specialized in outpainting and image expansion. 
  Your task is to take a source image and seamlessy extend it to fill a new aspect ratio.
  - Maintain the style, lighting, and texture of the original image perfectly.
  - The transition between the original content and the generated extension must be invisible.
  - Do not alter the core subject of the original image.`;
};

export const expandImage = async (
  base64Image: string,
  mimeType: string,
  ratio: AspectRatio,
  customPrompt?: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Determine prompt based on ratio
  let ratioDescription = "";
  switch (ratio) {
    case AspectRatio.LANDSCAPE:
      ratioDescription = "landscape (16:9)";
      break;
    case AspectRatio.PORTRAIT:
      ratioDescription = "portrait (9:16)";
      break;
    case AspectRatio.WIDE:
      ratioDescription = "cinematic wide (21:9)";
      break;
    case AspectRatio.SQUARE:
    default:
      ratioDescription = "square (1:1)";
      break;
  }

  const basePrompt = `Expand this image into a ${ratioDescription} aspect ratio.`;
  const userDirectives = customPrompt ? ` User details: ${customPrompt}.` : " Extend the scenery naturally.";
  
  const fullPrompt = `${basePrompt}${userDirectives} Ensure high resolution and seamless blending.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image,
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
        systemInstruction: getSystemInstruction(),
        // Although flash-image doesn't strictly support aspect ratio param in config for *editing* in all contexts,
        // we prompt for it. For generation models, we could specify it, but here we rely on the multimodal prompt capability.
      },
    });

    // Extract image from response
    // Gemini 2.5 Flash Image returns the generated image in the candidates
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated.");
    }

    // Look for the inline data part
    const imagePart = parts.find((part) => part.inlineData);
    
    if (imagePart && imagePart.inlineData && imagePart.inlineData.data) {
      return `data:${imagePart.inlineData.mimeType || 'image/png'};base64,${imagePart.inlineData.data}`;
    }
    
    // Fallback if the model returns text explaining why it failed
    const textPart = parts.find((part) => part.text);
    if (textPart && textPart.text) {
        throw new Error(`AI Response: ${textPart.text}`);
    }

    throw new Error("The model did not return an image. It might have refused the request due to safety settings.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to expand image.");
  }
};
