'use server';

/**
 * @fileOverview AI-powered artwork recommendation flow.
 *
 * This file defines a Genkit flow that analyzes user preferences and suggests artworks.
 * - artworkRecommendation - A function that returns recommended artworks based on user preferences.
 * - ArtworkRecommendationInput - The input type for the artworkRecommendation function.
 * - ArtworkRecommendationOutput - The return type for the artworkRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtworkRecommendationInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the user art preferences, including types, artists, styles, etc.'),
});
export type ArtworkRecommendationInput = z.infer<typeof ArtworkRecommendationInputSchema>;

const ArtworkRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of recommended artworks based on user preferences.'),
});
export type ArtworkRecommendationOutput = z.infer<typeof ArtworkRecommendationOutputSchema>;

export async function artworkRecommendation(input: ArtworkRecommendationInput): Promise<ArtworkRecommendationOutput> {
  return artworkRecommendationFlow(input);
}

const artworkRecommendationPrompt = ai.definePrompt({
  name: 'artworkRecommendationPrompt',
  input: {schema: ArtworkRecommendationInputSchema},
  output: {schema: ArtworkRecommendationOutputSchema},
  prompt: `Based on the following user preferences: {{{userPreferences}}}, recommend a list of artworks. Return a list of the names of the artworks.`,
});

const artworkRecommendationFlow = ai.defineFlow(
  {
    name: 'artworkRecommendationFlow',
    inputSchema: ArtworkRecommendationInputSchema,
    outputSchema: ArtworkRecommendationOutputSchema,
  },
  async input => {
    const {output} = await artworkRecommendationPrompt(input);
    return output!;
  }
);
