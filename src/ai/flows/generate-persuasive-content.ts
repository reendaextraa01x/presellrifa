'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating persuasive content for a raffle landing page.
 *
 * @function generatePersuasiveContent - The function that triggers the flow and returns the generated content.
 */
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import {
  GeneratePersuasiveContentInputSchema,
  GeneratePersuasiveContentOutputSchema,
  type GeneratePersuasiveContentInput,
  type GeneratePersuasiveContentOutput,
} from '@/ai/schemas';

export async function generatePersuasiveContent(
  input: GeneratePersuasiveContentInput
): Promise<GeneratePersuasiveContentOutput> {
  // Initialize Genkit and the AI plugin directly within the server action
  // to ensure environment variables are loaded at execution time.
  const ai = genkit({
    plugins: [
      googleAI({
        apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY,
      }),
    ],
    model: 'googleai/gemini-2.5-flash',
  });

  const generatePersuasiveContentPrompt = ai.definePrompt({
    name: 'generatePersuasiveContentPrompt',
    input: { schema: GeneratePersuasiveContentInputSchema },
    output: { schema: GeneratePersuasiveContentOutputSchema },
    prompt: `You are a marketing expert specializing in creating persuasive content for online raffles.

  Generate compelling content for the following raffle, considering the details provided:

  Raffle Name: {{raffleName}}
  Prize Description: {{prizeDescription}}
  Channel Name: {{channelName}}
  End Date: {{endDate}}

  Your goal is to maximize participation by crafting persuasive descriptions, urgency triggers, and trust seals.
  The end date is formatted as YYYY-MM-DD.

  Output a JSON object with the following keys:
  - prizeDescription: A persuasive and engaging description of the raffle prize.
  - urgencyTrigger: A short, compelling statement to create a sense of urgency (e.g., "Limited time offer!").
  - trustSeal: A statement to build trust and credibility (e.g., "Official raffle by {{channelName}}").`,
  });

  const generatePersuasiveContentFlow = ai.defineFlow(
    {
      name: 'generatePersuasiveContentFlow',
      inputSchema: GeneratePersuasiveContentInputSchema,
      outputSchema: GeneratePersuasiveContentOutputSchema,
    },
    async (input) => {
      const { output } = await generatePersuasiveContentPrompt(input);
      return output!;
    }
  );

  return generatePersuasiveContentFlow(input);
}
