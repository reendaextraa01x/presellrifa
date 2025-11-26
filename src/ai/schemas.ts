/**
 * @fileOverview This file defines the Zod schemas and TypeScript types for the Genkit flows.
 *
 * @interface GeneratePersuasiveContentInput - The input type for the generatePersuasiveContent function.
 * @interface GeneratePersuasiveContentOutput - The output type for the generatePersuasiveContent function.
 */

import {z} from 'genkit';

export const GeneratePersuasiveContentInputSchema = z.object({
  raffleName: z.string().describe('The name of the raffle.'),
  prizeDescription: z.string().describe('A detailed description of the raffle prize.'),
  channelName: z.string().describe('The name of the channel promoting the raffle (e.g., Visão de Jogo).'),
  endDate: z.string().describe('The end date of the raffle in YYYY-MM-DD format.'),
});

export type GeneratePersuasiveContentInput = z.infer<
  typeof GeneratePersuasiveContentInputSchema
>;

export const GeneratePersuasiveContentOutputSchema = z.object({
  prizeDescription: z.string().describe('Persuasive description of the raffle prize.'),
  urgencyTrigger: z.string().describe('A short, compelling statement to create a sense of urgency.'),
  trustSeal: z.string().describe('A statement to build trust and credibility with potential participants.'),
});

export type GeneratePersuasiveContentOutput = z.infer<
  typeof GeneratePersuasiveContentOutputSchema
>;