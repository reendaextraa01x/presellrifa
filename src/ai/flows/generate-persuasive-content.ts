'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating persuasive content for a raffle landing page.
 *
 * @function generatePersuasiveContent - The function that triggers the flow and returns the generated content.
 */
import { ai } from '@/ai/genkit';
import {
  GeneratePersuasiveContentInputSchema,
  GeneratePersuasiveContentOutputSchema,
  type GeneratePersuasiveContentInput,
  type GeneratePersuasiveContentOutput,
} from '@/ai/schemas';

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

  Your goal is to maximize participation by crafting a persuasive description, an urgency trigger, and a trust seal.
  The end date is formatted as YYYY-MM-DD.

  - prizeDescription: Make it exciting. Focus on the benefits and the experience of winning, not just the product features. Use strong, evocative language.
  - urgencyTrigger: Create a powerful sense of FOMO (Fear Of Missing Out). Mention that tickets are selling out fast or that this is a unique, one-time opportunity.
  - trustSeal: Reassure participants. Emphasize that the raffle is official and backed by a trusted name.`,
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


export async function generatePersuasiveContent(
  input: GeneratePersuasiveContentInput
): Promise<GeneratePersuasiveContentOutput> {
  return generatePersuasiveContentFlow(input);
}
