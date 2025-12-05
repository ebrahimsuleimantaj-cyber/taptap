import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client
// NOTE: We rely on the User to have process.env.API_KEY set or we handle the error gracefully in UI
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export interface GeneratedSongMetadata {
  title: string;
  description: string;
  lyrics: string;
  tags: string[];
}

/**
 * Generates song metadata (Title, Lyrics, Description) based on a prompt.
 */
export const generateSongMetadata = async (prompt: string, lyricsMode: string, customLyrics?: string): Promise<GeneratedSongMetadata> => {
  if (!apiKey) throw new Error("API Key missing");

  const model = 'gemini-2.5-flash';
  
  let systemInstruction = `You are a creative music assistant for Udio, an AI music generation platform. 
  Your job is to generate song metadata based on a user's description.
  Return the result in strict JSON format.
  If the user asks for instrumental, the lyrics field should be "[Instrumental]".`;

  let userPrompt = `Generate metadata for a song with this description: "${prompt}".`;
  
  if (lyricsMode === 'custom' && customLyrics) {
    userPrompt += ` Use these lyrics exactly: "${customLyrics}"`;
  } else if (lyricsMode === 'instrumental') {
    userPrompt += ` This is an instrumental track.`;
  } else {
    userPrompt += ` Generate creative lyrics for this song (Verse 1, Chorus, Verse 2).`;
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            lyrics: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "description", "lyrics", "tags"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedSongMetadata;
  } catch (error) {
    console.error("Metadata generation error:", error);
    // Fallback if API fails
    return {
      title: "Untitled Creation",
      description: "Generated track based on " + prompt,
      lyrics: "[Lyrics generation failed]",
      tags: ["AI", "Generated"]
    };
  }
};

/**
 * Generates an album cover image prompt and then "simulates" the image creation 
 * by using a placeholder service with the prompt keywords, OR uses Gemini Image if available.
 * 
 * Since we want a robust visual, we will use Gemini to generate the image description,
 * then use a robust placeholder service or actually generate if the model allows.
 * 
 * Ideally, we use `gemini-2.5-flash-image` if user has access.
 */
export const generateAlbumArt = async (prompt: string): Promise<string> => {
  if (!apiKey) return `https://picsum.photos/seed/${Math.random()}/500/500`;

  // We will try to generate an actual image using the new Imagen or Flash Image model
  // If it fails, we fallback to picsum.
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Attempting to use the flash image model
      contents: `Generate a high quality, artistic album cover for a song described as: ${prompt}. Square aspect ratio.`,
    });
    
    // Check for inline data in parts
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      for (const part of candidates[0].content.parts) {
         if (part.inlineData && part.inlineData.data) {
             return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
         }
      }
    }
    // If no image data returned, fallback
    return `https://picsum.photos/seed/${encodeURIComponent(prompt.substring(0, 10))}/500/500`;

  } catch (e) {
    console.warn("Image generation failed, using fallback", e);
    return `https://picsum.photos/seed/${Math.random()}/500/500`;
  }
};
