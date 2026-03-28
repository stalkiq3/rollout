'use server';

/**
 * @fileOverview A flow to generate a search query from a natural language description of an item.
 *
 * - generateSearchQuery - A function that generates a search query for locating an item.
 * - GenerateSearchQueryInput - The input type for the generateSearchQuery function.
 * - GenerateSearchQueryOutput - The return type for the generateSearchQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSearchQueryInputSchema = z.object({
  itemDescription: z.string().describe('A natural language description of the item to locate.'),
});
export type GenerateSearchQueryInput = z.infer<typeof GenerateSearchQueryInputSchema>;

const GenerateSearchQueryOutputSchema = z.object({
  searchQuery: z.string().describe('The generated search query to find the item.'),
});
export type GenerateSearchQueryOutput = z.infer<typeof GenerateSearchQueryOutputSchema>;

export async function generateSearchQuery(input: GenerateSearchQueryInput): Promise<GenerateSearchQueryOutput> {
  return generateSearchQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSearchQueryPrompt',
  input: {schema: GenerateSearchQueryInputSchema},
  output: {schema: GenerateSearchQueryOutputSchema},
  prompt: `You are an expert at generating search queries to locate items based on their description.

  Generate a search query that can be used to find the item described below:

  Item Description: {{{itemDescription}}}
  `,
});

const generateSearchQueryFlow = ai.defineFlow(
  {
    name: 'generateSearchQueryFlow',
    inputSchema: GenerateSearchQueryInputSchema,
    outputSchema: GenerateSearchQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
