import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// This is the default AI configuration.
// Specific flows can override this if needed.
export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY,
    }),
  ],
  model: 'googleai/gemini-2.5-flash',
});
