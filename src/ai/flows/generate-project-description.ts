'use server';

/**
 * @fileOverview An AI agent for generating project descriptions and summaries.
 *
 * - generateProjectDescription - A function that generates a project description and summary.
 * - GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDescriptionInputSchema = z.object({
  projectTitle: z.string().describe('The title of the project.'),
  projectCategory: z
    .string()
    .describe(
      'The category of the project (e.g., Product, Brand, Visual Art).'n    ),
  projectRole: z.string().describe('The role of the artist in the project.'),
  keywords: z
    .string()
    .describe(
      'Comma-separated keywords related to the project (e.g., design, branding, illustration).'
    ),
});
export type GenerateProjectDescriptionInput = z.infer<
  typeof GenerateProjectDescriptionInputSchema
>;

const GenerateProjectDescriptionOutputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the project.'),
  projectSummary: z.string().describe('A short summary of the project.'),
});
export type GenerateProjectDescriptionOutput = z.infer<
  typeof GenerateProjectDescriptionOutputSchema
>;

export async function generateProjectDescription(
  input: GenerateProjectDescriptionInput
): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectDescriptionPrompt',
  input: {schema: GenerateProjectDescriptionInputSchema},
  output: {schema: GenerateProjectDescriptionOutputSchema},
  prompt: `You are a creative assistant helping an artist generate compelling descriptions and summaries for their portfolio projects.

  Based on the following information, create a detailed project description and a short project summary.

  Project Title: {{{projectTitle}}}
  Category: {{{projectCategory}}}
  Role: {{{projectRole}}}
  Keywords: {{{keywords}}}

  Description:
  Summary: `,
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: GenerateProjectDescriptionInputSchema,
    outputSchema: GenerateProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
