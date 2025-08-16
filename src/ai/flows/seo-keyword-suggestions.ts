'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting SEO keywords for calculator pages.
 *
 * The flow takes a description of the calculator page and returns a list of suggested SEO keywords.
 * - seoKeywordSuggestions - The main function to generate SEO keyword suggestions.
 * - SEOKeywordSuggestionsInput - The input type for the seoKeywordSuggestions function.
 * - SEOKeywordSuggestionsOutput - The output type for the seoKeywordSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SEOKeywordSuggestionsInputSchema = z.object({
  calculatorDescription: z
    .string()
    .describe('A description of the calculator page.'),
});
export type SEOKeywordSuggestionsInput = z.infer<
  typeof SEOKeywordSuggestionsInputSchema
>;

const SEOKeywordSuggestionsOutputSchema = z.object({
  keywords: z
    .array(z.string())
    .describe('A list of suggested SEO keywords for the calculator page.'),
});
export type SEOKeywordSuggestionsOutput = z.infer<
  typeof SEOKeywordSuggestionsOutputSchema
>;

export async function seoKeywordSuggestions(
  input: SEOKeywordSuggestionsInput
): Promise<SEOKeywordSuggestionsOutput> {
  return seoKeywordSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'seoKeywordSuggestionsPrompt',
  input: {schema: SEOKeywordSuggestionsInputSchema},
  output: {schema: SEOKeywordSuggestionsOutputSchema},
  prompt: `You are an SEO expert. Given the following description of a calculator page, suggest a list of relevant SEO keywords that can be used to optimize the page content and improve search engine ranking.

Description: {{{calculatorDescription}}}

Keywords:`,
});

const seoKeywordSuggestionsFlow = ai.defineFlow(
  {
    name: 'seoKeywordSuggestionsFlow',
    inputSchema: SEOKeywordSuggestionsInputSchema,
    outputSchema: SEOKeywordSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
