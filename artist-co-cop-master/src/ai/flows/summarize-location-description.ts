// Summarize Location Description Flow
'use server';

/**
 * @fileOverview Summarizes the description of a location.
 *
 * - summarizeLocationDescription - A function that summarizes the description of a location.
 * - SummarizeLocationDescriptionInput - The input type for the summarizeLocationDescription function.
 * - SummarizeLocationDescriptionOutput - The return type for the summarizeLocationDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLocationDescriptionInputSchema = z.object({
  locationDescription: z
    .string()
    .describe('The description of the location to summarize.'),
});
export type SummarizeLocationDescriptionInput = z.infer<
  typeof SummarizeLocationDescriptionInputSchema
>;

const SummarizeLocationDescriptionOutputSchema = z.object({
  summary: z.string().describe('The summarized description of the location.'),
});
export type SummarizeLocationDescriptionOutput = z.infer<
  typeof SummarizeLocationDescriptionOutputSchema
>;

export async function summarizeLocationDescription(
  input: SummarizeLocationDescriptionInput
): Promise<SummarizeLocationDescriptionOutput> {
  return summarizeLocationDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLocationDescriptionPrompt',
  input: {schema: SummarizeLocationDescriptionInputSchema},
  output: {schema: SummarizeLocationDescriptionOutputSchema},
  prompt: `Summarize the following location description in a concise manner:

Description: {{{locationDescription}}}`,
});

const summarizeLocationDescriptionFlow = ai.defineFlow(
  {
    name: 'summarizeLocationDescriptionFlow',
    inputSchema: SummarizeLocationDescriptionInputSchema,
    outputSchema: SummarizeLocationDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
