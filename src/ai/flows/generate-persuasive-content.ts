'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating persuasive content for a raffle landing page.
 *
 * The flow takes the raffle details as input and returns AI-generated content for prize descriptions, urgency triggers, and trust seals.
 *
 * @interface GeneratePersuasiveContentInput - The input type for the generatePersuasiveContent function.
 * @interface GeneratePersuasiveContentOutput - The output type for the generatePersuasiveContent function.
 * @function generatePersuasiveContent - The function that triggers the flow and returns the generated content.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersuasiveContentInputSchema = z.object({
  raffleName: z.string().describe('The name of the raffle.'),
  prizeDescription: z.string().describe('A detailed description of the raffle prize.'),
  channelName: z.string().describe('The name of the channel promoting the raffle (e.g., Visão de Jogo).'),
  endDate: z.string().describe('The end date of the raffle in YYYY-MM-DD format.'),
});

export type GeneratePersuasiveContentInput = z.infer<
  typeof GeneratePersuasiveContentInputSchema
>;

const GeneratePersuasiveContentOutputSchema = z.object({
  prizeDescription: z.string().describe('Persuasive description of the raffle prize.'),
  urgencyTrigger: z.string().describe('A short, compelling statement to create a sense of urgency.'),
  trustSeal: z.string().describe('A statement to build trust and credibility with potential participants.'),
});

export type GeneratePersuasiveContentOutput = z.infer<
  typeof GeneratePersuasiveContentOutputSchema
>;

export async function generatePersuasiveContent(
  input: GeneratePersuasiveContentInput
): Promise<GeneratePersuasiveContentOutput> {
  return generatePersuasiveContentFlow(input);
}

const generatePersuasiveContentPrompt = ai.definePrompt({
  name: 'generatePersuasiveContentPrompt',
  input: {schema: GeneratePersuasiveContentInputSchema},
  output: {schema: GeneratePersuasiveContentOutputSchema},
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
  async input => {
    const {output} = await generatePersuasiveContentPrompt(input);
    return output!;
  }
);
