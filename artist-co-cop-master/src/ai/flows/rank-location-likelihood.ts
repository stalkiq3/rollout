'use server';

/**
 * @fileOverview Ranks the likelihood of each location containing the user's item.
 *
 * - rankLocationLikelihood - A function that ranks the likelihood of each location.
 * - RankLocationLikelihoodInput - The input type for the rankLocationLikelihood function.
 * - RankLocationLikelihoodOutput - The return type for the rankLocationLikelihood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RankLocationLikelihoodInputSchema = z.object({
  itemDescription: z.string().describe('The description of the item the user is looking for.'),
  locations: z
    .array(
      z.object({
        name: z.string().describe('The name of the location.'),
        context: z.string().describe('The context of the location (e.g., items usually stored there).'),
      })
    )
    .describe('An array of possible locations and their context.'),
});
export type RankLocationLikelihoodInput = z.infer<typeof RankLocationLikelihoodInputSchema>;

const RankLocationLikelihoodOutputSchema = z.array(
  z.object({
    locationName: z.string().describe('The name of the location.'),
    likelihood: z.number().describe('The likelihood (0-1) of the item being in this location.'),
    reason: z.string().describe('The reason for the likelihood score.'),
  })
);
export type RankLocationLikelihoodOutput = z.infer<typeof RankLocationLikelihoodOutputSchema>;

export async function rankLocationLikelihood(
  input: RankLocationLikelihoodInput
): Promise<RankLocationLikelihoodOutput> {
  return rankLocationLikelihoodFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rankLocationLikelihoodPrompt',
  input: {schema: RankLocationLikelihoodInputSchema},
  output: {schema: RankLocationLikelihoodOutputSchema},
  prompt: `You are an expert in finding lost items. Given the item description and a list of possible locations with their contexts, rank the likelihood of each location containing the item.

Item Description: {{{itemDescription}}}

Locations:
{{#each locations}}
- Name: {{name}}, Context: {{context}}
{{/each}}

Rank the locations by likelihood (0-1) and provide a reason for each ranking.  The output should be a JSON array. The likelihood values should sum to 1.0.
`,
});

const rankLocationLikelihoodFlow = ai.defineFlow(
  {
    name: 'rankLocationLikelihoodFlow',
    inputSchema: RankLocationLikelihoodInputSchema,
    outputSchema: RankLocationLikelihoodOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
