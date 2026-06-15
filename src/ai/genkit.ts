import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI(),
  ],
  // Default to Gemini as the stable model for this environment
  model: 'googleai/gemini-2.5-flash',
});
