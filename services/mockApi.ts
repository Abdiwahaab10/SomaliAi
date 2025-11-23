// import { GoogleGenAI } from "@google/genai";
import { GeneratedImage, GenerationSettings, User } from '../types';
import { MOCK_USER } from '../constants';

// --- Centralized Store (In-Memory for Session) ---
// This simulates a database so different pages can see the same data

const INITIAL_IMAGES: GeneratedImage[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `img_${i}`,
  url: `https://picsum.photos/seed/${i + 500}/600/600`,
  prompt: `A beautiful cinematic shot of a futuristic landscape #${i + 1}`,
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  aspectRatio: '1:1',
  settings: {
    prompt: '',
    negativePrompt: '',
    aspectRatio: '1:1',
    steps: 30,
    cfgScale: 7,
    stylePreset: 'cinematic'
  }
}));

const STORE = {
  images: [...INITIAL_IMAGES],
  stats: {
    totalGenerations: 12450,
    creditsUsed: 24500,
  }
};

export const GlobalStore = {
  getImages: () => [...STORE.images],
  addImage: (img: GeneratedImage) => {
    STORE.images.unshift(img);
    STORE.stats.totalGenerations++;
    STORE.stats.creditsUsed += 2; // Assuming 2 credits per gen
  },
  deleteImage: (id: string) => {
    STORE.images = STORE.images.filter(img => img.id !== id);
  },
  getStats: () => ({...STORE.stats})
};

export const AuthService = {
  login: async (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          resolve(MOCK_USER);
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 1000);
    });
  },
  signup: async (name: string, email: string, password: string): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          name: name,
          email: email,
          credits: 50, // Sign up bonus
          avatar: `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff`
        });
      }, 1500);
    });
  }
};

/**
 * Generates or Edits an image using the Gemini 2.5 Flash Image model.
 */
export const generateImage = async (settings: GenerationSettings, inputImageBase64?: string): Promise<GeneratedImage> => {
  // --- Pollinations.ai Integration (Free, No Key) ---
  
  let width = 1024;
  let height = 1024;

  // Map aspect ratio to dimensions
  switch (settings.aspectRatio) {
    case '16:9': width = 1280; height = 720; break;
    case '9:16': width = 720; height = 1280; break;
    case '4:3': width = 1024; height = 768; break;
    case '3:4': width = 768; height = 1024; break;
    default: width = 1024; height = 1024; // 1:1
  }

  let finalPrompt = settings.prompt;
  if (settings.stylePreset && settings.stylePreset !== 'none') {
    finalPrompt += `, ${settings.stylePreset} style`;
  }
  if (settings.negativePrompt) {
    finalPrompt += ` | negative prompt: ${settings.negativePrompt}`;
  }

  // Encode prompt for URL
  const encodedPrompt = encodeURIComponent(finalPrompt);
  
  // Construct Pollinations URL
  // Using 'flux' model for high quality, or 'turbo' for speed.
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&model=flux&nologo=true&seed=${Math.floor(Math.random() * 1000000)}`;

  try {
    // We fetch the image to ensure it generates successfully before returning
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Pollinations API Error: ${response.statusText}`);
    }
    
    // Get the image as a blob to verify it's a valid image
    const blob = await response.blob();
    if (!blob.type.startsWith('image/')) {
       throw new Error("Invalid response from Pollinations API");
    }

    // Create a local object URL (optional, or just use the remote URL)
    // Using the remote URL is better for sharing, but let's use the remote URL directly.
    
    return {
      id: `gen_${Date.now()}`,
      url: imageUrl, // The direct URL works
      prompt: settings.prompt,
      createdAt: new Date().toISOString(),
      aspectRatio: settings.aspectRatio,
      settings: settings
    };

  } catch (error: any) {
    console.error("Pollinations Generation Error:", error);
    throw new Error("Failed to generate image. Please try again.");
  }
};

export const MOCK_GALLERY_IMAGES = INITIAL_IMAGES;