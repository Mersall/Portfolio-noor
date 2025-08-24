'use server';

import { generateProjectDescription, GenerateProjectDescriptionInput, GenerateProjectDescriptionOutput } from '@/ai/flows/generate-project-description';
import { z } from 'zod';

const ActionInputSchema = z.object({
  projectTitle: z.string().min(1, "Project title is required."),
  projectCategory: z.string().min(1, "Project category is required."),
  projectRole: z.string().min(1, "Your role is required."),
  keywords: z.string().min(1, "Keywords are required."),
});

export async function handleGenerateDescription(
  input: GenerateProjectDescriptionInput
): Promise<{ success: boolean; data: GenerateProjectDescriptionOutput | null; error: string | null }> {
  const validation = ActionInputSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, data: null, error: validation.error.errors.map(e => e.message).join(', ') };
  }

  try {
    const output = await generateProjectDescription(input);
    return { success: true, data: output, error: null };
  } catch (e) {
    console.error(e);
    return { success: false, data: null, error: 'Failed to generate description. Please try again.' };
  }
}
