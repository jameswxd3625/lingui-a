import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const prompts = [
  {
    id: "tradicional",
    prompt: "High quality food photography of a juicy, grilled artisanal Brazilian sausage (linguiça) on a wooden cutting board, rustic setting, smoky, appetizing, 4k resolution."
  },
  {
    id: "queijo",
    prompt: "High quality food photography of a juicy, grilled artisanal Brazilian sausage (linguiça) cut open, revealing melted provolone cheese oozing out, rustic wooden board, appetizing, 4k resolution."
  },
  {
    id: "bacon",
    prompt: "High quality food photography of a juicy, grilled artisanal Brazilian sausage (linguiça) stuffed with crispy bacon cubes, smoky, rustic wooden board, appetizing, 4k resolution."
  },
  {
    id: "pimenta",
    prompt: "High quality food photography of a juicy, grilled artisanal Brazilian sausage (linguiça) with small red biquinho peppers (pimenta biquinho) around and inside, rustic wooden board, appetizing, 4k resolution."
  },
  {
    id: "alho",
    prompt: "High quality food photography of a juicy, grilled artisanal Brazilian sausage (linguiça) with roasted garlic cloves, rustic wooden board, appetizing, 4k resolution."
  }
];

async function generateImages() {
  for (const item of prompts) {
    console.log(`Generating image for ${item.id}...`);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              text: item.prompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
          }
        },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          const buffer = Buffer.from(base64Data, 'base64');
          const filePath = path.join(process.cwd(), 'public', `${item.id}.jpg`);
          fs.writeFileSync(filePath, buffer);
          console.log(`Saved ${item.id}.jpg`);
        }
      }
    } catch (error) {
      console.error(`Failed to generate image for ${item.id}:`, error);
    }
  }
}

generateImages();
