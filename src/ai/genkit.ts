
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {groq} from 'genkitx-groq';

export const ai = genkit({
  plugins: [
    googleAI(),
    groq(),
  ],
  // You can set the default model to a Groq model if GROQ_API_KEY is available
  model: process.env.GROQ_API_KEY ? 'groq/llama-3.3-70b-versatile' : 'googleai/gemini-2.5-flash',
});
