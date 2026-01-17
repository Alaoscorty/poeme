'use server';

/**
 * @fileOverview Generates a personalized poem based on the names of two people.
 *
 * - generatePersonalizedPoem - A function that generates the poem.
 * - GeneratePersonalizedPoemInput - The input type for the generatePersonalizedPoem function.
 * - GeneratePersonalizedPoemOutput - The return type for the generatePersonalizedPoem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedPoemInputSchema = z.object({
  name1: z.string().describe('The first name to include in the poem.'),
  name2: z.string().describe('The second name to include in the poem.'),
});
export type GeneratePersonalizedPoemInput = z.infer<typeof GeneratePersonalizedPoemInputSchema>;

const GeneratePersonalizedPoemOutputSchema = z.object({
  poem: z.string().describe('The generated poem.'),
});
export type GeneratePersonalizedPoemOutput = z.infer<typeof GeneratePersonalizedPoemOutputSchema>;

export async function generatePersonalizedPoem(
  input: GeneratePersonalizedPoemInput
): Promise<GeneratePersonalizedPoemOutput> {
  return generatePersonalizedPoemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedPoemPrompt',
  input: {schema: GeneratePersonalizedPoemInputSchema},
  output: {schema: GeneratePersonalizedPoemOutputSchema},
  prompt: `Write a beautiful and romantic poem that includes the names {{name1}} and {{name2}}.\n\nThe poem should evoke feelings of love, connection, and admiration. Make it unique to those names.`,
});

const generatePersonalizedPoemFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedPoemFlow',
    inputSchema: GeneratePersonalizedPoemInputSchema,
    outputSchema: GeneratePersonalizedPoemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
